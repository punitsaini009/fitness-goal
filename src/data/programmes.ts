import type { TrainingProgramme } from "@/types";

export const trainingProgrammes: TrainingProgramme[] = [
  {
    slug: "beginner-fitness",
    index: "01",
    title: "Beginner Fitness",
    focusTag: "Foundations",
    shortDescription:
      "An approachable entry point covering posture, basic bodyweight movements, and building a manageable weekly routine.",
    fullDescription:
      "Designed for individuals stepping into regular exercise for the first time or returning after an extended break. We focus on confidence, unhurried movement learning, manageable session lengths, and creating a routine you can stick with comfortably.",
    durationGuidance: "Flexible — discussed based on your schedule",
    intensityLevel: "Gentle to Beginner",
    keyElements: [
      "Warm-up and movement preparation habits",
      "Fundamental bodyweight squat, hinge, push, and core patterns",
      "Simple breathing and pacing awareness",
      "Gradual week-by-week confidence building",
    ],
    safetyNote:
      "Always listen to your body and move within a comfortable range. Consult a qualified healthcare professional before starting unfamiliar physical activity if you have health concerns.",
    image: "/images/training/home-training/home-01.jpg",
    imageAlt: "Beginner home dumbbell squat practice in a modern living space",
    whatsappMessage:
      "Hello GOAL FITNESS, I am interested in the Beginner Fitness programme.",
  },
  {
    slug: "strength-and-conditioning",
    index: "02",
    title: "Strength & Conditioning",
    focusTag: "Capacity",
    shortDescription:
      "Balanced resistance work paired with steady conditioning intervals to support overall stamina and muscular control.",
    fullDescription:
      "Combines structured resistance exercises with approachable cardiovascular work. Sessions are built around clean form, appropriate rest periods, and balanced full-body effort without relying on extreme or reckless intensity.",
    durationGuidance: "Flexible — tailored to experience level",
    intensityLevel: "Moderate to Progressive",
    keyElements: [
      "Full-body resistance patterns",
      "Low-impact or moderate conditioning intervals",
      "Structured warm-up and cooldown transitions",
      "Progressive exercise variations over time",
    ],
    safetyNote:
      "Load and tempo should progress gradually only after consistent movement control is established.",
    image: "/images/hero/hero-04.jpg",
    imageAlt: "Athlete preparing to lift a barbell in a dark strength and conditioning studio",
    whatsappMessage:
      "Hello GOAL FITNESS, I am interested in Strength & Conditioning.",
  },
  {
    slug: "functional-fitness",
    index: "03",
    title: "Functional Fitness",
    focusTag: "Everyday Movement",
    shortDescription:
      "Practical multi-joint exercises supporting balance, coordination, posture, and ease across daily activities.",
    fullDescription:
      "Functional Fitness centres on movements that carry over to real life: sitting down and standing up smoothly, reaching, carrying objects, stabilising through your trunk, and maintaining balance across everyday angles.",
    durationGuidance: "Flexible — home or studio options",
    intensityLevel: "Beginner to Moderate",
    keyElements: [
      "Single-leg balance and stability drills",
      "Core bracing and anti-rotation exercises",
      "Multi-plane movement coordination",
      "Practical carry and hinge variations",
    ],
    safetyNote:
      "Use sturdy nearby support when practising balance exercises if you feel unsteady.",
    image: "/images/hero/hero-05.jpg",
    imageAlt: "Athlete performing a dynamic functional box jump in a dark studio",
    whatsappMessage:
      "Hello GOAL FITNESS, I am interested in the Functional Fitness programme.",
  },
  {
    slug: "mobility-and-flexibility",
    index: "04",
    title: "Mobility & Flexibility",
    focusTag: "Range & Ease",
    shortDescription:
      "Dedicated joint circles, dynamic prep, and gentle stretching routines to encourage smoother, relaxed movement.",
    fullDescription:
      "A calm, structured programme addressing common areas of stiffness such as the hips, thoracic spine, shoulders, and ankles. Ideal as a standalone morning or evening habit, or paired alongside active training days.",
    durationGuidance: "Short daily flows or full guided sessions",
    intensityLevel: "Gentle",
    keyElements: [
      "Controlled joint mobility rotations",
      "Supported static and dynamic stretching",
      "Posture-friendly upper-back openers",
      "Unrushed cooldown and relaxation cues",
    ],
    safetyNote:
      "Stretches should feel like mild, comfortable tension—never sharp pain. Stop immediately if discomfort occurs.",
    image: "/images/training/flexibility-training/flexibility-01.jpg",
    imageAlt: "Controlled hip and spine mobility stretch on a dark mat",
    whatsappMessage:
      "Hello GOAL FITNESS, I am interested in Mobility & Flexibility.",
  },
  {
    slug: "general-fitness",
    index: "05",
    title: "General Fitness",
    focusTag: "Active Lifestyle",
    shortDescription:
      "Well-rounded sessions mixing light strength, mobility, and movement variety to keep an active week engaging.",
    fullDescription:
      "Designed for individuals who simply want to stay active, energetic, and consistent without chasing extreme athletic specialisation. Combines varied workouts so your weekly routine remains enjoyable and sustainable.",
    durationGuidance: "Flexible weekly schedule",
    intensityLevel: "Beginner to Moderate",
    keyElements: [
      "Mix of bodyweight, light resistance, and cardio movement",
      "Balanced upper, lower, and core days",
      "Accessible modifications for energy levels",
      "Emphasis on long-term consistency",
    ],
    safetyNote:
      "Regular exercise supports general wellbeing but is not a substitute for medical advice or treatment.",
    image: "/images/exercises/senior-fitness.jpg",
    imageAlt: "Accessible chair-supported daily activity in a sunlit room",
    whatsappMessage:
      "Hello GOAL FITNESS, I am interested in General Fitness.",
  },
  {
    slug: "personalised-training",
    index: "06",
    title: "Personalised Training",
    focusTag: "Tailored Plan",
    shortDescription:
      "Custom guidance built around your personal goals, available space, equipment, preferred times, and comfort level.",
    fullDescription:
      "When you want a programme shaped specifically around your schedule and preferences, Personalised Training begins with a direct conversation via WhatsApp or Email to discuss your background, space, and objectives before structuring your sessions.",
    durationGuidance: "Agreed directly during initial discussion",
    intensityLevel: "Adapted to individual comfort",
    keyElements: [
      "Initial discussion covering goals and available equipment",
      "Choice of home, online, or hybrid sessions",
      "Adaptive exercise selection and pacing",
      "Direct communication for questions and updates",
    ],
    safetyNote:
      "Please share any relevant movement limitations before starting, and obtain medical clearance when appropriate.",
    image: "/images/hero/hero-03.jpg",
    imageAlt: "Personalised one-on-one coaching guidance with dumbbells in a studio",
    whatsappMessage:
      "Hello GOAL FITNESS, I would like to discuss Personalised Training.",
  },
];

export function getProgrammeBySlug(slug: string): TrainingProgramme | undefined {
  return trainingProgrammes.find((programme) => programme.slug === slug);
}
