import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENROLLMENT_STEPS,
  FEE_TIERS,
  buildApplicationReceiptText,
  buildFeeScheduleCsv,
  buildFeeScheduleHtml,
  calculateTierTotals,
  validateStudentApplication,
} from './admissionsData';

test('ENROLLMENT_STEPS contains 4 sequential steps with checklists', () => {
  assert.equal(ENROLLMENT_STEPS.length, 4);
  assert.equal(ENROLLMENT_STEPS[0].number, '01');
  assert.equal(ENROLLMENT_STEPS[3].number, '04');
  assert.ok(ENROLLMENT_STEPS.every((step) => step.checklist.length >= 3));
});

test('calculateTierTotals computes mandatory vs bus-inclusive totals accurately', () => {
  const ecd = FEE_TIERS.find((t) => t.id === 'ecd')!;
  const noBus = calculateTierTotals(ecd, false);
  const withBus = calculateTierTotals(ecd, true);

  assert.equal(noBus.usdTotal, 145);
  assert.equal(noBus.sspTotal, 435000);
  assert.equal(withBus.usdTotal, 185);
  assert.equal(withBus.sspTotal, 555000);
});

test('buildFeeScheduleCsv and buildFeeScheduleHtml include all fee tiers and Nimule details', () => {
  const csv = buildFeeScheduleCsv(FEE_TIERS);
  assert.ok(csv.includes('Nursery & ECD'));
  assert.ok(csv.includes('Lower Primary (P1–P3)'));
  assert.ok(csv.includes('Upper Primary (P4–P8)'));

  const html = buildFeeScheduleHtml(FEE_TIERS);
  assert.ok(html.includes('River Bank Primary School'));
  assert.ok(html.includes('Nimule Town'));
  assert.ok(html.includes('Total With School Bus'));
});

test('validateStudentApplication enforces DOB and guardian consent on admission applications', () => {
  const missingAdmissionFields = validateStudentApplication({
    inquiryType: 'admission',
    parentName: 'Grace Ayen',
    childName: 'David Deng',
    childDob: '',
    contact: '+211 924 118 420',
    gradeLevel: 'Primary 3',
    residentialZone: 'Malakia',
    transportOption: 'bus',
    previousSchool: '',
    notes: '',
    guardianConfirmed: false,
  });

  assert.ok(missingAdmissionFields.childDob);
  assert.ok(missingAdmissionFields.guardianConfirmed);

  const validTour = validateStudentApplication({
    inquiryType: 'tour',
    parentName: 'Grace Ayen',
    childName: 'David Deng',
    childDob: '',
    contact: 'grace.ayen@example.org',
    gradeLevel: 'Primary 3',
    residentialZone: 'Nimule Town',
    transportOption: 'dropoff',
    previousSchool: '',
    notes: '',
    guardianConfirmed: false,
  });

  assert.deepEqual(validTour, {});

  const validAdmission = validateStudentApplication({
    inquiryType: 'admission',
    parentName: 'Grace Ayen',
    childName: 'David Deng',
    childDob: '2018-05-14',
    contact: '+211 924 118 420',
    gradeLevel: 'Primary 3',
    residentialZone: 'Malakia',
    transportOption: 'bus',
    previousSchool: 'St. Mary Primary',
    notes: 'Allergic to peanuts',
    guardianConfirmed: true,
  });

  assert.deepEqual(validAdmission, {});
});

test('buildApplicationReceiptText formats reference and pupil details', () => {
  const text = buildApplicationReceiptText({
    inquiryType: 'admission',
    parentName: 'Grace Ayen',
    childName: 'David Deng',
    childDob: '2018-05-14',
    contact: '+211 924 118 420',
    gradeLevel: 'Primary 3',
    residentialZone: 'Malakia',
    transportOption: 'bus',
    previousSchool: 'St. Mary Primary',
    notes: '',
    guardianConfirmed: true,
    referenceCode: 'RBP-2027-1001',
    submittedAt: '15 Dec 2026',
  });
  assert.ok(text.includes('RBP-2027-1001'));
  assert.ok(text.includes('David Deng'));
  assert.ok(text.includes('Malakia'));
});
