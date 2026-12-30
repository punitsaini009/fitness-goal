import type { ExerciseAgeCategory, ExerciseAgeSlug, ExerciseItem } from "@/types";

export const exerciseCategories: ExerciseAgeCategory[] = [
  {
    slug: "kids",
    index: "01",
    title: "Kids Fitness",
    ageRange: "Ages 5–12",
    tagline: "Play-based movement, coordination, and joy in being active.",
    description:
      "Age-appropriate, light activities designed around play, simple coordination, balance games, and relaxed stretching—keeping movement fun and pressure-free.",
    focusAreas: [
      "Fun movement activities",
      "Basic coordination",
      "Balance activities",
      "Play-based fitness",
      "Light flexibility activities",
    ],
    safetyGuidance:
      "Keep children's activities playful, supervised, and low-pressure. Avoid heavy weights, intense fatigue drills, or strict performance expectations.",
    image: "/images/exercises/kids-fitness.jpg",
    imageAlt: "Children joyfully hopping through colourful agility rings in a sunlit studio",
    theme: "light",
  },
  {
    slug: "teens",
    index: "02",
    title: "Teen Fitness",
    ageRange: "Ages 13–17",
    tagline: "Healthy foundations, bodyweight control, and confident movement.",
    description:
      "Beginner-friendly activities introducing basic bodyweight mechanics, coordination, active mobility, and positive habits around consistent exercise.",
    focusAreas: [
      "Basic bodyweight movement",
      "Mobility",
      "Coordination",
      "General fitness activities",
      "Beginner-friendly demonstrations",
    ],
    safetyGuidance:
      "Emphasise sound posture and controlled pacing over speed or load. Teenagers should avoid extreme training programmes and seek knowledgeable supervision when learning new movements.",
    image: "/images/training/flexibility-training/flexibility-01.jpg",
    imageAlt: "Athletic youth-friendly mobility lunge and posture stretch on a mat",
    theme: "dark",
  },
  {
    slug: "young-adults",
    index: "03",
    title: "Young Adults",
    ageRange: "Ages 18–35",
    tagline: "Strength, functional power, mobility, and active performance.",
    description:
      "Well-rounded bodyweight, resistance, functional movement, mobility, and cardio activities built to support energy, resilience, and everyday strength.",
    focusAreas: [
      "General strength exercises",
      "Bodyweight exercises",
      "Mobility & flexibility",
      "Functional movement",
      "Cardio fitness",
    ],
    safetyGuidance:
      "Progress resistance and volume gradually with full warm-ups. Discontinue any exercise that causes sharp joint or spinal discomfort.",
    image: "/images/hero/hero-05.jpg",
    imageAlt: "Young adult performing dynamic athletic movement in a dark studio",
    theme: "red",
  },
  {
    slug: "adults",
    index: "04",
    title: "Adult Fitness",
    ageRange: "Ages 36–59",
    tagline: "Sustainable strength, balance, mobility, and joint-friendly energy.",
    description:
      "Practical strength, balance, flexibility, and low-impact conditioning options suited for busy lifestyles and long-term movement comfort.",
    focusAreas: [
      "General strength",
      "Mobility exercises",
      "Balance",
      "Flexibility",
      "Low-impact fitness activities",
    ],
    safetyGuidance:
      "Prioritise controlled repetitions, steady recovery, and joint comfort. If you have pre-existing health conditions or recent injuries, consult a qualified professional before beginning new routines.",
    image: "/images/exercises/adult-fitness.jpg",
    imageAlt: "Adult practising controlled goblet squat with a light dumbbell at home",
    theme: "dark",
  },
  {
    slug: "seniors",
    index: "05",
    title: "Senior Citizens",
    ageRange: "Ages 60+",
    tagline: "Gentle movement, chair-based stability, and comfortable mobility.",
    description:
      "Calm, low-impact, and supported activities focusing on seated movement, everyday mobility, gentle stretching, and confident balance practice.",
    focusAreas: [
      "Gentle movement",
      "Chair-based exercises",
      "Supported balance activities",
      "Basic mobility",
      "Gentle stretching",
    ],
    safetyGuidance:
      "Senior citizens and anyone with health conditions, dizziness, or movement limitations should consult a doctor or qualified professional before attempting unfamiliar activities. Always keep a sturdy chair or wall within reach.",
    image: "/images/exercises/senior-fitness.jpg",
    imageAlt: "Smiling senior adult performing gentle seated arm raises on a sturdy wooden chair",
    theme: "light",
  },
];

