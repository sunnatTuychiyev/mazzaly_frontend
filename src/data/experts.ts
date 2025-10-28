
export interface Expert {
  id: string;
  name: string;
  photo: string;
  specialization: string;
  shortBio: string;
  fullBio: string;
  experience: string;
  services: string[];
  pricing: {
    consultation: string;
    mealPlan: string;
    followUp: string;
  };
  qualifications: string[];
}

export interface ConsultationRequest {
  id: string;
  expertId: string;
  expertName: string;
  userName: string;
  age: number;
  height: string;
  weight: string;
  goal: string;
  lifestyle: string;
  allergies: string;
  contactMethod: string;
  status: "Pending" | "In Progress" | "Completed";
  submittedAt: string;
}

export interface MealPlan {
  id: string;
  title: string;
  description: string;
  expertName: string;
  duration: string;
  createdAt: string;
  status: "Active" | "Completed";
}

export const experts: Expert[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
    specialization: "Weight Management & Metabolic Health",
    shortBio: "Certified nutritionist with 8+ years of experience in weight management and metabolic disorders.",
    fullBio: "Dr. Sarah Johnson is a board-certified nutritionist with over 8 years of experience helping clients achieve sustainable weight loss and improve metabolic health. She holds a Ph.D. in Nutritional Sciences and has worked with over 500 clients.",
    experience: "8+ years",
    services: [
      "Personal nutrition consultation",
      "Custom meal planning",
      "Weight management programs",
      "Metabolic health assessment"
    ],
    pricing: {
      consultation: "$120/session",
      mealPlan: "$80/week",
      followUp: "$60/session"
    },
    qualifications: [
      "Ph.D. in Nutritional Sciences",
      "Certified Nutrition Specialist (CNS)",
      "Registered Dietitian Nutritionist (RDN)"
    ]
  },
  {
    id: "2",
    name: "Mark Rodriguez",
    photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face",
    specialization: "Sports Nutrition & Muscle Building",
    shortBio: "Sports nutritionist specializing in performance optimization and muscle building for athletes.",
    fullBio: "Mark Rodriguez is a certified sports nutritionist with 6 years of experience working with professional athletes and fitness enthusiasts. He specializes in performance nutrition and muscle building strategies.",
    experience: "6+ years",
    services: [
      "Sports nutrition planning",
      "Pre/post workout nutrition",
      "Muscle building programs",
      "Performance optimization"
    ],
    pricing: {
      consultation: "$100/session",
      mealPlan: "$90/week",
      followUp: "$50/session"
    },
    qualifications: [
      "M.S. in Sports Nutrition",
      "Certified Sports Nutritionist (CISSN)",
      "NASM Certified Personal Trainer"
    ]
  },
  {
    id: "3",
    name: "Dr. Emily Chen",
    photo: "https://images.unsplash.com/photo-1594824475317-5ea7b3b65a86?w=400&h=400&fit=crop&crop=face",
    specialization: "Plant-Based Nutrition & Digestive Health",
    shortBio: "Expert in plant-based diets and digestive wellness with focus on sustainable eating habits.",
    fullBio: "Dr. Emily Chen is a leading expert in plant-based nutrition with 10 years of experience. She specializes in digestive health and helps clients transition to sustainable plant-based lifestyles while optimizing gut health.",
    experience: "10+ years",
    services: [
      "Plant-based meal planning",
      "Digestive health consultation",
      "Gut health programs",
      "Sustainable nutrition education"
    ],
    pricing: {
      consultation: "$110/session",
      mealPlan: "$75/week",
      followUp: "$55/session"
    },
    qualifications: [
      "Ph.D. in Plant-Based Nutrition",
      "Certified Plant-Based Nutritionist",
      "Functional Medicine Practitioner"
    ]
  }
];

export const getExpertById = (id: string): Expert | undefined => {
  return experts.find(expert => expert.id === id);
};

// Mock data for user dashboard
export const mockConsultationRequests: ConsultationRequest[] = [
  {
    id: "1",
    expertId: "1",
    expertName: "Dr. Sarah Johnson",
    userName: "John Doe",
    age: 32,
    height: "5'10\"",
    weight: "180 lbs",
    goal: "Lose weight",
    lifestyle: "Active",
    allergies: "None",
    contactMethod: "Email",
    status: "In Progress",
    submittedAt: "2024-01-15"
  },
  {
    id: "2",
    expertId: "2",
    expertName: "Mark Rodriguez",
    userName: "John Doe",
    age: 32,
    height: "5'10\"",
    weight: "180 lbs",
    goal: "Gain muscle",
    lifestyle: "Very Active",
    allergies: "Nuts",
    contactMethod: "Phone",
    status: "Completed",
    submittedAt: "2024-01-01"
  }
];

export const mockMealPlans: MealPlan[] = [
  {
    id: "1",
    title: "7-day Weight Loss Meal Plan",
    description: "Balanced meal plan focused on sustainable weight loss with 1,500 calories per day",
    expertName: "Dr. Sarah Johnson",
    duration: "7 days",
    createdAt: "2024-01-20",
    status: "Active"
  },
  {
    id: "2",
    title: "Muscle Building Nutrition Plan",
    description: "High-protein meal plan designed to support muscle growth and recovery",
    expertName: "Mark Rodriguez",
    duration: "14 days",
    createdAt: "2024-01-10",
    status: "Completed"
  }
];
