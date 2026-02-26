// const db = require('../config/db');

// const createPlanTransaction = async (userId, scheduledDate, customerIds) => {
//     const client = await db.pool.connect();
//     try {
//         await client.query('BEGIN');

//         // 1. Create the Journey Plan Header
//         const planRes = await client.query(
//             'INSERT INTO journey_plans (user_id, scheduled_date) VALUES ($1, $2) RETURNING id',
//             [userId, scheduledDate]
//         );
//         const planId = planRes.rows[0].id;

//         // 2. Link Customers to the Plan (Bulk Insert simulation)
//         // We use a loop for clarity here; in high-scale, use unnest or a prepared statement
//         for (let i = 0; i < customerIds.length; i++) {
//             await client.query(
//                 'INSERT INTO journey_plan_items (plan_id, customer_id, sequence_order) VALUES ($1, $2, $3)',
//                 [planId, customerIds[i], i + 1]
//             );
//         }

//         await client.query('COMMIT');
//         return planId;
//     } catch (e) {
//         await client.query('ROLLBACK');
//         throw e;
//     } finally {
//         client.release();
//     }
// };

// const getTodayPlanForUser = async (userId) => {
//     const query = `
//     SELECT 
//       jp.id as plan_id,
//       jp.scheduled_date,
//       jpi.id as item_id,
//       jpi.sequence_order,
//       jpi.status as visit_status,
//       c.id as customer_id,
//       c.name,
//       c.code,
//       c.address,
//       c.contact_number,
//       c.location_info
//     FROM journey_plans jp
//     JOIN journey_plan_items jpi ON jp.id = jpi.plan_id
//     JOIN customers c ON jpi.customer_id = c.id
//     WHERE jp.user_id = $1 
//     AND jp.scheduled_date = CURRENT_DATE
//     ORDER BY jpi.sequence_order ASC
//   `;
//     const result = await db.query(query, [userId]);
//     return result.rows;
// };

// module.exports = { createPlanTransaction, getTodayPlanForUser };

const db = require('../config/db');

/**
 * Creates a Journey Plan for a specific route on a specific date.
 * Customers are derived from the route template.
 */
const createPlan = async (routeId, scheduledDate) => {
  // Check if a plan already exists for this route on this date
  const checkQuery = await db.query(
    'SELECT id FROM journey_plans WHERE route_id = $1 AND scheduled_date = $2',
    [routeId, scheduledDate]
  );

  if (checkQuery.rows.length > 0) {
    const error = new Error('A plan already exists for this route on this date');
    error.code = '23505'; // Unique constraint violation code
    throw error;
  }

  // Insert the record with a default status of 'PLANNED'
  const result = await db.query(
    "INSERT INTO journey_plans (route_id, scheduled_date, status) VALUES ($1, $2, 'PLANNED') RETURNING id",
    [routeId, scheduledDate]
  );
  return result.rows[0].id;
};

/**
 * Optimized query to find the plan for the user's assigned route today.
 * Chain: User -> Assignment -> Route -> Plan -> RouteCustomers -> Customers -> (LEFT JOIN) Visits
 */
const getTodayPlanForUser = async (userId) => {
  const query = `
    SELECT 
      jp.id as plan_id,
      jp.scheduled_date,
      jp.status as plan_status,
      r.route_name,
      v.vehicle_name,
      c.id as customer_id,
      c.name as customer_name,
      c.code as customer_code,
      c.address,
      c.contact_number as contact_no,
      rc.sequence_order,
      COALESCE(vi.status, 'PENDING') as status,
      vi.notes
    FROM route_assignments ra
    JOIN routes r ON ra.route_id = r.id
    JOIN journey_plans jp ON jp.route_id = r.id
    JOIN route_customers rc ON rc.route_id = r.id
    JOIN customers c ON rc.customer_id = c.id
    LEFT JOIN vehicles v ON r.vehicle_id = v.id
    LEFT JOIN visits vi ON vi.plan_id = jp.id AND vi.customer_id = c.id
    WHERE ra.user_id = $1 
    AND jp.scheduled_date = CURRENT_DATE
    ORDER BY rc.sequence_order ASC
  `;
  const result = await db.query(query, [userId]);
  return result.rows;
};

/**
 * Log or update a visit for a specific plan and customer
 */
const logVisit = async (planId, customerId, status, notes) => {
  const query = `
        INSERT INTO visits (plan_id, customer_id, status, notes, updated_at)
        VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
        ON CONFLICT (plan_id, customer_id) 
        DO UPDATE SET status = EXCLUDED.status, notes = EXCLUDED.notes, updated_at = CURRENT_TIMESTAMP
        RETURNING id;
    `;
  const result = await db.query(query, [planId, customerId, status, notes]);
  return result.rows[0].id;
};

module.exports = { createPlan, getTodayPlanForUser, logVisit };