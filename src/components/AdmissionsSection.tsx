import {FormEvent, useEffect, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bus,
  Check,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  FileText,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  ENROLLMENT_STEPS,
  FEE_TIERS,
  FeeTier,
  StudentApplicationErrors,
  StudentApplicationValues,
  SubmittedApplicationRecord,
  buildApplicationReceiptText,
  buildFeeScheduleCsv,
  buildFeeScheduleHtml,
  calculateTierTotals,
  validateStudentApplication,
} from '../utils/admissionsData';
import {createInquiryReference} from '../utils/schoolCalendar';

interface AdmissionsSectionProps {
  preferredStage?: string;
}

const GRADE_OPTIONS = [
  'Nursery / ECD (Baby, Middle, Top)',
  'Primary 1',
  'Primary 2',
  'Primary 3',
  'Primary 4',
  'Primary 5',
  'Primary 6',
  'Primary 7',
  'Primary 8',
];

const NIMULE_ZONES = [
  'Nimule Town Centre',
  'Malakia',
  'Abila',
  'Border Road / Customs Area',
  'Keleku / Nearby Magwi',
];

const STORAGE_KEY = 'riverbank_nimule_applications_v2';

function loadSavedApplications(): SubmittedApplicationRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function triggerFileDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], {type: mimeType});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function AdmissionsSection({
  preferredStage,
}: AdmissionsSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [selectedTierId, setSelectedTierId] = useState<FeeTier['id']>('ecd');
  const [includeBusInFeeView, setIncludeBusInFeeView] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);

  const [formValues, setFormValues] = useState<StudentApplicationValues>({
    inquiryType: 'admission',
    parentName: '',
    childName: '',
    childDob: '',
    contact: '',
    gradeLevel: GRADE_OPTIONS[0],
    residentialZone: NIMULE_ZONES[0],
    transportOption: 'dropoff',
    previousSchool: '',
    notes: '',
    guardianConfirmed: false,
  });

  const [errors, setErrors] = useState<StudentApplicationErrors>({});
  const [submittedList, setSubmittedList] = useState<SubmittedApplicationRecord[]>(
    () => (typeof window !== 'undefined' ? loadSavedApplications() : []),
  );
  const [justSubmitted, setJustSubmitted] =
    useState<SubmittedApplicationRecord | null>(null);

  useEffect(() => {
    if (!preferredStage) return;
    const lower = preferredStage.toLowerCase();
    if (lower.includes('nursery')) {
      setFormValues((prev) => ({...prev, gradeLevel: GRADE_OPTIONS[0]}));
      setSelectedTierId('ecd');
    } else if (lower.includes('lower')) {
      setFormValues((prev) => ({...prev, gradeLevel: 'Primary 1'}));
      setSelectedTierId('lower');
    } else if (lower.includes('upper')) {
      setFormValues((prev) => ({...prev, gradeLevel: 'Primary 4'}));
      setSelectedTierId('upper');
    } else if (lower.includes('candidate')) {
      setFormValues((prev) => ({...prev, gradeLevel: 'Primary 7'}));
      setSelectedTierId('upper');
    }
  }, [preferredStage]);

  const activeStep = ENROLLMENT_STEPS[activeStepIndex];
  const activeTier =
    FEE_TIERS.find((tier) => tier.id === selectedTierId) || FEE_TIERS[0];
  const tierTotals = calculateTierTotals(activeTier, includeBusInFeeView);

  const handleDownloadHtmlFeeSheet = () => {
    const html = buildFeeScheduleHtml(FEE_TIERS);
    triggerFileDownload(
      html,
      'RiverBank-Nimule-2027-Fee-Structure.html',
      'text/html;charset=utf-8',
    );
    setDownloadStatus('Downloaded printable 2027 Fee Structure (.html).');
  };

  const handleDownloadCsvFeeSheet = () => {
    const csv = buildFeeScheduleCsv(FEE_TIERS);
    triggerFileDownload(
      csv,
      'RiverBank-Nimule-2027-Fee-Structure.csv',
      'text/csv;charset=utf-8',
    );
    setDownloadStatus('Downloaded 2027 Fee Structure spreadsheet (.csv).');
  };

  const handleDownloadReceipt = (record: SubmittedApplicationRecord) => {
    const text = buildApplicationReceiptText(record);
    triggerFileDownload(
      text,
      `${record.referenceCode}-Application-Receipt.txt`,
      'text/plain;charset=utf-8',
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateStudentApplication(formValues);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const newRecord: SubmittedApplicationRecord = {
      ...formValues,
      referenceCode: createInquiryReference(submittedList.length + 1),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const nextList = [newRecord, ...submittedList];
    setSubmittedList(nextList);
    setJustSubmitted(newRecord);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota issues gracefully
    }

    setErrors({});
    setFormValues({
      inquiryType: formValues.inquiryType,
      parentName: '',
      childName: '',
      childDob: '',
      contact: '',
      gradeLevel: GRADE_OPTIONS[0],
      residentialZone: NIMULE_ZONES[0],
      transportOption: 'dropoff',
      previousSchool: '',
      notes: '',
      guardianConfirmed: false,
    });
  };

  return (
    <section
      id="admissions"
      className="bg-gradient-to-br from-[#0A2240] via-[#0B2D48] to-[#0E4735] text-white py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-wider uppercase text-amber-300">
            Admissions Open for 2027
          </p>
          <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight text-balance">
            Step-by-Step Enrollment, 2027 Fees &amp; Online Application
          </h2>
          <p className="mt-4 text-base text-slate-200 leading-relaxed">
            Follow our transparent four-step enrollment pathway, download the official
            2027 termly fee structure, and submit your child’s application online for
            Term 1 opening 1 February 2027 in Nimule.
          </p>
        </div>

        {/* Top Interactive Row: Enrollment Guide + Downloadable Fee Structures */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Step-by-Step Enrollment Guide */}
          <div className="lg:col-span-6 bg-[#07172C]/85 border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-extrabold text-white">
                  4-Step Enrollment Guide
                </h3>
                <span className="text-xs font-bold text-amber-300 tabular-nums">
                  Step {activeStep.number} of 04
                </span>
              </div>

              {/* Step Selector Tabs */}
              <div
                role="tablist"
                aria-label="Enrollment steps"
                className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2"
              >
                {ENROLLMENT_STEPS.map((step, index) => {
                  const isActive = index === activeStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveStepIndex(index)}
                      className={`text-left p-3 rounded-lg border transition-colors duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-emerald-600 border-emerald-400 text-white'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="block text-xs font-bold tabular-nums opacity-85">
                        Step {step.number}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold line-clamp-1">
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Step Panel */}
              <div role="tabpanel" className="mt-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-emerald-300">
                  <span>Step {activeStep.number}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-300">{activeStep.duration}</span>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {activeStep.title}
                </h4>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  {activeStep.summary}
                </p>

                <ul className="space-y-2.5 pt-2">
                  {activeStep.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-100"
                    >
                      <Check
                        className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="pt-3 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                  <span className="font-semibold text-amber-300">Nimule Office Tip: </span>
                  {activeStep.officeTip}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((prev) => Math.max(0, prev - 1))
                  }
                  disabled={activeStepIndex === 0}
                  aria-label="Previous enrollment step"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      Math.min(ENROLLMENT_STEPS.length - 1, prev + 1),
                    )
                  }
                  disabled={activeStepIndex === ENROLLMENT_STEPS.length - 1}
                  aria-label="Next enrollment step"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors cursor-pointer"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <a
                href="#online-application-form"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-300 hover:text-emerald-200 transition-colors"
              >
                <span>Start Application Below</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Interactive 2027 Fee Structures & Download Panel */}
          <div className="lg:col-span-6 bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    2027 Termly Fee Structures
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Clear per-term fees in USD with South Sudanese Pound (SSP) reference
                  </p>
                </div>
              </div>

              {/* Fee Stage Selector */}
              <div
                role="tablist"
                aria-label="Select school fee tier"
                className="mt-5 flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg"
              >
                {FEE_TIERS.map((tier) => {
                  const isSelected = tier.id === activeTier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`flex-1 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'bg-[#0A2240] text-white'
                          : 'text-slate-700 hover:text-slate-950 hover:bg-white/70'
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium text-slate-600">
                  <span className="font-bold text-slate-900">{activeTier.classes}:</span>{' '}
                  {activeTier.earlyDiscountNote}
                </p>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeBusInFeeView}
                    onChange={(e) => setIncludeBusInFeeView(e.target.checked)}
                    className="w-4 h-4 accent-emerald-700 rounded cursor-pointer"
                  />
                  <Bus className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Include School Bus</span>
                </label>
              </div>

              {/* Fee Breakdown Table */}
              <div className="mt-4 overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <th className="py-2.5 px-3.5 font-semibold">Fee Item</th>
                      <th className="py-2.5 px-3 font-semibold text-right">USD</th>
                      <th className="py-2.5 px-3.5 font-semibold text-right">
                        SSP Ref.
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {activeTier.items.map((item) => {
                      const dimmed = item.optional && !includeBusInFeeView;
                      return (
                        <tr
                          key={item.label}
                          className={dimmed ? 'text-slate-400 bg-slate-50/40' : 'text-slate-800'}
                        >
                          <td className="py-2.5 px-3.5">
                            <span className="font-medium block">
                              {item.label}
                              {item.optional ? ' (Optional)' : ''}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {item.frequency}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-semibold tabular-nums whitespace-nowrap">
                            ${item.usdAmount}
                          </td>
                          <td className="py-2.5 px-3.5 text-right tabular-nums whitespace-nowrap">
                            {item.sspAmount.toLocaleString('en-US')}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="bg-emerald-50 border-t border-emerald-200 text-emerald-950 font-bold">
                      <td className="py-3 px-3.5">
                        Estimated Entry Total{' '}
                        {includeBusInFeeView ? '(With Bus)' : '(Without Bus)'}
                      </td>
                      <td className="py-3 px-3 text-right tabular-nums whitespace-nowrap">
                        ${tierTotals.usdTotal}
                      </td>
                      <td className="py-3 px-3.5 text-right tabular-nums whitespace-nowrap">
                        {tierTotals.sspTotal.toLocaleString('en-US')} SSP
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            <div className="mt-5 pt-5 border-t border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleDownloadHtmlFeeSheet}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download 2027 Fee Structure</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadCsvFeeSheet}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileSpreadsheet className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>Download CSV</span>
                </button>
              </div>

              {downloadStatus && (
                <p
                  role="status"
                  className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{downloadStatus}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Lower Split: Nimule Office Info + Full Online Student Application Form */}
        <div
          id="online-application-form"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-4 border-t border-white/15"
        >
          {/* Left column: Office Details & Submitted Applications */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-2xl font-extrabold text-white tracking-tight">
                Nimule Admissions Desk
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed">
                Installment plans (60% at opening, 40% by Week 6) and sibling discounts
                (8% for third child and beyond) are arranged directly with our Bursar.
              </p>
            </div>

            <div className="space-y-4 pt-2 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Campus Address</p>
                  <p className="text-slate-300">
                    Riverside Road, Nimule Town, Magwi County, Eastern Equatoria State,
                    South Sudan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Admissions Office Hours</p>
                  <p className="text-slate-300">
                    Monday – Friday: 8:00 AM – 4:00 PM · Saturday: 9:00 AM – 12:30 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">Direct Telephone &amp; Email</p>
                  <p className="text-slate-300 tabular-nums">
                    +211 924 180 410 · admissions@riverbanknimule.edu.ss
                  </p>
                </div>
              </div>
            </div>

            {submittedList.length > 0 && (
              <div className="bg-white/10 border border-emerald-400/50 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-300 text-sm font-bold">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>Recent Application Recorded</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownloadReceipt(submittedList[0])}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Receipt</span>
                  </button>
                </div>
                <div className="text-sm text-slate-100 space-y-1">
                  <p>
                    Reference:{' '}
                    <span className="font-bold text-amber-300 tabular-nums">
                      {submittedList[0].referenceCode}
                    </span>
                  </p>
                  <p>
                    Pupil: <span className="font-semibold">{submittedList[0].childName}</span>{' '}
                    ({submittedList[0].gradeLevel})
                  </p>
                  <p className="text-xs text-slate-300">
                    Zone: {submittedList[0].residentialZone} ·{' '}
                    {submittedList[0].transportOption === 'bus'
                      ? 'School bus requested'
                      : 'Parent drop-off'}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right column: Full Online Application Form */}
          <div className="lg:col-span-7 bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-xl font-extrabold text-slate-900">
              Online New Student Application Form
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Apply online for Nursery through Primary 8 placement or switch to schedule
              a guided campus visit.
            </p>

            {justSubmitted && (
              <div
                role="status"
                className="mt-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm space-y-2"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold">
                      Application Received — Reference{' '}
                      <span className="tabular-nums">{justSubmitted.referenceCode}</span>
                    </p>
                    <p className="text-emerald-900 mt-0.5">
                      Thank you, {justSubmitted.parentName}. We recorded{' '}
                      {justSubmitted.childName} for {justSubmitted.gradeLevel}. Our
                      Nimule office will contact {justSubmitted.contact}.
                    </p>
                  </div>
                </div>
                <div className="pl-8">
                  <button
                    type="button"
                    onClick={() => handleDownloadReceipt(justSubmitted)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 underline cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download Application Receipt (.txt)</span>
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              {/* Mode selector */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFormValues((prev) => ({...prev, inquiryType: 'admission'}));
                    setErrors({});
                  }}
                  aria-pressed={formValues.inquiryType === 'admission'}
                  className={`py-2.5 px-4 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                    formValues.inquiryType === 'admission'
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  New Student Application
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFormValues((prev) => ({...prev, inquiryType: 'tour'}));
                    setErrors({});
                  }}
                  aria-pressed={formValues.inquiryType === 'tour'}
                  className={`py-2.5 px-4 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                    formValues.inquiryType === 'tour'
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  Book Campus Tour
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="parent-name"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Parent or Guardian Name
                  </label>
                  <input
                    id="parent-name"
                    type="text"
                    value={formValues.parentName}
                    onChange={(e) => {
                      setFormValues((prev) => ({...prev, parentName: e.target.value}));
                      if (errors.parentName) {
                        setErrors((prev) => ({...prev, parentName: undefined}));
                      }
                    }}
                    placeholder="e.g. Grace Ayen"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  />
                  {errors.parentName && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.parentName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="child-name"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Pupil Full Name
                  </label>
                  <input
                    id="child-name"
                    type="text"
                    value={formValues.childName}
                    onChange={(e) => {
                      setFormValues((prev) => ({...prev, childName: e.target.value}));
                      if (errors.childName) {
                        setErrors((prev) => ({...prev, childName: undefined}));
                      }
                    }}
                    placeholder="e.g. David Deng"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  />
                  {errors.childName && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.childName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="child-dob"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Pupil Date of Birth
                  </label>
                  <input
                    id="child-dob"
                    type="date"
                    value={formValues.childDob}
                    onChange={(e) => {
                      setFormValues((prev) => ({...prev, childDob: e.target.value}));
                      if (errors.childDob) {
                        setErrors((prev) => ({...prev, childDob: undefined}));
                      }
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  />
                  {errors.childDob && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.childDob}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="grade-level"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Target Class Level
                  </label>
                  <select
                    id="grade-level"
                    value={formValues.gradeLevel}
                    onChange={(e) => {
                      setFormValues((prev) => ({...prev, gradeLevel: e.target.value}));
                      if (errors.gradeLevel) {
                        setErrors((prev) => ({...prev, gradeLevel: undefined}));
                      }
                    }}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  >
                    {GRADE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.gradeLevel && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.gradeLevel}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Phone or Email
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={formValues.contact}
                    onChange={(e) => {
                      setFormValues((prev) => ({...prev, contact: e.target.value}));
                      if (errors.contact) {
                        setErrors((prev) => ({...prev, contact: undefined}));
                      }
                    }}
                    placeholder="+211 924 000 000"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  />
                  {errors.contact && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="residential-zone"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Residential Area
                  </label>
                  <select
                    id="residential-zone"
                    value={formValues.residentialZone}
                    onChange={(e) =>
                      setFormValues((prev) => ({
                        ...prev,
                        residentialZone: e.target.value,
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  >
                    {NIMULE_ZONES.map((zone) => (
                      <option key={zone} value={zone}>
                        {zone}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="transport-option"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    School Transport
                  </label>
                  <select
                    id="transport-option"
                    value={formValues.transportOption}
                    onChange={(e) =>
                      setFormValues((prev) => ({
                        ...prev,
                        transportOption: e.target.value as 'dropoff' | 'bus',
                      }))
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  >
                    <option value="dropoff">Parent Drop-off</option>
                    <option value="bus">School Bus Route</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="previous-school"
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Previous School (Optional)
                  </label>
                  <input
                    id="previous-school"
                    type="text"
                    value={formValues.previousSchool}
                    onChange={(e) =>
                      setFormValues((prev) => ({
                        ...prev,
                        previousSchool: e.target.value,
                      }))
                    }
                    placeholder="If transferring"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block text-sm font-semibold text-slate-800 mb-1.5"
                >
                  Health, Learning or Visit Notes (Optional)
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={2}
                  value={formValues.notes}
                  onChange={(e) =>
                    setFormValues((prev) => ({...prev, notes: e.target.value}))
                  }
                  placeholder="Share allergies, sibling enrollment, or preferred visit day."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600"
                />
              </div>

              {formValues.inquiryType === 'admission' && (
                <div>
                  <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formValues.guardianConfirmed}
                      onChange={(e) => {
                        setFormValues((prev) => ({
                          ...prev,
                          guardianConfirmed: e.target.checked,
                        }));
                        if (errors.guardianConfirmed) {
                          setErrors((prev) => ({
                            ...prev,
                            guardianConfirmed: undefined,
                          }));
                        }
                      }}
                      className="w-4 h-4 mt-0.5 accent-emerald-700 rounded cursor-pointer shrink-0"
                    />
                    <span>
                      I confirm the details above are accurate and understand original
                      birth &amp; school transfer documents will be verified on campus.
                    </span>
                  </label>
                  {errors.guardianConfirmed && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.guardianConfirmed}
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 text-sm sm:text-base font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors duration-150 cursor-pointer"
              >
                {formValues.inquiryType === 'admission'
                  ? 'Submit Online Student Application'
                  : 'Request Campus Tour'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
