// School configuration
export const SCHOOL_CONFIG = {
  name: "Apex Public Central School",
  domain: "apexalg.in",
  
  contact: {
    primary: "+91 84040 68685",
    secondary: "+91 88765 05850",
    email: "apexpubliccentralschool@gmail.com",
    whatsapp: "+91 84040 68685", // Using primary number
  },
  
  address: {
    line1: "Apex Public Central School",
    line2: "[Complete Address - To Be Configured]",
    city: "[City]",
    state: "[State]",
    pincode: "[Pincode]",
  },
  
  academicSession: "2027-2028",
  classCapacity: 40,
  
  classes: [
    { id: "nursery", name: "Nursery", category: "Early Years" },
    { id: "lkg", name: "LKG", category: "Early Years" },
    { id: "ukg", name: "UKG", category: "Early Years" },
    { id: "class-1", name: "Class I", category: "Primary" },
    { id: "class-2", name: "Class II", category: "Primary" },
    { id: "class-3", name: "Class III", category: "Primary" },
    { id: "class-4", name: "Class IV", category: "Primary" },
    { id: "class-5", name: "Class V", category: "Primary" },
    { id: "class-6", name: "Class VI", category: "Upper Primary" },
  ],
  
  socialMedia: {
    facebook: "", // To be configured
    instagram: "", // To be configured
    twitter: "", // To be configured
    youtube: "", // To be configured
  },
  
  officeHours: {
    weekdays: "Monday to Friday: 9:00 AM - 4:00 PM",
    saturday: "Saturday: 9:00 AM - 1:00 PM",
    sunday: "Sunday: Closed",
  },
};

export const NAVIGATION_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Facilities", href: "#facilities" },
  { label: "Admissions", href: "#admissions" },
  { label: "Notices", href: "#notices" },
  { label: "Contact", href: "#contact" },
];
