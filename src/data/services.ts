import type { TrainingService } from "@/types";

export const trainingServices: TrainingService[] = [
  {
    slug: "home-training",
    index: "01",
    title: "Home Training",
    shortDescription:
      "Structured fitness sessions brought directly to your living space, adapted to the room and equipment you already have.",
    fullDescription:
      "Home Training removes commute friction and brings practical fitness guidance directly to your environment. Sessions focus on clean bodyweight mechanics, portable tools such as dumbbells or resistance bands, and consistent scheduling that blends naturally into your everyday routine.",
    category: "In-Home Guidance",
    image: "/images/training/home-training/home-01.jpg",
    imageAlt: "Adult performing a controlled dumbbell goblet squat in a sunlit modern home studio",
    highlights: [
      "Minimal-equipment routines designed for home spaces",
      "Clear exercise demonstrations and pacing guidance",
      "Flexible scheduling discussed directly on WhatsApp",
      "Focus on building sustainable movement habits",
    ],
    idealFor: [
      "Individuals preferring privacy and home convenience",
      "Busy professionals balancing work and family routines",
      "Beginners starting their fitness journey at home",
    ],
    formatOptions: ["1-on-1 home sessions", "Minimal equipment setup", "Flexible weekly rhythm"],
    whatsappMessage:
      "Hello GOAL FITNESS, I would like to enquire about Home Training options.",
  },
  {
    slug: "online-training",
    index: "02",
    title: "Online Training",
    shortDescription:
      "Remote live or guided fitness sessions so you can stay consistent from anywhere with an internet connection.",
    fullDescription:
      "Online Training connects you with GOAL FITNESS guidance regardless of location. Whether you train in your bedroom, terrace, or local park, remote check-ins and live coaching help keep your technique attentive, your weekly schedule organised, and your progress steady.",
    category: "Remote Coaching",
    image: "/images/training/online-training/online-01.jpg",
    imageAlt: "Adult following an online fitness coaching session on a laptop in a modern living room",
    highlights: [
      "Accessible from anywhere with phone or laptop",
      "Live posture cues and movement adjustments",
      "Direct communication via WhatsApp and Email",
      "Structured session flow tailored to your space",
    ],
    idealFor: [
      "Remote workers and frequent travellers",
      "People outside local in-person service areas",
      "Trainees looking for structured accountability online",
    ],
    formatOptions: ["Live video sessions", "Guided weekly routines", "WhatsApp check-ins"],
    whatsappMessage:
      "Hello GOAL FITNESS, I would like to know more about Online Training.",
  },
  {
    slug: "personal-training",
    index: "03",
    title: "Personal Training",
    shortDescription:
      "Dedicated one-on-one attention centred on proper form, pacing, confidence, and your individual fitness priorities.",
    fullDescription:
      "Personal Training gives you focused one-on-one guidance tailored around your starting point, available equipment, movement comfort, and personal objectives. Rather than generic templates, every session emphasises steady progression, clear coaching cues, and mindful technique.",
    category: "1-on-1 Focus",
    image: "/images/training/personal-training/personal-01.jpg",
    imageAlt: "Fitness coach guiding an athlete through a kettlebell goblet squat in a dark studio",
    highlights: [
      "Individualised session focus and movement pacing",
      "Real-time form observation and verbal cues",
      "Adaptable intensity based on daily readiness",
      "Supportive environment for asking questions freely",
    ],
    idealFor: [
      "First-time trainees wanting clear foundational guidance",
      "Individuals returning after a long break from exercise",
      "Anyone seeking dedicated individual attention",
    ],
    formatOptions: ["In-person 1-on-1", "Online 1-on-1", "Custom frequency"],
    whatsappMessage:
      "Hello GOAL FITNESS, I would like to enquire about Personal Training.",
  },
  {
    slug: "strength-training",
    index: "04",
    title: "Strength Training",
    shortDescription:
      "Progressive bodyweight and resistance sessions designed to build functional strength, stability, and movement control.",
    fullDescription:
      "Strength Training focuses on foundational movement patterns—pushing, pulling, squatting, hinging, and carrying—using safe, repeatable progression. Whether you start with bodyweight variations or use dumbbells and resistance bands, the priority is clean mechanics before adding load.",
    category: "Performance & Strength",
    image: "/images/hero/hero-04.jpg",
    imageAlt: "Athlete preparing to lift a chalked barbell loaded with matte bumper plates",
    highlights: [
      "Foundational compound movement patterns",
      "Controlled tempo and technique-first progression",
      "Options for bodyweight, dumbbells, or studio gear",
      "Balanced programming for upper, lower, and core",
    ],
    idealFor: [
      "Trainees wanting stronger everyday movement capacity",
      "Young adults and adults seeking structured resistance work",
      "People ready to progress beyond light conditioning",
    ],
    formatOptions: ["Bodyweight foundations", "Dumbbell & band work", "Gym/studio sessions"],
    whatsappMessage:
      "Hello GOAL FITNESS, I would like to enquire about Strength Training.",
  },
  {
    slug: "flexibility-training",
    index: "05",
    title: "Flexibility Training",
    shortDescription:
      "Calm, deliberate stretching and joint mobility routines to encourage smoother movement and day-to-day comfort.",
    fullDescription:
      "Flexibility Training complements every strength or cardio routine by helping maintain comfortable range of motion across hips, shoulders, spine, and ankles. Sessions move at a measured pace using gentle stretches, controlled articular work, and steady breathing.",
    category: "Mobility & Recovery",
    image: "/images/training/flexibility-training/flexibility-01.jpg",
    imageAlt: "Athlete holding a controlled deep lunge and thoracic stretch on a matte black mat",
    highlights: [
      "Gentle joint mobility and controlled stretching",
      "Ideal complement to desk-heavy lifestyles",
      "Focus on relaxed breathing and steady holds",
      "Scalable positions for varied comfort levels",
    ],
    idealFor: [
      "Desk workers noticing general stiffness",
      "Older adults seeking gentle daily mobility",
      "Active individuals balancing intense training days",
    ],
    formatOptions: ["Guided stretching flow", "Joint mobility prep", "Cooldown sessions"],
    whatsappMessage:
      "Hello GOAL FITNESS, I would like to enquire about Flexibility Training.",
  },
  {
    slug: "group-training",
    index: "06",
    title: "Group Training",
    shortDescription:
      "Energetic small-group sessions that combine shared motivation with approachable exercises suited to mixed abilities.",
    fullDescription:
      "Group Training brings friends, family members, or neighbours together for shared active sessions. Exercises are structured with clear modification levels so participants can move at a pace that suits them while enjoying the energy and consistency of training together.",
    category: "Community & Energy",
    image: "/images/exercises/kids-fitness.jpg",
    imageAlt: "Active group movement session practising coordination and agility over floor rings",
    highlights: [
      "Supportive small-group atmosphere",
      "Scalable variations for different comfort levels",
      "Suitable for families, friends, or residential groups",
      "Coordinated scheduling via direct WhatsApp enquiry",
    ],
    idealFor: [
      "Families or friends who prefer training together",
      "Residential community or office wellness groups",
      "Anyone motivated by shared group energy",
    ],
    formatOptions: ["Small-group in-person", "Family sessions", "Virtual group workouts"],
    whatsappMessage:
      "Hello GOAL FITNESS, I would like to enquire about Group Training.",
  },
];

export function getServiceBySlug(slug: string): TrainingService | undefined {
  return trainingServices.find((service) => service.slug === slug);
}
