import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCHOOL_BULLETINS,
  createInquiryReference,
  filterBulletins,
  getCategoryLabel,
  getDaysUntilLabel,
  getNextBulletinIndex,
  sortBulletinsByDate,
  validateAdmissionInquiry,
} from './schoolCalendar';

test('filterBulletins returns all items when filter is all and narrows by category', () => {
  const all = filterBulletins(SCHOOL_BULLETINS, 'all');
  assert.equal(all.length, SCHOOL_BULLETINS.length);

  const holidays = filterBulletins(SCHOOL_BULLETINS, 'holiday');
  assert.ok(holidays.length > 0);
  assert.ok(holidays.every((item) => item.category === 'holiday'));

  const terms = filterBulletins(SCHOOL_BULLETINS, 'term');
  assert.ok(terms.length >= 2);
  assert.ok(terms.every((item) => item.category === 'term'));

  const notices = filterBulletins(SCHOOL_BULLETINS, 'notice');
  assert.ok(notices.length >= 2);
  assert.ok(notices.every((item) => item.category === 'notice'));
});

test('sortBulletinsByDate orders bulletins chronologically', () => {
  const reversed = [...SCHOOL_BULLETINS].reverse();
  const sorted = sortBulletinsByDate(reversed);
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(sorted[i - 1].dateIso <= sorted[i].dateIso);
  }
});

test('getNextBulletinIndex wraps cleanly in both directions', () => {
  assert.equal(getNextBulletinIndex(0, 5, 'next'), 1);
  assert.equal(getNextBulletinIndex(4, 5, 'next'), 0);
  assert.equal(getNextBulletinIndex(0, 5, 'prev'), 4);
  assert.equal(getNextBulletinIndex(2, 5, 'prev'), 1);
  assert.equal(getNextBulletinIndex(0, 0, 'next'), 0);
});

test('getDaysUntilLabel computes deterministic relative labels without timezone drift', () => {
  assert.equal(getDaysUntilLabel('2026-12-18', '2026-12-15'), 'In 3 days');
  assert.equal(getDaysUntilLabel('2026-12-15', '2026-12-15'), 'Today');
  assert.equal(getDaysUntilLabel('2026-12-16', '2026-12-15'), 'Tomorrow');
  assert.equal(
    getDaysUntilLabel('2026-12-18', '2026-12-22', '2027-01-31'),
    'In progress',
  );
  assert.equal(getDaysUntilLabel('2026-12-10', '2026-12-15'), 'Completed');
});

test('getCategoryLabel returns human-readable labels', () => {
  assert.equal(getCategoryLabel('term'), 'School Term');
  assert.equal(getCategoryLabel('holiday'), 'Holiday');
  assert.equal(getCategoryLabel('notice'), 'Parent Notice');
});

test('validateAdmissionInquiry catches empty/invalid inputs and accepts valid phone or email', () => {
  const invalid = validateAdmissionInquiry({
    parentName: '',
    childName: 'A',
    contact: 'invalid-contact',
    gradeLevel: '',
    inquiryType: 'admission',
    notes: '',
  });
  assert.ok(invalid.parentName);
  assert.ok(invalid.childName);
  assert.ok(invalid.contact);
  assert.ok(invalid.gradeLevel);

  const validPhone = validateAdmissionInquiry({
    parentName: 'Grace Ayen',
    childName: 'David Deng',
    contact: '+211 924 118 420',
    gradeLevel: 'Primary 3',
    inquiryType: 'admission',
    notes: 'Transferring within Nimule.',
  });
  assert.deepEqual(validPhone, {});

  const validEmail = validateAdmissionInquiry({
    parentName: 'Samuel Okello',
    childName: 'Mary Keji',
    contact: 'samuel.okello@example.org',
    gradeLevel: 'Nursery / ECD',
    inquiryType: 'tour',
    notes: '',
  });
  assert.deepEqual(validEmail, {});
});

test('createInquiryReference generates stable formatted reference codes', () => {
  assert.equal(createInquiryReference(1), 'RBP-2027-1001');
  assert.equal(createInquiryReference(42), 'RBP-2027-1042');
});
