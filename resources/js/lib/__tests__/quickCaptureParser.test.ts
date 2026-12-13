import { describe, expect, it } from 'vitest';
import { parseQuickCapture } from '../quickCaptureParser';

// Sunday, 2026-12-13
const refDate = new Date(2026, 11, 13, 10, 0, 0);

describe('parseQuickCapture', () => {
  it('parses full Indonesian sentence with date, time, priority, project, and labels', () => {
    const result = parseQuickCapture(
      'review desain besok jam 3 sore !tinggi #kerja @desain @ui',
      refDate,
    );

    expect(result.title).toBe('review desain');
    expect(result.dueDate).toBe('2026-12-14');
    expect(result.dueTime).toBe('15:00');
    expect(result.priority).toBe('high');
    expect(result.projectName).toBe('kerja');
    expect(result.labels).toEqual(['desain', 'ui']);
  });

  it('parses relative dates like hari ini, lusa, minggu depan', () => {
    expect(parseQuickCapture('rapat hari ini', refDate).dueDate).toBe('2026-12-13');
    expect(parseQuickCapture('kirim berkas lusa', refDate).dueDate).toBe('2026-12-15');
    expect(parseQuickCapture('evaluasi minggu depan', refDate).dueDate).toBe('2026-12-20');
  });

  it('parses weekday names and explicit Indonesian dates', () => {
    expect(parseQuickCapture('olahraga senin', refDate).dueDate).toBe('2026-12-14');
    expect(parseQuickCapture('demo klien jumat depan', refDate).dueDate).toBe('2026-12-25');
    expect(parseQuickCapture('liburan 25 desember 2026', refDate).dueDate).toBe('2026-12-25');
    expect(parseQuickCapture('bayar tagihan 20/12', refDate).dueDate).toBe('2026-12-20');
  });

  it('parses 24h and meridiem times', () => {
    expect(parseQuickCapture('standup 09:30', refDate).dueTime).toBe('09:30');
    expect(parseQuickCapture('makan malam jam 8 malam', refDate).dueTime).toBe('20:00');
    expect(parseQuickCapture('call jam 15.45', refDate).dueTime).toBe('15:45');
  });

  it('parses priority shortcuts !1 through !4 and English keywords', () => {
    expect(parseQuickCapture('cek !1', refDate).priority).toBe('low');
    expect(parseQuickCapture('cek !2', refDate).priority).toBe('medium');
    expect(parseQuickCapture('cek !3', refDate).priority).toBe('high');
    expect(parseQuickCapture('cek !4', refDate).priority).toBe('urgent');
    expect(parseQuickCapture('cek !urgent', refDate).priority).toBe('urgent');
  });

  it('parses recurrence rules', () => {
    const weekly = parseQuickCapture('sync tim tiap senin', refDate);
    expect(weekly.recurrenceRule).toBe('FREQ=WEEKLY;BYDAY=MO');
    expect(weekly.recurrenceLabel).toBe('Tiap Senin');

    const daily = parseQuickCapture('minum vitamin setiap hari', refDate);
    expect(daily.recurrenceRule).toBe('FREQ=DAILY');
  });
});
