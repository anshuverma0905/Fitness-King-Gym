import { GymService, MembershipPlan, GymStat, Trainer, Testimonial, GalleryItem } from './types';

export const GYM_CONFIG = {
  name: "FITNESS KING GYM",
  tagline: "Transform Your Body, Transform Your Life",
  location: "Rajdhani Road, Near Kalyan Jewellers & Bharat Petroleum Pump, Jalalpur, Ballia, Uttar Pradesh 277001",
  coordinates: { lat: 25.7601, lng: 84.1481 }, // Jalalpur, Ballia coordinates
  phone: "+919473737528",
  phoneDisplay: "+91 94737 37528",
  whatsappLink: "https://wa.me/919473737528?text=Hi%20Fitness%20King%20Gym%2C%20I%20am%20interested%20in%20joining%20and%20want%20to%20know%20more%20details.",
  timings: "Open Daily | 5:00 AM – 11:00 PM",
  rating: 4.5,
  totalReviews: 124,
  metaDescription: "Ballia's Premium Fitness Destination. Located at Rajdhani Road Jalalpur. Guided by expert trainers with top-of-the-line gym equipment.",
};

export const SERVICES: GymService[] = [
  {
    id: "muscle-building",
    title: "Muscle Building Programs",
    description: "Tailored hypertrophy routines and structured load tracking designed to help you packing on clean lean mass safely.",
    iconName: "Dumbbell",
    benefits: [
      "Customized hyper-trophy split sheets",
      "Progressive overload logging guide",
      "Macro breakdowns for mass gains",
      "High-grade target-loaded machinery"
    ]
  },
  {
    id: "weight-loss",
    title: "Weight Loss Training",
    description: "High-intensity calorie-burning workouts mixed with expert dietary advice to shed stubborn visceral fat rapidly.",
    iconName: "Flame",
    benefits: [
      "Targeted metabolic conditioning sessions",
      "Caloric deficit calculation & assistance",
      "Bi-weekly fat percentage metrics tracking",
      "Aerobic & resistance hybrid schedules"
    ]
  },
  {
    id: "strength-training",
    title: "Strength & Powerlifting",
    description: "Focus on compound movements like squats, deadlifts, and bench presses to master your absolute structural strength.",
    iconName: "FlameKindling",
    benefits: [
      "Powerlifting technique and posture clinics",
      "CNS adaptation & heavy training periods",
      "Olympic grade bumper plates and steel bars",
      "Explo-strength conditioning sessions"
    ]
  },
  {
    id: "cardio-workouts",
    title: "Cardio & Fitness Stamina",
    description: "Enhance recovery parameters, lung efficiency, and cardiovascular fitness using high-quality spin bikes and treadmills.",
    iconName: "HeartPulse",
    benefits: [
      "Vaporizing HIIT structured circuits",
      "VO2 Max scaling cardio protocols",
      "Low impact joints-friendly endurance programs",
      "Heart rate feedback telemetry guidelines"
    ]
  },
  {
    id: "personal-training",
    title: "Personal Training (1-on-1)",
    description: "Acquire high-attention, bespoke personalized guidance, form checks, and mental accountability with a elite coach.",
    iconName: "UserCheck",
    benefits: [
      "Dedicated focus throughout your session",
      "Flexible workout hours and schedules",
      "Custom medical ailment adaptations",
      "Unrivaled motivation and speed results"
    ]
  },
  {
    id: "nutrition-guidance",
    title: "Nutrition & Diet Coaching",
    description: "Food plans designed around traditional Indian and modern food setups. No starving, pure science-backed fuel tracking.",
    iconName: "Salad",
    benefits: [
      "Goal-based personalized diet spreadsheets",
      "Indian food macro mapping details",
      "Easy, pocket-friendly recipe outlines",
      "Supplement guidelines & safety specs"
    ]
  }
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: "monthly",
    name: "Classic Monthly",
    price: "₹1,199",
    originalPrice: "₹1,500",
    period: "Per Month",
    tagline: "Great for beginners to kickstart",
    isPopular: false,
    features: [
      "Access to all Gym Cardio & Weights Areas",
      "Free General Trainer Assist",
      "Customized Gym Worksheets",
      "Locker & Fresh Water Access",
      "Open Timings (5:00 AM – 11:00 PM)",
    ],
    ctaText: "Get Started Now",
    colorScheme: "dark"
  },
  {
    id: "quarterly",
    name: "Ultimate Quarterly",
    price: "₹3,199",
    originalPrice: "₹4,500",
    period: "3 Months",
    tagline: "Most practical for consistent body changes",
    isPopular: true,
    features: [
      "All features of the Classic Monthly Plan",
      "1x Customized Shred/Bulk Diet Spreadsheet",
      "Interactive body composition checkup",
      "Posture correction assessment checkup",
      "Saves ₹1,300 over the monthly plan!"
    ],
    ctaText: "Claim Best Deal",
    colorScheme: "red"
  },
  {
    id: "half-yearly",
    name: "Elite Half-Yearly",
    price: "₹5,999",
    originalPrice: "₹9,000",
    period: "6 Months",
    tagline: "For dedicated fitness achievers",
    isPopular: false,
    features: [
      "Complete Gym Cardio, Weights, and HIIT Access",
      "2x Advanced Diet Spreadsheet Updates",
      "Priority General Trainer form checks",
      "Free Fitness King Gym Member Branded Shaker",
      "Bi-weekly weight & fitness metrics mapping"
    ],
    ctaText: "Join The Elite Club",
    colorScheme: "gold"
  },
  {
    id: "annual",
    name: "Royal King Annual",
    price: "₹9,999",
    originalPrice: "₹18,000",
    period: "12 Months",
    tagline: "Unbeatable value, ultimate life transformation",
    isPopular: false,
    features: [
      "Full Gym Access (365 Days a Year)",
      "Continuous Diet & Nutrition mentoring",
      "Unlimited body posture and mobility reviews",
      "2 Premium Gym Tees or Gym Gymbag combo",
      "Includes 2 Special Personal Trainer Intro sessions",
      "Saves nearly ₹4,400+ over payments!"
    ],
    ctaText: "Begin Transformation",
    colorScheme: "dark"
  }
];

