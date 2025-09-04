import { Trainer, Service, MembershipPlan, Testimonial, Highlight } from '../types';

export const highlights: Highlight[] = [
  {
    icon: "Dumbbell",
    title: "State-of-the-art Equipment",
    description: "Premium machines and free weights"
  },
  {
    icon: "Users",
    title: "Certified Trainers",
    description: "Expert guidance from professionals"
  },
  {
    icon: "Flame",
    title: "Personal Training & Group Sessions",
    description: "Customized workouts for all levels"
  },
  {
    icon: "Apple",
    title: "Nutrition Guidance",
    description: "Complete lifestyle transformation"
  }
];

export const services: Service[] = [
  {
    id: 1,
    title: "Personal Training",
    description: "One-on-one coaching with customized fitness plans tailored to your specific goals and fitness level.",
    icon: "User",
    features: ["Customized workout plans", "One-on-one coaching", "Progress tracking", "Flexible scheduling"]
  },
  {
    id: 2,
    title: "Strength & Conditioning",
    description: "Professional workouts designed to build muscle, increase power, and improve overall athletic performance.",
    icon: "Dumbbell",
    features: ["Progressive overload training", "Muscle building programs", "Strength assessments", "Equipment variety"]
  },
  {
    id: 3,
    title: "Cardio & Endurance",
    description: "High-energy routines focused on improving cardiovascular health, stamina, and efficient fat loss.",
    icon: "Heart",
    features: ["HIIT workouts", "Endurance building", "Fat burning programs", "Cardio equipment access"]
  },
  {
    id: 4,
    title: "CrossFit & Functional Training",
    description: "Dynamic workouts that push your limits with functional movements and varied training styles.",
    icon: "Activity",
    features: ["Functional movements", "High-intensity workouts", "Community challenges", "Scalable exercises"]
  },
  {
    id: 5,
    title: "Yoga & Zumba",
    description: "Balance your body, mind, and spirit with fun group sessions that improve flexibility and coordination.",
    icon: "Sparkles",
    features: ["Multiple yoga styles", "Dance fitness", "Flexibility improvement", "Stress relief"]
  },
  {
    id: 6,
    title: "Nutrition Guidance",
    description: "Expert diet plans and supplement guidance to support and accelerate your fitness journey.",
    icon: "Apple",
    features: ["Personalized meal plans", "Nutritional counseling", "Supplement advice", "Lifestyle coaching"]
  }
];

export const trainers: Trainer[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Head Coach",
    specialization: "Strength Training | Bodybuilding Specialist",
    image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 2,
    name: "Neha Patel",
    role: "Fitness Coach",
    specialization: "Yoga, Zumba & Functional Training",
    image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    id: 3,
    name: "Amit Desai",
    role: "Nutrition Expert",
    specialization: "Customized Diet & Supplement Guidance",
    image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400"
  }
];

export const membershipPlans: MembershipPlan[] = [
  {
    id: 1,
    name: "Monthly Plan",
    price: "₹2,499",
    duration: "per month",
    features: [
      "Unlimited Gym Access",
      "Group Classes Included",
      "Basic Equipment Training",
      "Locker Facility"
    ]
  },
  {
    id: 2,
    name: "Quarterly Plan",
    price: "₹6,499",
    duration: "per quarter",
    popular: true,
    features: [
      "Unlimited Gym Access",
      "Group Classes Included",
      "2 Personal Training Sessions",
      "Progress Tracking",
      "Priority Booking"
    ]
  },
  {
    id: 3,
    name: "Yearly Plan",
    price: "₹18,999",
    duration: "per year",
    features: [
      "Unlimited Gym Access",
      "Group Classes Included",
      "10 Personal Training Sessions",
      "Free Nutrition Consultation",
      "Guest Passes (2/month)",
      "VIP Locker Access"
    ]
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya S.",
    rating: 5,
    content: "The trainers are amazing and motivating! I've transformed in just 3 months. The atmosphere is incredible and the equipment is top-notch.",
    image: "https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 2,
    name: "Rakesh P.",
    rating: 5,
    content: "Best gym in town with world-class equipment. The personal trainers really know their stuff and help you achieve your goals faster.",
    image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 3,
    name: "Anjali M.",
    rating: 5,
    content: "Love the variety of classes available! From yoga to CrossFit, there's something for everyone. The community here is so supportive.",
    image: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  {
    id: 4,
    name: "Vikram K.",
    rating: 5,
    content: "The nutrition guidance has been a game-changer for me. Combined with the training, I've achieved results I never thought possible.",
    image: "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=150"
  }
];

export const galleryImages = [
  "https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3838937/pexels-photo-3838937.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/4164662/pexels-photo-4164662.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3490348/pexels-photo-3490348.jpeg?auto=compress&cs=tinysrgb&w=600"
];