// `department` must match a `short` code in departments.ts. Add `photo: "/images/faculty/name.jpg"` when photos are available.
export type Faculty = {
  name: string;
  designation: string;
  department: string;
  qualification: string;
  specialisation: string;
  photo?: string;
};

export const faculty: Faculty[] = [
  { name: "Dr. Sanjay Patnaik", designation: "Professor & Dean, Academics", department: "CSE", qualification: "Ph.D. (IIT Bombay)", specialisation: "Distributed Systems" },
  { name: "Dr. Priyanka Nayak", designation: "Professor & Head", department: "CSE", qualification: "Ph.D. (NIT Rourkela)", specialisation: "Machine Learning" },
  { name: "Dr. Arvind Menon", designation: "Associate Professor", department: "CSE", qualification: "Ph.D. (IIIT Hyderabad)", specialisation: "Natural Language Processing" },
  { name: "Ms. Swati Mohapatra", designation: "Assistant Professor", department: "CSE", qualification: "M.Tech (NIT Trichy), Ph.D. pursuing", specialisation: "Cybersecurity" },
  { name: "Mr. Nikhil Agarwal", designation: "Assistant Professor", department: "CSE", qualification: "M.Tech (IIT Kharagpur)", specialisation: "Cloud Computing" },
  { name: "Dr. Lipika Sahoo", designation: "Professor & Dean, R&D", department: "ECE", qualification: "Ph.D. (IISc Bangalore)", specialisation: "VLSI Design" },
  { name: "Dr. Manoj Kumar Swain", designation: "Professor & Head", department: "ECE", qualification: "Ph.D. (Jadavpur University)", specialisation: "Wireless Communication" },
  { name: "Ms. Ritika Sen", designation: "Assistant Professor", department: "ECE", qualification: "M.Tech (NIT Durgapur)", specialisation: "Embedded Systems" },
  { name: "Dr. Bijay Kumar Rout", designation: "Professor & Head", department: "EEE", qualification: "Ph.D. (IIT Roorkee)", specialisation: "Power Electronics" },
  { name: "Dr. Kavya Reddy", designation: "Associate Professor", department: "EEE", qualification: "Ph.D. (NIT Warangal)", specialisation: "Renewable Energy Systems" },
  { name: "Dr. Hemant Joshi", designation: "Professor & Head", department: "ME", qualification: "Ph.D. (IIT Madras)", specialisation: "Thermal Engineering" },
  { name: "Dr. Saswati Pradhan", designation: "Associate Professor", department: "ME", qualification: "Ph.D. (NIT Rourkela)", specialisation: "Additive Manufacturing" },
  { name: "Mr. Rakesh Bhoi", designation: "Assistant Professor", department: "ME", qualification: "M.Tech (VSSUT Burla)", specialisation: "Robotics" },
  { name: "Dr. Amitabh Dash", designation: "Professor & Head", department: "CE", qualification: "Ph.D. (IIT Delhi)", specialisation: "Structural Engineering" },
  { name: "Dr. Neha Tripathy", designation: "Assistant Professor", department: "CE", qualification: "Ph.D. (NIT Silchar)", specialisation: "Environmental Engineering" },
  { name: "Dr. Rajiv Malhotra", designation: "Professor & Director", department: "MBA", qualification: "Ph.D. (XLRI), MBA", specialisation: "Strategic Management" },
  { name: "Dr. Shreya Kar", designation: "Associate Professor", department: "MBA", qualification: "Ph.D. (Utkal University), CFA L2", specialisation: "Corporate Finance" },
  { name: "Ms. Tanvi Shah", designation: "Assistant Professor", department: "MBA", qualification: "MBA (IIM Indore), UGC-NET", specialisation: "Marketing Analytics" },
];