export const STATS: GymStat[] = [
  {
    label: "Active Members Trained",
    value: 1200,
    suffix: "+",
    duration: 2,
    iconName: "Users"
  },
  {
    label: "Body Transformations",
    value: 450,
    suffix: "+",
    duration: 2,
    iconName: "TrendingUp"
  },
  {
    label: "Certified Coaches",
    value: 6,
    suffix: "",
    duration: 1.5,
    iconName: "Award"
  },
  {
    label: "Daily Hours Open",
    value: 18,
    suffix: " hrs",
    duration: 1.5,
    iconName: "Clock"
  }
];

export const TRAINERS: Trainer[] = [
  {
    id: "trainer-1",
    name: "Coach Rohit Verma",
    role: "Head Fitness Coach & Founder",
    experience: "10+ Years of Professional Coaching",
    certifications: [
      "K11 Academy of Fitness Sciences Certified",
      "CPR & First Aid certified",
      "Sports Nutritionist Specialist"
    ],
    specialty: ["Hypertrophy training", "Contest Prep", "Post-Injury rehabilitation"],
    image: "/src/assets/images/fitness_trainer_1781366901927.jpg", // our beautiful generated trainer!
    rating: 5.0
  },
  {
    id: "trainer-2",
    name: "Coach Sunny Yadav",
    role: "Senior Strength & Conditioning Specialist",
    experience: "6+ Years Experience",
    certifications: [
      "Gold's Gym Fitness Institute Certified",
      "Functional Movement Screening Certified"
    ],
    specialty: ["Powerlifting biomechanics", "Agility circuits", "HIIT training"],
    image: "https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=600&auto=format&fit=crop",
    rating: 4.9
  },
  {
    id: "trainer-3",
    name: "Dietician Anjali Sharma",
    role: "Elite Clinical Nutritionist & Dietician",
    experience: "5+ Years Experience",
    certifications: [
      "B.Sc. Food & Clinical Nutrition",
      "Certified Sports Dietician"
    ],
    specialty: ["Weight loss macros", "PCOS/PCOD lifestyle management", "Heart healthy Indian meals"],
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=600&auto=format&fit=crop",
    rating: 4.9
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    name: "Amitosh Singh",
    role: "Local business owner",
    rating: 5,
    text: "Joining Fitness King Gym in Jalalpur is easily the best investment of my life. Lost 14kg of pure fat in 4 months under Rohit Sir's guidance. The vibe here stands leagues ahead of anything else in Ballia!",
    date: "2 months ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    type: "Weight Loss"
  },
  {
    id: "t-2",
    name: "Priyanka Mishra",
    role: "College Student",
    rating: 5,
    text: "Extremely clean, modern workout machinery and extremely polite trainers. As a female beginner, I was initially nervous, but the friendly, disciplined environment is incredibly motivating. Strongly recommend to other girls here!",
    date: "1 month ago",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    type: "General Fitness"
  },
  {
    id: "t-3",
    name: "Vikash Chaurasia",
    role: "Corporate Professional",
    rating: 4.8,
    text: "Absolutely top-tier weight-set. Heavy dumbells go all the way, sturdy plates, multiple state-of-the-art power cages. Being able to train from 5 AM means I can complete my strongman session and hit work stress-free.",
    date: "3 weeks ago",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop",
    type: "Transformation"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Gold Finished Olympic Bars",
    category: "Equipment",
    image: "/src/assets/images/gym_equipment_1781366860337.jpg", // our generated closeup!
    description: "Elite power bar setups with seamless chrome sleeves."
  },
  {
    id: "g-2",
    title: "Transformation Records",
    category: "Transformation",
    image: "/src/assets/images/workout_transformation_1781366880533.jpg", // our generated transformation!
    description: "Results matter. Over 450+ physical transformations completed."
  },
  {
    id: "g-3",
    title: "Vast Dumbbells Wall",
    category: "Equipment",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    description: "Heavy dumbbells range from 2.5 kg to 50 kg for bodybuilders."
  },
  {
    id: "g-4",
    title: "Cardio Conditioning Base",
    category: "Workout",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
    description: "High-grade commercial treadmills & spin cycles."
  },
  {
    id: "g-5",
    title: "Heavy Squat Posture",
    category: "Workout",
    image: "https://images.unsplash.com/photo-1574680131922-2624dd0bf6c0?q=80&w=800&auto=format&fit=crop",
    description: "Safety cages and premium flooring for heavy deadlifting sessions."
  },
  {
    id: "g-6",
    title: "Community Workout Vibe",
    category: "Community",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop",
    description: "Vibrant local community of supportive fitness enthusiasts in Jalalpur."
  }
];

