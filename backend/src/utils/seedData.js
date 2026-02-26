const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');

async function seedDatabase() {
    const client = await pool.connect();

    try {
        console.log('🚀 Starting seed process...\n');
        await client.query('BEGIN');

        // ──────────────────────────────────────────────
        // Step 0: Clean existing data (reverse dependency order)
        // ──────────────────────────────────────────────
        console.log('🗑️  Clearing existing data...');
        await client.query(`
      TRUNCATE journey_plans, route_customers, route_assignments,
               routes, vehicles, customers, users
      RESTART IDENTITY CASCADE;
    `);
        console.log('✅ Existing data cleared.\n');

        // ──────────────────────────────────────────────
        // Step 1: Users
        // ──────────────────────────────────────────────
        console.log('👤 Seeding Users...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        const usersResult = await client.query(`
      INSERT INTO users (username, password, full_name, role)
      VALUES
        ('admin_test',      $1, 'Ahmed Al-Rashid',  'ADMIN'),
        ('vansales_test01', $1, 'Khalid Mansoor',   'VAN_SALES_USER'),
        ('vansales_test02', $1, 'Omar Farouk',      'VAN_SALES_USER'),
        ('vansales_test03', $1, 'Hello Buddy',      'VAN_SALES_USER')
      RETURNING id, username, role;
    `, [hashedPassword]);

        const users = usersResult.rows;
        const vanUser01 = users.find(u => u.username === 'vansales_test01');
        const vanUser02 = users.find(u => u.username === 'vansales_test02');
        console.log(`✅ ${users.length} users seeded.\n`);

        // ──────────────────────────────────────────────
        // Step 2: Vehicles
        // ──────────────────────────────────────────────
        console.log('🚐 Seeding Vehicles...');
        const vehiclesResult = await client.query(`
      INSERT INTO vehicles (vehicle_name)
      VALUES
        ('Toyota Hiace - V01'),
        ('Ford Transit - V02'),
        ('Mitsubishi L300 - V03')
      RETURNING id, vehicle_name;
    `);
        const vehicles = vehiclesResult.rows;
        console.log(`✅ ${vehicles.length} vehicles seeded.\n`);

        // ──────────────────────────────────────────────
        // Step 3: Customers
        // ──────────────────────────────────────────────
        console.log('🏪 Seeding Customers...');
        const customersResult = await client.query(`
      INSERT INTO customers (name, code, address, contact_number, location_info)
      VALUES
        ('City Mart',          'CUST-001', '12 King Fahd Rd, Downtown',     '050-111-0001', 'Downtown District'),
        ('Quick Stop Grocery', 'CUST-002', '34 Prince Sultan St, Al-Olaya', '050-111-0002', 'Downtown District'),
        ('Fresh Corner',       'CUST-003', '56 Tahlia Blvd, Suite 3',       '050-111-0003', 'Downtown District'),
        ('Golden Basket',      'CUST-004', '78 Al-Batha Market, Bldg 5',    '050-111-0004', 'Downtown District'),
        ('Metro Superstore',   'CUST-005', '90 Olaya Towers, Ground Floor', '050-111-0005', 'Downtown District'),
        ('Sunrise Mini-Mart',  'CUST-006', '11 North Ring Rd, Al-Nakheel',  '050-222-0006', 'Suburban North'),
        ('Family Foods',       'CUST-007', '22 Exit 5 Plaza, Al-Malqa',     '050-222-0007', 'Suburban North'),
        ('Oasis Market',       'CUST-008', '33 King Khalid Rd, Al-Yasmin',  '050-222-0008', 'Suburban North'),
        ('Neighborhood Needs', 'CUST-009', '44 Al-Aqiq District, Unit B',   '050-222-0009', 'Suburban North'),
        ('Valley Provisions',  'CUST-010', '55 Wadi Laban Hwy, Al-Dirab',   '050-222-0010', 'Suburban South')
      RETURNING id, name, code;
    `);
        const customers = customersResult.rows;
        console.log(`✅ ${customers.length} customers seeded.\n`);

        // ──────────────────────────────────────────────
        // Step 4: Routes
        // ──────────────────────────────────────────────
        console.log('🛣️  Seeding Routes...');
        const routesResult = await client.query(`
      INSERT INTO routes (route_name, route_code, company, warehouse, vehicle_id)
      VALUES
        ('Downtown Express', 'DX-101', 'FreshFoods', 'Main-WH',  $1),
        ('Suburban Loop',    'SL-202', 'FreshFoods', 'North-WH', $2),
        ('Uptown Loop',    'SL-207', 'OrganicFoods', 'East-WH', $2)
      RETURNING id, route_code, route_name;
    `, [vehicles[0].id, vehicles[1].id]);

        const routes = routesResult.rows;
        const downtownRoute = routes.find(r => r.route_code === 'DX-101');
        const suburbanRoute = routes.find(r => r.route_code === 'SL-202');
        console.log(`✅ ${routes.length} routes seeded.\n`);

        // ──────────────────────────────────────────────
        // Step 5: Route Assignments
        // ──────────────────────────────────────────────
        console.log('🔗 Seeding Route Assignments...');
        await client.query(`
      INSERT INTO route_assignments (route_id, user_id, role, is_primary)
      VALUES
        ($1, $2, 'Sales Representative', TRUE),
        ($3, $4, 'Sales Representative', FALSE)
    `, [downtownRoute.id, vanUser01.id, suburbanRoute.id, vanUser02.id]);
        console.log('✅ Route assignments seeded.\n');

        // ──────────────────────────────────────────────
        // Step 6: Route Customers (The Template)
        // ──────────────────────────────────────────────
        console.log('📋 Seeding Route Customer Templates...');

        // First 5 customers → Downtown Express (sequence 1-5)
        for (let i = 0; i < 5; i++) {
            await client.query(`
        INSERT INTO route_customers (route_id, customer_id, sequence_order)
        VALUES ($1, $2, $3)
      `, [downtownRoute.id, customers[i].id, i + 1]);
        }

        // Last 5 customers → Suburban Loop (sequence 1-5)
        for (let i = 5; i < 10; i++) {
            await client.query(`
        INSERT INTO route_customers (route_id, customer_id, sequence_order)
        VALUES ($1, $2, $3)
      `, [suburbanRoute.id, customers[i].id, i - 4]);
        }
        console.log('✅ Route customer templates seeded.\n');

        // ──────────────────────────────────────────────
        // Step 7: Journey Plans
        // ──────────────────────────────────────────────
        console.log('📅 Seeding Journey Plans...');
        await client.query(`
      INSERT INTO journey_plans (route_id, scheduled_date, status)
      VALUES ($1, CURRENT_DATE, 'PLANNED')
    `, [downtownRoute.id]);
        console.log('✅ Journey plan for Downtown Express (today) seeded.\n');

        // ──────────────────────────────────────────────
        // COMMIT
        // ──────────────────────────────────────────────
        await client.query('COMMIT');

        console.log('══════════════════════════════════════════');
        console.log('  🎉 DATABASE SEEDED SUCCESSFULLY');
        console.log('══════════════════════════════════════════');
        console.log('');
        console.log('  Login Credentials (password: password123)');
        console.log('  ─────────────────────────────────────────');
        console.log('  Admin:        admin_test');
        console.log('  Van Sales 1:  vansales_test01  → Downtown Express (plan active today)');
        console.log('  Van Sales 2:  vansales_test02  → Suburban Loop');
        console.log('');
        console.log('  Routes');
        console.log('  ─────────────────────────────────────────');
        console.log('  DX-101  Downtown Express  │ FreshFoods │ Main-WH');
        console.log('  SL-202  Suburban Loop      │ FreshFoods │ North-WH');
        console.log('');

    } catch (error) {
        await client.query('ROLLBACK');
        console.error('❌ Error seeding database — all changes rolled back.');
        console.error(error);
    } finally {
        client.release();
        pool.end();
    }
}

seedDatabase();