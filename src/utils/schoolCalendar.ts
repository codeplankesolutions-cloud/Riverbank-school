export type BulletinCategory = 'term' | 'holiday' | 'notice';
export type BulletinFilter = 'all' | BulletinCategory;

export interface SchoolBulletin {
  id: string;
  title: string;
  category: BulletinCategory;
  dateIso: string;
  endDateIso?: string;
  displayDate: string;
  dayNumber: string;
  monthShort: string;
  location: string;
  summary: string;
  details: string;
  actionRequired?: string;
  audience: string;
}

export interface AdmissionFormValues {
  parentName: string;
  childName: string;
  contact: string;
  gradeLevel: string;
  inquiryType: 'admission' | 'tour';
  notes: string;
}

export interface AdmissionValidationErrors {
  parentName?: string;
  childName?: string;
  contact?: string;
  gradeLevel?: string;
}

export interface SubmittedInquiry extends AdmissionFormValues {
  referenceCode: string;
  submittedAt: string;
}

export const SCHOOL_BULLETINS: SchoolBulletin[] = [
  {
    id: 'closing-dec-2026',
    title: 'End of Term 3 & Christmas Break',
    category: 'holiday',
    dateIso: '2026-12-18',
    endDateIso: '2027-01-31',
    displayDate: '18 Dec 2026 – 31 Jan 2027',
    dayNumber: '18',
    monthShort: 'DEC',
    location: 'Main Campus Assembly Hall, Nimule',
    summary:
      'School closes at 12:30 PM following final report card collection and the Carols & Thanksgiving assembly.',
    details:
      'Parents and guardians are invited to collect Term 3 progress reports from class teachers between 9:00 AM and 12:30 PM on Friday, 18 December. School offices remain open for admissions inquiries Monday to Friday, 8:30 AM – 2:00 PM during January.',
    actionRequired: 'Clear library book returns and collect Term 3 report cards before 12:30 PM.',
    audience: 'All ECD – Primary 8 Families',
  },
  {
    id: 'peace-day-jan-2027',
    title: 'Comprehensive Peace Agreement Day Holiday',
    category: 'holiday',
    dateIso: '2027-01-09',
    displayDate: 'Saturday, 9 Jan 2027',
    dayNumber: '09',
    monthShort: 'JAN',
    location: 'National Public Holiday · Campus Closed',
    summary:
      'Administrative and admissions offices will be closed in observance of South Sudan Peace Agreement Day.',
    details:
      'In accordance with the Republic of South Sudan national calendar, River Bank Primary School administrative offices will pause operations on 9 January and resume normal holiday desk hours on Monday, 11 January.',
    audience: 'Parents & Prospective Families',
  },
  {
    id: 'uniform-booklist-jan-2027',
    title: '2027 Uniform Sizing & Textbook Issuance Window',
    category: 'notice',
    dateIso: '2027-01-25',
    endDateIso: '2027-01-30',
    displayDate: '25 – 30 Jan 2027',
    dayNumber: '25',
    monthShort: 'JAN',
    location: 'Bursar & Stores Block, Riverside Road',
    summary:
      'Navy-and-emerald uniforms, exercise books, and South Sudan National Curriculum textbooks ready for collection.',
    details:
      'To avoid Term 1 opening-morning queues, families are encouraged to complete uniform fitting and collect stationery packs during the final week of January. Returning families receive a 10% early-settlement reduction on annual activity fees.',
    actionRequired: 'Bring your pupil admission slip or 2026 report card to the Bursar desk.',
    audience: 'All Returning & Newly Admitted Pupils',
  },
  {
    id: 'orientation-jan-2027',
    title: 'New Parent Orientation & Campus Welcome',
    category: 'notice',
    dateIso: '2027-01-29',
    displayDate: 'Friday, 29 Jan 2027 · 9:00 AM',
    dayNumber: '29',
    monthShort: 'JAN',
    location: 'Acacia Courtyard & Classrooms, Nimule',
    summary:
      'Meet class teachers, tour the solar-lit library and borehole water station, and review school bus routes.',
    details:
      'Incoming Nursery, Primary 1, and transfer families will meet the Headteacher, review safety and safeguarding guidelines, and confirm morning pickup points across Nimule Town, Malakia, and Abila.',
    actionRequired: 'Confirm attendance with the Admissions Office before 27 January.',
    audience: 'New Families & P1 Guardians',
  },
  {
    id: 'term-1-opening-feb-2027',
    title: 'Term 1 Opening Day — 2027 Academic Year',
    category: 'term',
    dateIso: '2027-02-01',
    endDateIso: '2027-04-30',
    displayDate: 'Monday, 1 Feb 2027 · 7:30 AM',
    dayNumber: '01',
    monthShort: 'FEB',
    location: 'All Classrooms (ECD – Primary 8)',
    summary:
      'Gates open at 7:15 AM for the start of Term 1. Full morning lessons and hot lunch service begin Day One.',
    details:
      'Term 1 runs for 13 weeks from 1 February through 30 April 2027. Pupils should arrive in full navy and emerald uniform with labelled water bottles. School buses depart Malakia and Border Road stops at 6:45 AM sharp.',
    actionRequired: 'Submit updated emergency contact cards to class teachers on arrival.',
    audience: 'All Pupils & Staff',
  },
  {
    id: 'midterm-break-mar-2027',
    title: 'Term 1 Mid-Term Break & Easter Holiday',
    category: 'holiday',
    dateIso: '2027-03-26',
    endDateIso: '2027-04-04',
    displayDate: '26 Mar – 4 Apr 2027',
    dayNumber: '26',
    monthShort: 'MAR',
    location: 'Campus Closed · Classes Resume 5 April',
    summary:
      'Ten-day mid-term and Easter recess following Term 1 continuous assessment week.',
    details:
      'Mid-term assessments conclude on Thursday, 25 March. Pupils break for Easter and mid-term rest from Friday, 26 March and return to class on Monday, 5 April at 7:30 AM.',
    audience: 'All ECD – Primary 8 Families',
  },
  {
    id: 'p8-mock-notice-apr-2027',
    title: 'Primary 8 National Exam Prep & Parent Briefing',
    category: 'notice',
    dateIso: '2027-04-12',
    displayDate: 'Monday, 12 Apr 2027 · 2:00 PM',
    dayNumber: '12',
    monthShort: 'APR',
    location: 'Science & Upper Primary Block',
    summary:
      'Mandatory registration review and Saturday study clinic schedule for all Primary 8 candidate families.',
    details:
      'Parents of Primary 8 candidates will receive the official South Sudan Certificate of Primary Education (CPE) mock timetable, review index number verification, and sign up for supervised afternoon reading clinics.',
    actionRequired: 'Bring two passport photographs and birth certificate copy for candidate registration.',
    audience: 'Primary 8 Parents & Guardians',
  },
  {
    id: 'term-2-opening-may-2027',
    title: 'Term 2 Opening Day & Science Fair Launch',
    category: 'term',
    dateIso: '2027-05-17',
    endDateIso: '2027-08-13',
    displayDate: 'Monday, 17 May 2027 · 7:30 AM',
    dayNumber: '17',
    monthShort: 'MAY',
    location: 'Main Campus, Nimule',
    summary:
      'Term 2 begins with full curriculum instruction, Nile River Eco Club projects, and inter-house athletics.',
    details:
      'Term 2 runs from 17 May to 13 August 2027. Highlights include the Eastern Equatoria Primary Science & Agriculture Exhibition and Inter-House Football & Netball Cup.',
    audience: 'All Pupils & Staff',
  },
];

