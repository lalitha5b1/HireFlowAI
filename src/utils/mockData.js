export const JOBS = [
  {
    id: "job_1",
    company: "Google",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg",
    title: "Senior Software Engineer",
    location: "Mountain View, CA",
    type: "Full-time",
    jobCategory: "Remote",
    salary: { min: 150000, max: 250000, currency: "USD" },
    description: "Work on world-class search systems and distributed computing.",
    requirements: ["10+ years experience", "Expertise in C++ or Go", "Cloud infrastructure knowledge"],
    postedDate: "2024-03-25",
    applicants: 150,
    isSaved: false
  },
  {
    id: "job_2",
    company: "Meta",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
    title: "Product Designer",
    location: "Menlo Park, CA",
    type: "Full-time",
    jobCategory: "Local",
    salary: { min: 120000, max: 180000, currency: "USD" },
    description: "Design the future of social interaction and the metaverse.",
    requirements: ["5+ years experience", "Portfolio of product design", "Figma expertise"],
    postedDate: "2024-03-28",
    applicants: 85,
    isSaved: true
  },
  {
    id: "job_3",
    company: "Starbucks",
    logo: "https://upload.wikimedia.org/wikipedia/en/d/d3/Starbucks_Corporation_Logo_2011.svg",
    title: "Barista",
    location: "New York, NY",
    type: "Part-time",
    jobCategory: "Local",
    salary: { min: 35000, max: 45000, currency: "USD" },
    description: "Join our team in providing the best coffee experience.",
    requirements: ["Customer service skills", "Availability on weekends", "Passion for coffee"],
    postedDate: "2024-04-01",
    applicants: 45,
    isSaved: false
  },
  {
    id: "job_4",
    company: "Shopify",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Shopify_logo_2018.svg",
    title: "Frontend Developer",
    location: "Toronto, Canada",
    type: "Full-time",
    jobCategory: "Remote",
    salary: { min: 90000, max: 140000, currency: "USD" },
    description: "Build beautiful and fast e-commerce experiences.",
    requirements: ["React experience", "Tailwind CSS expertise", "Web performance knowledge"],
    postedDate: "2024-04-05",
    applicants: 120,
    isSaved: false
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: "q1",
    question: "What is your experience level for this role?",
    type: "dropdown",
    options: ["Entry", "Mid", "Senior", "Lead"]
  },
  {
    id: "q2",
    question: "When can you start?",
    type: "date"
  },
  {
    id: "q3",
    question: "What is your expected yearly salary range ($)?",
    type: "range",
    min: 30000,
    max: 300000
  },
  {
    id: "q4",
    question: "Are you willing to relocate if required?",
    type: "toggle",
    options: ["Yes", "No"]
  },
  {
    id: "q5",
    question: "What attracts you to this position?",
    type: "textarea"
  }
];
