export interface PillarItem {
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface AcademicProgram {
  id: string;
  number: string;
  stageLabel: string;
  title: string;
  ageGroup: string;
  summary: string;
  coreSubjects: string[];
  dailyHighlight: string;
}

export interface TestimonialItem {
  id: string;
  indexLabel: string;
  quote: string;
  author: string;
  role: string;
  initial: string;
}

export interface CampusNewsItem {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  body: string[];
  image?: string;
  imageAlt?: string;
}

export const SCHOOL_IMAGES = {
  heroCampus: '/src/assets/images/hero_riverbank_campus_1797325624078.jpg',
  classroomLearning: '/src/assets/images/pillars_classroom_learning_1797325624446.jpg',
  stemActivity: '/src/assets/images/academics_stem_activity_1797325623817.jpg',
  sportsCultural: '/src/assets/images/news_sports_cultural_day_1797325624675.jpg',
} as const;

export const SCHOOL_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Strong Literacy & Numeracy',
    description:
      'Every child masters fluent reading, structured writing, and problem-solving mathematics from early childhood through Primary 8.',
    highlights: [
      'Guided daily reading circles in English',
      'Small-group numeracy clinics for steady confidence',
    ],
  },
  {
    number: '02',
    title: 'Safe, Welcoming Nimule Campus',
    description:
      'Fenced courtyard grounds, clean borehole drinking water, shaded acacia play areas, and attentive supervision from morning arrival to pickup.',
    highlights: [
      'Hot nutritious mid-day school meal programme',
      'Dedicated matron and first-aid care room on site',
    ],
  },
  {
    number: '03',
    title: 'Character & Community Responsibility',
    description:
      'We nurture honesty, respect for elders, teamwork, and civic pride so pupils become thoughtful young leaders in Eastern Equatoria.',
    highlights: [
      'Weekly Monday assembly & mentorship circles',
      'Nile River environmental stewardship projects',
    ],
  },
  {
    number: '04',
    title: 'South Sudan Curriculum Excellence',
    description:
      'Qualified teachers deliver the national syllabus with hands-on science demonstrations, debate clubs, and thorough Primary 8 exam readiness.',
    highlights: [
      '1:22 average teacher-to-pupil classroom support',
      'Structured continuous assessment shared with parents',
    ],
  },
];

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  {
    id: 'ecd',
    number: '01',
    stageLabel: 'Ages 3 – 5 · Baby, Middle & Top Class',
    title: 'Early Childhood & Nursery',
    ageGroup: '3–5 Years',
    summary:
      'Warm, play-led mornings in bright ventilated classrooms where young learners build phonetic awareness, counting habits, social sharing, and curiosity.',
    coreSubjects: [
      'Phonics & Storytelling',
      'Number Play & Shapes',
      'Creative Art & Music',
      'Outdoor Motor Skills',
    ],
    dailyHighlight: 'Morning circle time, sensory table stations, and shaded courtyard play.',
  },
  {
    id: 'lower-primary',
    number: '02',
    stageLabel: 'Primary 1 – Primary 3',
    title: 'Lower Primary Foundation',
    ageGroup: '6–9 Years',
    summary:
      'Learners transition smoothly into structured literacy and foundational mathematics while exploring local geography, nature, and positive habits.',
    coreSubjects: [
      'English Language',
      'Mathematics',
      'Environmental Science',
      'Religious & Moral Education',
    ],
    dailyHighlight: 'Phonics fluency checks and practical counting with wooden manipulatives.',
  },
  {
    id: 'upper-primary',
    number: '03',
    stageLabel: 'Primary 4 – Primary 6',
    title: 'Upper Primary Discovery',
    ageGroup: '9–12 Years',
    summary:
      'Independent research, composition writing, agricultural science, and civic studies prepare pupils to reason clearly and collaborate on group projects.',
    coreSubjects: [
      'Applied Mathematics',
      'Integrated Science',
      'Social Studies & Civics',
      'Agriculture & Kiswahili',
    ],
    dailyHighlight: 'Weekly library research hours and school garden experiments.',
  },
  {
    id: 'candidate',
    number: '04',
    stageLabel: 'Primary 7 – Primary 8',
    title: 'Candidate & Transition Stage',
    ageGroup: '12–14 Years',
    summary:
      'Focused academic coaching, past-paper workshops, and leadership roles prepare Primary 8 candidates for top secondary schools across South Sudan.',
    coreSubjects: [
      'CPE Exam English',
      'Advanced Primary Maths',
      'Physical & Life Sciences',
      'National History & Geography',
    ],
    dailyHighlight: 'Guided afternoon revision circles and termly mock examinations.',
  },
  {
    id: 'co-curricular',
    number: '05',
    stageLabel: 'All Classes · Afternoons & Saturdays',
    title: 'Clubs, Sports & River Nile Arts',
    ageGroup: 'All Ages',
    summary:
      'Education extends onto our grass pitch and cultural stage—developing physical stamina, public speaking poise, and cultural heritage appreciation.',
    coreSubjects: [
      'Football & Netball',
      'Debate & Quiz Club',
      'Traditional Music & Drama',
      'Nile Eco & Tree Planting',
    ],
    dailyHighlight: 'Inter-house sports fixtures and Termly Cultural Heritage showcases.',
  },
];