export const exercises: ExerciseItem[] = [
  // KIDS (5–12)
  {
    id: "kids-ring-hops",
    name: "Floor Ring Hop & Balance",
    category: "kids",
    categoryLabel: "Kids Fitness (5–12)",
    subCategory: "Balance & Coordination",
    description:
      "A playful hopping game using floor markers or flat hoops to encourage foot coordination, soft landings, and brief single-leg pauses.",
    instructions: [
      "Arrange 4 to 6 flat rings or chalk circles in a gentle path on a non-slip surface.",
      "Invite the child to step or gently hop into each circle, landing softly with bent knees.",
      "Pause for 2 seconds inside the last circle like a statue to practise playful balance.",
      "Walk back calmly and repeat with the opposite starting foot.",
    ],
    difficulty: "Gentle",
    safetyInfo:
      "Ensure the floor is dry, flat, and clear of obstacles. Adult supervision is recommended. Keep it fun and non-competitive.",
    duration: "3–5 minutes of playful rounds",
    equipment: "Flat agility rings or chalk circles (optional)",
    image: "/images/exercises/kids-fitness.jpg",
    imageAlt: "Children hopping softly over flat agility rings",
  },
  {
    id: "kids-animal-walk",
    name: "Playful Bear & Crab Steps",
    category: "kids",
    categoryLabel: "Kids Fitness (5–12)",
    subCategory: "Play-Based Fitness",
    description:
      "Imaginative animal movement walks across a carpeted room or mat that gently engage arms, legs, and trunk coordination.",
    instructions: [
      "Clear a short hallway or mat space with plenty of room.",
      "For a gentle bear walk, place hands and feet on the floor with knees slightly lifted and step slowly forward.",
      "Move just a few short steps, rest standing up, and shake out arms playfully.",
      "Encourage slow, silly pacing rather than racing.",
    ],
    difficulty: "Beginner",
    safetyInfo:
      "Use a soft surface and stop if wrists feel tired. Avoid long continuous distances.",
    duration: "2–3 short turns",
    equipment: "Soft mat or carpet",
    image: "/images/exercises/kids-fitness.jpg",
    imageAlt: "Play-based children movement studio activity",
  },
  {
    id: "kids-star-reach",
    name: "Overhead Star Stretch",
    category: "kids",
    categoryLabel: "Kids Fitness (5–12)",
    subCategory: "Light Flexibility",
    description:
      "A relaxed full-body stretch where children reach tall toward the ceiling like a bright star and gently sway side to side.",
    instructions: [
      "Stand tall with feet slightly wider than hips.",
      "Take a relaxed breath in and reach both arms wide and high overhead.",
      "Hold softly for 5–8 seconds while smiling and keeping shoulders easy.",
      "Lower arms smoothly as you breathe out, then repeat gently.",
    ],
    difficulty: "Gentle",
    safetyInfo:
      "Never bounce or force a stretch. Encourage easy, comfortable breathing throughout.",
    duration: "1–2 minutes",
    equipment: "None",
    image: "/images/exercises/kids-fitness.jpg",
    imageAlt: "Light playful flexibility stretch for children",
  },

  // TEENS (13–17)
  {
    id: "teen-bodyweight-squat",
    name: "Controlled Bodyweight Squat",
    category: "teens",
    categoryLabel: "Teen Fitness (13–17)",
    subCategory: "Basic Bodyweight Movement",
    description:
      "A foundational lower-body pattern teaching hip control, knee alignment, and upright posture using bodyweight only.",
    instructions: [
      "Stand with feet roughly shoulder-width apart and toes turned slightly outward.",
      "Keep your chest relaxed and tall while sending hips smoothly back and down.",
      "Lower only to a depth where heels stay flat on the floor and back remains neutral.",
      "Press gently through mid-foot to stand back up under control.",
    ],
    difficulty: "Beginner",
    safetyInfo:
      "Focus on smooth posture rather than speed or adding heavy external weight. Pause if any knee or hip pinching occurs.",
    duration: "2–3 relaxed sets of 8–12 reps",
    equipment: "None",
    image: "/images/training/personal-training.jpg",
    imageAlt: "Demonstration of clean upright squat mechanics",
  },
  {
    id: "teen-lunge-reach",
    name: "Low Lunge Thoracic Reach",
    category: "teens",
    categoryLabel: "Teen Fitness (13–17)",
    subCategory: "Mobility",
    description:
      "A fluid mobility movement pairing a gentle half-kneeling hip stretch with an easy upper-back arm rotation.",
    instructions: [
      "Place one knee softly on a padded mat with the opposite foot flat in front.",
      "Rest your opposite hand lightly beside your front foot for steady balance.",
      "Slowly sweep the free arm upward toward the ceiling while turning your chest gently.",
      "Hold for two calm breaths, lower smoothly, and switch sides.",
    ],
    difficulty: "Beginner",
    safetyInfo:
      "Use a folded towel or cushion under the back knee if it feels sensitive. Rotate only as far as feels natural.",
    duration: "5 slow breaths per side",
    equipment: "Exercise mat",
    image: "/images/training/flexibility-training.jpg",
    imageAlt: "Controlled low lunge thoracic rotation mobility drill",
  },
  {
    id: "teen-incline-pushup",
    name: "Wall or Bench Push-Up",
    category: "teens",
    categoryLabel: "Teen Fitness (13–17)",
    subCategory: "Coordination",
    description:
      "An approachable upper-body pressing movement that builds core alignment and shoulder control without floor strain.",
    instructions: [
      "Place hands slightly wider than shoulders on a sturdy wall or solid bench.",
      "Step feet back until your body forms a comfortable straight line from head to heels.",
      "Bend elbows slowly toward your sides to lower your chest near the surface.",
      "Press steadily back to the start position while keeping the trunk steady.",
    ],
    difficulty: "Beginner",
    safetyInfo:
      "Verify the bench or support surface cannot slip. Stop well before form breaks down.",
    duration: "2–3 sets of 8–10 controlled reps",
    equipment: "Sturdy wall or flat bench",
    image: "/images/exercises/adult-fitness.jpg",
    imageAlt: "Beginner home bodyweight training preparation",
  },

  // YOUNG ADULTS (18–35)
  {
    id: "ya-kettlebell-goblet",
    name: "Goblet Squat with Form Focus",
    category: "young-adults",
    categoryLabel: "Young Adults (18–35)",
    subCategory: "General Strength",
    description:
      "A core-engaging front-loaded squat variation that encourages upright posture and solid lower-body control.",
    instructions: [
      "Hold a kettlebell or dumbbell close to your chest with elbows tucked comfortably down.",
      "Stand with feet slightly wider than hips and brace gently through your midsection.",
      "Sit smoothly between your hips until thighs approach parallel or your comfortable depth.",
      "Drive evenly through your feet to stand tall without leaning forward.",
    ],
    difficulty: "Moderate",
    safetyInfo:
      "Choose a manageable weight that allows calm, pain-free control throughout the full range.",
    duration: "3 sets of 8–12 reps",
    equipment: "Kettlebell or single dumbbell",
    image: "/images/training/personal-training.jpg",
    imageAlt: "Athlete performing a coached kettlebell goblet squat",
  },
  {
    id: "ya-battle-rope",
    name: "Alternating Battle Rope Waves",
    category: "young-adults",
    categoryLabel: "Young Adults (18–35)",
    subCategory: "Cardio Fitness",
    description:
      "An energetic conditioning interval pairing rhythmic alternating arm waves with an athletic quarter-squat stance.",
    instructions: [
      "Stand tall in a soft athletic stance with knees gently bent and core braced.",
      "Grip both rope handles loosely without squeezing excessively.",
      "Create smooth alternating waves up and down while breathing rhythmically.",
      "Rest fully between brief bouts to keep crisp shoulder posture.",
    ],
    difficulty: "Progressive",
    safetyInfo:
      "Keep shoulders relaxed down away from ears. Reduce interval duration if you feel lightheaded or fatigued.",
    duration: "15–30 second bouts with generous rest",
    equipment: "Battle ropes (studio)",
    image: "/images/hero/hero-athlete.jpg",
    imageAlt: "Athlete performing dynamic battle rope waves",
  },
  {
    id: "ya-thoracic-opener",
    name: "World's Greatest Mobility Flow",
    category: "young-adults",
    categoryLabel: "Young Adults (18–35)",
    subCategory: "Mobility & Flexibility",
    description:
      "A dynamic multi-joint warm-up blending hip flexor opening, hamstring lengthening, and upper-spine rotation.",
    instructions: [
      "Step forward into a balanced long lunge and place the opposite hand flat on your mat.",
      "Gently lower the inside elbow toward the mat, then rotate that arm upward toward the ceiling.",
      "Follow your raised hand smoothly with your eyes.",
      "Return the hand down, step back calmly, and alternate sides.",
    ],
    difficulty: "Moderate",
    safetyInfo:
      "Move through the flow smoothly without jerking into end ranges.",
    duration: "4–6 slow transitions per side",
    equipment: "Exercise mat",
    image: "/images/training/flexibility-training.jpg",
    imageAlt: "Dynamic lunge and thoracic spine rotation stretch",
  },

  // ADULTS (36–59)
  {
    id: "adult-dumbbell-squat",
    name: "Light Dumbbell Goblet Squat",
    category: "adults",
    categoryLabel: "Adult Fitness (36–59)",
    subCategory: "General Strength",
    description:
      "A joint-friendly home strength movement reinforcing everyday leg strength, balance, and confident sit-to-stand control.",
    instructions: [
      "Hold one light dumbbell vertically close to your chest.",
      "Stand comfortably with feet shoulder-width apart and gaze straight ahead.",
      "Lower slowly as though sitting back toward a sturdy chair behind you.",
      "Stand smoothly while exhaling, keeping weight balanced across both feet.",
    ],
    difficulty: "Beginner",
    safetyInfo:
      "Use a chair behind you as a depth reference if helpful. Adjust load or depth if your knees feel sensitive.",
    duration: "2–3 sets of 8–10 reps",
    equipment: "Light dumbbell (or bodyweight)",
    image: "/images/exercises/adult-fitness.jpg",
    imageAlt: "Adult holding a light dumbbell in a controlled goblet squat at home",
  },
  {
    id: "adult-hip-opener",
    name: "Supported Kneeling Hip Opener",
    category: "adults",
    categoryLabel: "Adult Fitness (36–59)",
    subCategory: "Mobility Exercises",
    description:
      "A gentle desk-counterbalancing movement aimed at easing hip and upper-back tightness after prolonged sitting.",
    instructions: [
      "Kneel with the back knee on a cushioned mat or folded blanket.",
      "Keep the torso upright and gently tuck the pelvis under until a soft stretch appears at the front hip.",
      "Raise the matching arm overhead for an easy side lengthening sensation.",
      "Breathe calmly for 20–30 seconds and switch sides.",
    ],
    difficulty: "Gentle",
    safetyInfo:
      "Place a sturdy chair beside you if helpful for stepping down or standing up comfortably.",
    duration: "20–30 seconds per side",
    equipment: "Padded mat or cushion",
    image: "/images/training/flexibility-training.jpg",
    imageAlt: "Supported hip mobility stretch on a dark exercise mat",
  },
  {
    id: "adult-single-leg",
    name: "Countertop Balance Hold",
    category: "adults",
    categoryLabel: "Adult Fitness (36–59)",
    subCategory: "Balance",
    description:
      "A simple, practical balance drill supporting ankle steadiness and posture during everyday walking and stair use.",
    instructions: [
      "Stand next to a sturdy wall or kitchen counter within easy fingertip reach.",
      "Shift your weight gently onto one foot while softly bending the standing knee.",
      "Lift the opposite foot slightly off the floor for 10–15 calm seconds.",
      "Switch legs and rest briefly if your supporting leg tires.",
    ],
    difficulty: "Gentle",
    safetyInfo:
      "Keep your hand hovering over or resting lightly on the solid support throughout.",
    duration: "2–3 gentle holds per side",
    equipment: "Sturdy wall or counter",
    image: "/images/exercises/adult-fitness.jpg",
    imageAlt: "Home fitness balance practice environment",
  },

  // SENIORS (60+)
  {
    id: "senior-chair-raises",
    name: "Seated Gentle Arm Raises",
    category: "seniors",
    categoryLabel: "Senior Citizens (60+)",
    subCategory: "Chair-Based Exercises",
    description:
      "An accessible, seated upper-body mobility movement supporting comfortable shoulder motion and upright posture.",
    instructions: [
      "Sit tall toward the front half of a sturdy, armless chair with both feet flat on the floor.",
      "Keep shoulders relaxed and let arms rest easily beside your thighs.",
      "Take a relaxed breath in and slowly lift both arms forward and upward to a comfortable height.",
      "Lower arms gently back down as you breathe out, resting briefly between repetitions.",
    ],
    difficulty: "Gentle",
    safetyInfo:
      "Use a solid chair that will not slide or tip. Raise arms only within a comfortable, pain-free range. Consult a healthcare professional before starting unfamiliar activities.",
    duration: "1–2 calm sets of 6–10 slow lifts",
    equipment: "Sturdy flat-seated chair",
    image: "/images/exercises/senior-fitness.jpg",
    imageAlt: "Senior adult performing gentle seated arm raises on a sturdy wooden chair",
  },
  {
    id: "senior-seated-march",
    name: "Seated March & Ankle Rolls",
    category: "seniors",
    categoryLabel: "Senior Citizens (60+)",
    subCategory: "Gentle Movement",
    description:
      "Low-impact seated leg movement encouraging circulation, hip ease, and ankle mobility while remaining fully supported.",
    instructions: [
      "Sit upright in a sturdy chair with hands resting comfortably on the sides of the seat.",
      "Gently lift one foot a couple of inches off the floor, pause briefly, and set it back down softly.",
      "Alternate legs at an easy, unhurried rhythm while breathing normally.",
      "Finish with slow clockwise and counter-clockwise ankle circles on each side.",
    ],
    difficulty: "Gentle",
    safetyInfo:
      "Stop immediately if you feel dizziness, shortness of breath, or discomfort. Keep both feet grounded whenever adjusting posture.",
    duration: "30–60 seconds at a comfortable pace",
    equipment: "Sturdy chair",
    image: "/images/exercises/senior-fitness.jpg",
    imageAlt: "Calm seated home mobility routine for seniors",
  },
  {
    id: "senior-supported-stretch",
    name: "Supported Chest & Shoulder Opener",
    category: "seniors",
    categoryLabel: "Senior Citizens (60+)",
    subCategory: "Gentle Stretching",
    description:
      "A calm seated posture stretch designed to gently open the chest and ease rounded upper-back stiffness.",
    instructions: [
      "Sit comfortably on a sturdy chair with feet planted firmly hip-width apart.",
      "Place fingertips lightly behind your ears or rest hands on the sides of the chair behind your hips.",
      "Inhale gently while lifting your breastbone softly and easing shoulder blades slightly back.",
      "Hold for 3 relaxed breaths, then return to a neutral seated posture.",
    ],
    difficulty: "Gentle",
    safetyInfo:
      "Keep your neck neutral and never pull on your head. Obtain professional medical guidance if you have shoulder or spinal conditions.",
    duration: "2–3 calm breaths, repeated twice",
    equipment: "Sturdy chair",
    image: "/images/exercises/senior-fitness.jpg",
    imageAlt: "Gentle seated posture stretch in a sunlit room",
  },
];

export function getExerciseCategory(
  slug: string
): ExerciseAgeCategory | undefined {
  return exerciseCategories.find((cat) => cat.slug === slug);
}

export function getExercisesByCategory(slug: ExerciseAgeSlug): ExerciseItem[] {
  return exercises.filter((item) => item.category === slug);
}
