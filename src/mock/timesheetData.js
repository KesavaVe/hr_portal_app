export const MOCK_TIMESHEET = {
  employee: {
    emp_id: "EMP1025",
    name: "John Doe",
    designation: "Software Engineer",
    reporting_manager: "Sarah Thompson",
    department: "IT",
  },

  projects: [
    { id: 1, name: "Project A" },
    { id: 2, name: "Project B" },
    { id: 3, name: "Internal Work" },
    { id: 4, name: "Support" },
    { id: 5, name: "Training" }
  ],

  leaves: [
    { date: "2025-02-05", type: "Sick Leave" },
    { date: "2025-02-12", type: "Casual Leave" },
    { date: "2025-02-18", type: "Privilege Leave" },
  ],

  past_timesheets: [
    {
      week_start: "2025-02-03",
      week_end: "2025-02-09",
      status: "Approved",
      total_hours: 42,
      submitted_on: "2025-02-10",
    },
    {
      week_start: "2025-02-10",
      week_end: "2025-02-16",
      status: "Pending",
      total_hours: 38,
      submitted_on: "2025-02-17",
    }
  ],

  // SAMPLE WEEKLY TIMESHEET DATA (YOU CAN USE THIS FOR PRE-FILL)
  weekly_template: {
    week_start: "2025-02-03",
    week_end: "2025-02-09",
    days: [
      { day: "Monday", date: "2025-02-03", hours: 8, leave: "" },
      { day: "Tuesday", date: "2025-02-04", hours: 7, leave: "" },
      { day: "Wednesday", date: "2025-02-05", hours: 0, leave: "Sick Leave" },
      { day: "Thursday", date: "2025-02-06", hours: 6, leave: "" },
      { day: "Friday", date: "2025-02-07", hours: 8, leave: "" },
      { day: "Saturday", date: "2025-02-08", hours: 4, leave: "" },
      { day: "Sunday", date: "2025-02-09", hours: 0, leave: "" }
    ]
  }
};
