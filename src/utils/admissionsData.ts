export interface EnrollmentStep {
  number: string;
  id: string;
  title: string;
  duration: string;
  summary: string;
  checklist: string[];
  officeTip: string;
}

export interface FeeLineItem {
  label: string;
  frequency: string;
  usdAmount: number;
  sspAmount: number;
  optional?: boolean;
}

export interface FeeTier {
  id: 'ecd' | 'lower' | 'upper';
  label: string;
  classes: string;
  items: FeeLineItem[];
  earlyDiscountNote: string;
}

export interface StudentApplicationValues {
  inquiryType: 'admission' | 'tour';
  parentName: string;
  childName: string;
  childDob: string;
  contact: string;
  gradeLevel: string;
  residentialZone: string;
  transportOption: 'dropoff' | 'bus';
  previousSchool: string;
  notes: string;
  guardianConfirmed: boolean;
}

export interface StudentApplicationErrors {
  parentName?: string;
  childName?: string;
  childDob?: string;
  contact?: string;
  gradeLevel?: string;
  guardianConfirmed?: string;
}

export interface SubmittedApplicationRecord extends StudentApplicationValues {
  referenceCode: string;
  submittedAt: string;
}

export const ENROLLMENT_STEPS: EnrollmentStep[] = [
  {
    number: '01',
    id: 'inquiry-tour',
    title: 'Online Application or Campus Visit',
    duration: 'Day 1 · 15 mins',
    summary:
      'Submit the online student application form below or visit our Riverside Road Admissions Desk in Nimule to meet the Headteacher and tour classrooms.',
    checklist: [
      'Select your child’s target class (Nursery / ECD through Primary 8)',
      'Share preferred Nimule bus route if transport is required',
      'Receive your application reference number immediately',
    ],
    officeTip:
      'Walk-in campus tours run Monday–Friday (8:30 AM – 3:30 PM) and Saturday mornings (9:00 AM – 12:00 PM).',
  },
  {
    number: '02',
    id: 'assessment',
    title: 'Friendly Pupil Placement Check',
    duration: '30–45 mins · Scheduled on Campus',
    summary:
      'Pupils joining Primary 1–8 complete a supportive English reading and mathematics placement check so teachers place them in the right learning group.',
    checklist: [
      'Nursery & ECD children join a 20-minute play-based readiness chat',
      'Primary 1–3 learners complete short phonics and number activities',
      'Primary 4–8 transfers take a written English & Maths placement review',
    ],
    officeTip:
      'No special cramming is needed—our teachers focus on comfort, fluency, and identifying where your child shines.',
  },
  {
    number: '03',
    id: 'documents',
    title: 'Document & Health Verification',
    duration: 'Same Day · Bursar & Admissions',
    summary:
      'Submit pupil identification, vaccination details, and previous school records so we can open an official River Bank pupil file.',
    checklist: [
      'Copy of Birth Certificate or Nationality / Notification of Birth',
      'Two recent passport-size photographs of the pupil',
      'Latest school report card / transfer letter (for Primary 2–8 transfers)',
      'Immunization record & emergency guardian phone numbers',
    ],
    officeTip:
      'If a transfer report card is pending from your previous school, provisional placement can be held for 14 days.',
  },
  {
    number: '04',
    id: 'settlement',
    title: 'Fee Settlement & Uniform Fitting',
    duration: 'Before Term Opening',
    summary:
      'Complete Term 1 tuition payment at the Nimule Bursar Office or partner bank, collect textbook packs, and size navy-and-emerald uniforms.',
    checklist: [
      'Review the 2027 Fee Structure for your child’s stage',
      'Pay Term 1 tuition (or 60% opening installment plan)',
      'Collect navy & emerald uniform set, exercise books, and bus pass',
    ],
    officeTip:
      'Families settling full-term tuition before 25 January 2027 receive a 10% reduction on annual activity & library fees.',
  },
];