export function filterBulletins(
  items: SchoolBulletin[],
  filter: BulletinFilter,
): SchoolBulletin[] {
  if (filter === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === filter);
}

export function sortBulletinsByDate(items: SchoolBulletin[]): SchoolBulletin[] {
  return [...items].sort((a, b) => a.dateIso.localeCompare(b.dateIso));
}

export function getNextBulletinIndex(
  currentIndex: number,
  total: number,
  direction: 'next' | 'prev',
): number {
  if (total <= 0) {
    return 0;
  }
  if (direction === 'next') {
    return (currentIndex + 1) % total;
  }
  return (currentIndex - 1 + total) % total;
}

export function parseIsoDateUtc(isoDate: string): number {
  const [year, month, day] = isoDate.split('-').map(Number);
  return Date.UTC(year, (month || 1) - 1, day || 1);
}

export function getDaysUntilLabel(
  targetIso: string,
  referenceIso: string,
  endDateIso?: string,
): string {
  const targetMs = parseIsoDateUtc(targetIso);
  const refMs = parseIsoDateUtc(referenceIso);
  const msPerDay = 86_400_000;
  const diffDays = Math.round((targetMs - refMs) / msPerDay);

  if (diffDays === 0) {
    return 'Today';
  }
  if (diffDays === 1) {
    return 'Tomorrow';
  }
  if (diffDays > 1) {
    return `In ${diffDays} days`;
  }
  if (endDateIso) {
    const endMs = parseIsoDateUtc(endDateIso);
    if (refMs <= endMs) {
      return 'In progress';
    }
  }
  return 'Completed';
}

export function getCategoryLabel(category: BulletinCategory): string {
  switch (category) {
    case 'term':
      return 'School Term';
    case 'holiday':
      return 'Holiday';
    case 'notice':
      return 'Parent Notice';
  }
}

export function validateAdmissionInquiry(
  values: AdmissionFormValues,
): AdmissionValidationErrors {
  const errors: AdmissionValidationErrors = {};
  const parent = values.parentName.trim();
  const child = values.childName.trim();
  const contact = values.contact.trim();

  if (parent.length < 2) {
    errors.parentName = 'Please enter the parent or guardian full name.';
  }

  if (child.length < 2) {
    errors.childName = 'Please enter the pupil full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = contact.replace(/[\s\-()+]/g, '');
  const isPhoneValid = /^\d{7,15}$/.test(phoneDigits);
  const isEmailValid = emailPattern.test(contact);

  if (!contact) {
    errors.contact = 'Enter a phone number or email address so our Nimule office can reply.';
  } else if (!isPhoneValid && !isEmailValid) {
    errors.contact = 'Provide a valid phone number (e.g. +211 920 000 000) or email address.';
  }

  if (!values.gradeLevel) {
    errors.gradeLevel = 'Select the class level you are applying for.';
  }

  return errors;
}

export function createInquiryReference(seedNumber: number): string {
  const padded = String(1000 + (seedNumber % 9000)).padStart(4, '0');
  return `RBP-2027-${padded}`;
}
