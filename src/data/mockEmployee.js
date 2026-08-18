const employee = {
  id: "STK-26-1687",
  name: "Sharath H L",
  role: "Front end developer",
  department: "Front End",
  email: "Sharathhl@stackly.com",
  phone: "+91 8660267599",
  location: "Bengaluru, IND",
  joined: "2026-03-16",
  manager: "Apurva,Nowid",
  avatarInitials: "SH",

  documents: [
    { id: 1, name: "Offer Letter.pdf", type: "PDF", size: "245 KB", uploaded: "2022-03-10" },
    { id: 2, name: "PAN Card.jpg", type: "Image", size: "1.1 MB", uploaded: "2022-03-11" },
    { id: 3, name: "Aadhaar Card.jpg", type: "Image", size: "980 KB", uploaded: "2022-03-11" },
    { id: 4, name: "Latest Payslip.pdf", type: "PDF", size: "88 KB", uploaded: "2024-07-01" },
  ],

  attendance: {
    month: "August 2026",
    present: 19,
    absent: 1,
    leave: 2,
    workingDays: 22,
    recent: [
      { date: "2026-08-29", status: "Present" },
      { date: "2026-08-28", status: "Present" },
      { date: "2026-08-27", status: "Leave" },
      { date: "2026-08-26", status: "Present" },
      { date: "2026-08-25", status: "Absent" },
    ],
  },

  skills: ["React", "Node.js", "Express.js", "Mongodb", "Javascript"],
};

export default employee;