export const FEE_TIERS: FeeTier[] = [
  {
    id: 'ecd',
    label: 'Nursery & ECD',
    classes: 'Baby, Middle & Top Class',
    earlyDiscountNote:
      'Includes daily mid-morning porridge, clean borehole water, and sensory play supplies.',
    items: [
      {
        label: 'Termly Tuition & Learning Materials',
        frequency: 'Per Term',
        usdAmount: 95,
        sspAmount: 285000,
      },
      {
        label: 'Hot Nutritious Mid-Day Lunch',
        frequency: 'Per Term',
        usdAmount: 35,
        sspAmount: 105000,
      },
      {
        label: 'New Pupil Registration & File (One-Time)',
        frequency: 'Once on Entry',
        usdAmount: 15,
        sspAmount: 45000,
      },
      {
        label: 'School Bus Transport (Malakia / Abila / Border)',
        frequency: 'Per Term',
        usdAmount: 40,
        sspAmount: 120000,
        optional: true,
      },
    ],
  },
  {
    id: 'lower',
    label: 'Lower Primary (P1–P3)',
    classes: 'Primary 1, Primary 2 & Primary 3',
    earlyDiscountNote:
      'Includes guided reading readers, phonics workbooks, and afternoon sports access.',
    items: [
      {
        label: 'Termly Tuition & Classroom Resources',
        frequency: 'Per Term',
        usdAmount: 115,
        sspAmount: 345000,
      },
      {
        label: 'Hot Nutritious Mid-Day Lunch',
        frequency: 'Per Term',
        usdAmount: 35,
        sspAmount: 105000,
      },
      {
        label: 'New Pupil Registration & Assessment (One-Time)',
        frequency: 'Once on Entry',
        usdAmount: 20,
        sspAmount: 60000,
      },
      {
        label: 'School Bus Transport (Malakia / Abila / Border)',
        frequency: 'Per Term',
        usdAmount: 40,
        sspAmount: 120000,
        optional: true,
      },
    ],
  },
  {
    id: 'upper',
    label: 'Upper Primary (P4–P8)',
    classes: 'Primary 4 through Primary 8',
    earlyDiscountNote:
      'Includes Science & Agriculture practical kits, solar reading room access, and P8 mock papers.',
    items: [
      {
        label: 'Termly Tuition & Exam Preparation',
        frequency: 'Per Term',
        usdAmount: 135,
        sspAmount: 405000,
      },
      {
        label: 'Hot Nutritious Mid-Day Lunch',
        frequency: 'Per Term',
        usdAmount: 40,
        sspAmount: 120000,
      },
      {
        label: 'New Pupil Registration & Assessment (One-Time)',
        frequency: 'Once on Entry',
        usdAmount: 20,
        sspAmount: 60000,
      },
      {
        label: 'School Bus Transport (Malakia / Abila / Border)',
        frequency: 'Per Term',
        usdAmount: 40,
        sspAmount: 120000,
        optional: true,
      },
    ],
  },
];

export function calculateTierTotals(
  tier: FeeTier,
  includeOptionalTransport: boolean,
): {usdTotal: number; sspTotal: number} {
  return tier.items.reduce(
    (acc, item) => {
      if (item.optional && !includeOptionalTransport) {
        return acc;
      }
      return {
        usdTotal: acc.usdTotal + item.usdAmount,
        sspTotal: acc.sspTotal + item.sspAmount,
      };
    },
    {usdTotal: 0, sspTotal: 0},
  );
}

export function buildFeeScheduleCsv(tiers: FeeTier[]): string {
  const header = [
    'Stage',
    'Classes',
    'Fee Item',
    'Frequency',
    'Optional',
    'Amount (USD)',
    'Reference (SSP)',
  ].join(',');

  const rows: string[] = [header];
  for (const tier of tiers) {
    for (const item of tier.items) {
      rows.push(
        [
          `"${tier.label}"`,
          `"${tier.classes}"`,
          `"${item.label}"`,
          `"${item.frequency}"`,
          item.optional ? 'Optional' : 'Mandatory',
          String(item.usdAmount),
          String(item.sspAmount),
        ].join(','),
      );
    }
  }
  return rows.join('\n');
}

