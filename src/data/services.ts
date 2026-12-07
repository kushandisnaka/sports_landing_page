export type MassageService = {
  name: string;
  duration: string;
  price: string;
  image: string;
  alt: string;
  description: string;
};

export const services: MassageService[] = [
  {
    name: "Full Body Deep Tissue",
    duration: "90 minutes",
    price: "Rs. 10,000",
    image: "/media/treatments/treatment-full-body-deep-tissue-90.jpg",
    alt: "Therapist giving a deep-tissue massage to a client in a studio",
    description: "A longer full-body session with focused, deeper-pressure massage.",
  },
  {
    name: "Full Body Medium",
    duration: "90 minutes",
    price: "Rs. 8,500",
    image: "/media/treatments/treatment-full-body-medium-90.jpg",
    alt: "Therapist performing a massage in a spa setting",
    description: "A longer full-body session with medium-pressure massage.",
  },
  {
    name: "Full Body Deep Tissue",
    duration: "60 minutes",
    price: "Rs. 7,500",
    image: "/media/treatments/treatment-full-body-deep-tissue-60.jpg",
    alt: "Therapist giving a back massage to a client in a bright treatment room",
    description: "A one-hour full-body session with focused, deeper-pressure massage.",
  },
  {
    name: "Full Body Medium",
    duration: "60 minutes",
    price: "Rs. 6,000",
    image: "/media/treatments/treatment-full-body-medium-60.jpg",
    alt: "Relaxing shoulder massage in a softly lit treatment room",
    description: "A one-hour full-body session with medium-pressure massage.",
  },
  {
    name: "Back & Shoulders",
    duration: "60 minutes",
    price: "Rs. 7,000",
    image: "/media/treatments/back-shoulders-session.jpg",
    alt: "Massage therapist applying pressure to a client's upper back",
    description: "A focused session for the back and shoulder area.",
  },
  {
    name: "Back & Shoulders",
    duration: "30 minutes",
    price: "Rs. 3,800",
    image: "/media/treatments/back-shoulders-short-session.jpg",
    alt: "Therapist giving a back massage during a short session",
    description: "A shorter session focused on the back and shoulders.",
  },
  {
    name: "Arms & Legs",
    duration: "30 minutes",
    price: "Rs. 3,800",
    image: "/media/treatments/arms-legs-treatment.jpg",
    alt: "Therapist supporting a client's leg during a stretch session",
    description: "A focused massage session for the arms and legs.",
  },
  {
    name: "Foot Massage",
    duration: "30 minutes",
    price: "Rs. 4,000",
    image: "/media/foot-session.jpg",
    alt: "A foot massage session at the centre",
    description: "A dedicated 30-minute foot massage session.",
  },
  {
    name: "Head, Neck & Face",
    duration: "30 minutes",
    price: "Rs. 4,000",
    image: "/media/treatments/head-neck-face.jpg",
    alt: "Therapist giving a gentle facial massage to a client",
    description: "A focused session for the head, neck and face.",
  },
  {
    name: "Jacuzzi Pool Bath",
    duration: "60 minutes",
    price: "Rs. 2,500",
    image: "/media/jacuzzi.jpg",
    alt: "The jacuzzi pool bath at the centre",
    description: "A 60-minute jacuzzi pool bath.",
  },
];