export const PARENT_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'grace-ayen',
    indexLabel: '01',
    quote:
      'Moving to Nimule, we worried about continuity for our daughter in Primary 5. Within one term at River Bank, her reading confidence and mathematics scores improved noticeably, and teachers know every child by name.',
    author: 'Grace Ayen',
    role: 'Parent, Primary 5 · Nimule Town',
    initial: 'G',
  },
  {
    id: 'daniel-lado',
    indexLabel: '02',
    quote:
      'The morning bus from Malakia runs reliably on time, the water station is spotless, and the communication around term openings and holidays helps working parents plan the whole year.',
    author: 'Daniel Lado',
    role: 'Parent, Nursery & Primary 2',
    initial: 'D',
  },
  {
    id: 'joyce-keji',
    indexLabel: '03',
    quote:
      'My time in Primary 7 and 8 at River Bank gave me the discipline to excel in secondary school in Juba. The debate club and science teachers taught us never to fear difficult questions.',
    author: 'Joyce Keji',
    role: 'Alumna, Class of 2022',
    initial: 'J',
  },
  {
    id: 'samuel-okello',
    indexLabel: '04',
    quote:
      'What makes River Bank stand out in Magwi County is the partnership between teachers and families. Every parent meeting feels practical, warm, and focused on each pupil’s progress.',
    author: 'Samuel Okello',
    role: 'PTA Representative & Parent, Primary 6',
    initial: 'S',
  },
];

export const CAMPUS_NEWS: CampusNewsItem[] = [
  {
    id: 'sports-cultural-day-2026',
    title: 'Acacia & Nile Houses Shine at Annual Inter-House Sports & Cultural Day',
    category: 'Campus Life',
    date: '14 November 2026',
    readTime: '3 min read',
    summary:
      'More than 400 parents cheered on our football, relay, and traditional dance showcases on the Nimule main field.',
    image: SCHOOL_IMAGES.sportsCultural,
    imageAlt: 'River Bank Primary School pupils celebrating on the green football pitch in Nimule',
    body: [
      'Families from across Nimule Town, Abila, and Malakia gathered around the River Bank playing field for our annual Inter-House Sports & Cultural Day. Pupils competed in 100-metre sprints, mixed relay races, netball, and under-13 football.',
      'Between track events, Lower and Upper Primary classes presented Madi, Acholi, and Bari cultural dances alongside choral poetry celebrating peace and community friendship along the Nile.',
      'Headteacher Joseph Wani commended the sportsmanship shown by all four school houses—Acacia, Nile, Equatoria, and Sunbird—and thanked the PTA for organizing fresh fruit and water stations throughout the morning.',
    ],
  },
  {
    id: 'solar-reading-room-2026',
    title: 'Solar-Lit Afternoon Reading Room Opens for Upper Primary Learners',
    category: 'Facilities',
    date: '28 October 2026',
    readTime: '2 min read',
    summary:
      'Installed with 1,200 new East African storybooks, atlases, and solar ceiling lighting for calm late-afternoon study.',
    body: [
      'Thanks to joint contributions from parents and community partners, River Bank Primary School has commissioned a newly refurbished reading room powered by clean rooftop solar panels.',
      'Primary 6, 7, and 8 pupils now have access to quiet study tables until 5:00 PM on weekdays, supporting guided revision and peer reading pairs without interruption.',
    ],
  },
  {
    id: 'p8-science-exhibition-2026',
    title: 'Primary 7 & 8 Pupils Present Clean Water Filtration Models at Science Fair',
    category: 'Academics',
    date: '9 October 2026',
    readTime: '3 min read',
    summary:
      'Pupils built working sand-and-charcoal water filters and solar crop dryers using locally sourced materials.',
    body: [
      'During this year’s Science & Environment Showcase, Upper Primary teams demonstrated practical solutions for household water safety and food preservation relevant to families in Eastern Equatoria.',
      'Judges praised the clarity of pupil presentations and the integration of mathematics measurements with environmental stewardship.',
    ],
  },
];