export const FAQS = [
  {
    question: "Do you offer separate ladies-only timings or batches?",
    answer: "Yes, we have specialized trainer-led hours with extra female coaches on-floor. The gym maintains a highly disciplined, premium, and safe co-ed community atmosphere throughout the day."
  },
  {
    question: "Are trainers certified? Will they charge extra for diet planning?",
    answer: "Our trainers are certified by reputed institutes like K11 and Gold's. General floor training, posture checks, and introductory macro breakdown sheets are completely FREE with our premium Quarterly/Half-Yearly/Annual plans! Premium personal 1-on-1 coaching plans are loaded separately."
  },
  {
    question: "What are the timings during Sundays and Public holidays?",
    answer: "We are open 365 Days! Daily gym timings are from 5:00 AM – 11:00 PM. Sunday sessions may have slightly reduced schedules (typically 6:00 AM – 12:00 PM), which is communicated to members beforehand."
  },
  {
    question: "Can I take a free trial before paying for membership?",
    answer: "Absolutely! We advocate for premium, transparent services. Simply enter your details in our dynamic Inquiry/Trial form above, click 'Claim 1-Day Free Trial Pass', or call Rohit Sir directly (+91 94737 37528) to book your spot today."
  },
  {
    question: "Where exactly is the gym located in Jalalpur, Ballia?",
    answer: "We are conveniently located directly on the main Rajdhani Road, right near Kalyan Jewellers and the Bharat Petroleum pump in Jalalpur, Ballia. It features heavy parking facilities for both two-wheelers and four-wheelers."
  }
];