export function buildFeeScheduleHtml(tiers: FeeTier[]): string {
  const tierSections = tiers
    .map((tier) => {
      const mandatory = calculateTierTotals(tier, false);
      const withBus = calculateTierTotals(tier, true);
      const rows = tier.items
        .map(
          (item) => `
          <tr>
            <td>${item.label}${item.optional ? ' (Optional)' : ''}</td>
            <td>${item.frequency}</td>
            <td style="text-align:right">$${item.usdAmount.toLocaleString('en-US')}</td>
            <td style="text-align:right">${item.sspAmount.toLocaleString('en-US')} SSP</td>
          </tr>`,
        )
        .join('');

      return `
        <section style="margin-bottom:28px;">
          <h2 style="color:#0A2240;margin:0 0 4px;">${tier.label} — ${tier.classes}</h2>
          <p style="color:#475569;margin:0 0 12px;font-size:14px;">${tier.earlyDiscountNote}</p>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            <thead>
              <tr style="background:#0A2240;color:#fff;">
                <th style="text-align:left;padding:8px 10px;">Fee Item</th>
                <th style="text-align:left;padding:8px 10px;">Frequency</th>
                <th style="text-align:right;padding:8px 10px;">USD</th>
                <th style="text-align:right;padding:8px 10px;">SSP Reference</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
            <tfoot>
              <tr style="background:#F1F5F9;font-weight:700;">
                <td colspan="2" style="padding:8px 10px;">Total Without Bus</td>
                <td style="text-align:right;padding:8px 10px;">$${mandatory.usdTotal.toLocaleString('en-US')}</td>
                <td style="text-align:right;padding:8px 10px;">${mandatory.sspTotal.toLocaleString('en-US')} SSP</td>
              </tr>
              <tr style="background:#ECFDF5;font-weight:700;color:#065F46;">
                <td colspan="2" style="padding:8px 10px;">Total With School Bus</td>
                <td style="text-align:right;padding:8px 10px;">$${withBus.usdTotal.toLocaleString('en-US')}</td>
                <td style="text-align:right;padding:8px 10px;">${withBus.sspTotal.toLocaleString('en-US')} SSP</td>
              </tr>
            </tfoot>
          </table>
        </section>`;
    })
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>River Bank Primary School — 2027 Fee Structure</title>
</head>
<body style="font-family:system-ui,-apple-system,sans-serif;max-width:820px;margin:40px auto;padding:0 20px;color:#0F172A;">
  <header style="border-bottom:3px solid #15803D;padding-bottom:16px;margin-bottom:28px;">
    <h1 style="margin:0;color:#0A2240;">River Bank Primary School — 2027 Official Fee Structure</h1>
    <p style="margin:6px 0 0;color:#475569;">Riverside Road, Nimule Town, Magwi County, Eastern Equatoria State, South Sudan · Tel: +211 924 180 410</p>
  </header>
  ${tierSections}
  <footer style="margin-top:32px;padding-top:16px;border-top:1px solid #CBD5E1;font-size:13px;color:#475569;">
    <p>Installment policy: 60% due before Term opening day; remaining 40% due by Week 6. Sibling discount of 8% applies to tuition for third and subsequent children.</p>
  </footer>
</body>
</html>`;
}

export function validateStudentApplication(
  values: StudentApplicationValues,
): StudentApplicationErrors {
  const errors: StudentApplicationErrors = {};
  if (values.parentName.trim().length < 2) {
    errors.parentName = 'Please enter the parent or guardian full name.';
  }
  if (values.childName.trim().length < 2) {
    errors.childName = 'Please enter the pupil full name.';
  }

  const contact = values.contact.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = contact.replace(/[\s\-()+]/g, '');
  if (!contact) {
    errors.contact = 'Enter a phone number or email address for Admissions follow-up.';
  } else if (!/^\d{7,15}$/.test(phoneDigits) && !emailPattern.test(contact)) {
    errors.contact = 'Provide a valid phone number (e.g. +211 924 000 000) or email.';
  }

  if (!values.gradeLevel) {
    errors.gradeLevel = 'Select the target class level.';
  }

  if (values.inquiryType === 'admission') {
    if (!values.childDob) {
      errors.childDob = 'Enter the pupil date of birth for class placement.';
    }
    if (!values.guardianConfirmed) {
      errors.guardianConfirmed =
        'Please confirm that the application details provided are accurate.';
    }
  }

  return errors;
}

export function buildApplicationReceiptText(
  record: SubmittedApplicationRecord,
): string {
  return [
    'RIVER BANK PRIMARY SCHOOL — NIMULE, SOUTH SUDAN',
    '2027 ADMISSIONS APPLICATION RECEIPT',
    '====================================================',
    `Reference Code : ${record.referenceCode}`,
    `Submitted On   : ${record.submittedAt}`,
    `Request Type   : ${record.inquiryType === 'tour' ? 'Campus Visit / Tour' : 'New Student Application'}`,
    `Pupil Name     : ${record.childName}`,
    `Date of Birth  : ${record.childDob || 'N/A (Tour)'}`,
    `Target Class   : ${record.gradeLevel}`,
    `Guardian Name  : ${record.parentName}`,
    `Contact        : ${record.contact}`,
    `Nimule Zone    : ${record.residentialZone}`,
    `School Bus     : ${record.transportOption === 'bus' ? 'Requested' : 'Parent Drop-off'}`,
    `Previous School: ${record.previousSchool || 'None listed'}`,
    `Notes          : ${record.notes || 'None'}`,
    '====================================================',
    'Next Step: Bring Birth Certificate copy & 2 passport photos to Riverside Road Admissions Office.',
    'Tel: +211 924 180 410 | admissions@riverbanknimule.edu.ss',
  ].join('\n');
}
