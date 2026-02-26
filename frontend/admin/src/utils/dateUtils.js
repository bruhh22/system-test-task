/**
 * Utility for Journey Plan date management (FR-1)
 */
export const dateUtils = {
    // Returns today's date in YYYY-MM-DD for the input[type="date"] default value
    getTodayISO: () => new Date().toISOString().split('T')[0],

    // Formats a date string for display in reports or headers
    formatDisplayDate: (dateStr) => {
        if (!dateStr) return 'N/A';
        return new Date(dateStr).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });
    },

    // Checks if a date is today (used for TS-002/TS-007 logic)
    isToday: (dateStr) => {
        const today = new Date().toISOString().split('T')[0];
        return dateStr === today;
    }
};