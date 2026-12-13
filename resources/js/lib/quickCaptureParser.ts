import { z } from 'zod';
import { PRIORITIES, type Priority } from '@/lib/tokens';

export const parsedQuickCaptureSchema = z.object({
  title: z.string(),
  dueDate: z.string().nullable(),
  dueTime: z.string().nullable(),
  priority: z.enum(PRIORITIES).nullable(),
  projectName: z.string().nullable(),
  labels: z.array(z.string()),
  recurrenceRule: z.string().nullable(),
  recurrenceLabel: z.string().nullable(),
});

export type ParsedQuickCapture = z.infer<typeof parsedQuickCaptureSchema>;

const WEEKDAYS: Record<string, { index: number; rrule: string; label: string }> = {
  minggu: { index: 0, rrule: 'SU', label: 'Minggu' },
  senin: { index: 1, rrule: 'MO', label: 'Senin' },
  selasa: { index: 2, rrule: 'TU', label: 'Selasa' },
  rabu: { index: 3, rrule: 'WE', label: 'Rabu' },
  kamis: { index: 4, rrule: 'TH', label: 'Kamis' },
  jumat: { index: 5, rrule: 'FR', label: 'Jumat' },
  sabtu: { index: 6, rrule: 'SA', label: 'Sabtu' },
};

const MONTHS: Record<string, number> = {
  jan: 0,
  januari: 0,
  feb: 1,
  februari: 1,
  mar: 2,
  maret: 2,
  apr: 3,
  april: 3,
  mei: 4,
  jun: 5,
  juni: 5,
  jul: 6,
  juli: 6,
  agu: 7,
  agustus: 7,
  sep: 8,
  september: 8,
  okt: 9,
  oktober: 9,
  nov: 10,
  november: 10,
  des: 11,
  desember: 11,
};

function formatDateLocal(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDaysLocal(base: Date, days: number): Date {
  return new Date(base.getFullYear(), base.getMonth(), base.getDate() + days);
}

function getNextWeekday(base: Date, targetWeekday: number, forceNextWeek = false): Date {
  const current = base.getDay();
  let diff = (targetWeekday - current + 7) % 7;
  if (diff === 0 || forceNextWeek) {
    diff += 7;
  }
  return addDaysLocal(base, diff);
}

export function parseQuickCapture(
  rawInput: string,
  referenceDate: Date = new Date(),
): ParsedQuickCapture {
  let text = rawInput.trim();
  let priority: Priority | null = null;
  let projectName: string | null = null;
  const labels: string[] = [];
  let dueDate: string | null = null;
  let dueTime: string | null = null;
  let recurrenceRule: string | null = null;
  let recurrenceLabel: string | null = null;

  const stripMatch = (match: RegExpMatchArray) => {
    const matched = match[0];
    text = text.replace(matched, ' ');
  };

  // 1. Priority (!rendah, !sedang, !tinggi, !urgent, !1..4)
  const priorityMatch = text.match(/(?:^|\s)!(rendah|sedang|tinggi|urgent|low|medium|high|[1-4])(?=\s|$)/i);
  if (priorityMatch?.[1]) {
    const token = priorityMatch[1].toLowerCase();
    if (token === 'rendah' || token === 'low' || token === '1') {
      priority = 'low';
    } else if (token === 'sedang' || token === 'medium' || token === '2') {
      priority = 'medium';
    } else if (token === 'tinggi' || token === 'high' || token === '3') {
      priority = 'high';
    } else if (token === 'urgent' || token === '4') {
      priority = 'urgent';
    }
    stripMatch(priorityMatch);
  }

  // 2. Project (#kerja)
  const projectMatch = text.match(/(?:^|\s)#([\w-]+)(?=\s|$)/i);
  if (projectMatch?.[1]) {
    projectName = projectMatch[1];
    stripMatch(projectMatch);
  }

  // 3. Labels (@desain)
  const labelMatches = [...text.matchAll(/(?:^|\s)@([\w-]+)(?=\s|$)/gi)];
  for (const match of labelMatches) {
    if (match[1]) {
      const normalized = match[1].toLowerCase();
      if (!labels.includes(normalized)) {
        labels.push(normalized);
      }
      text = text.replace(match[0], ' ');
    }
  }

  // 4. Recurrence (tiap/setiap ...)
  const recDayMatch = text.match(/(?:^|\s)(?:se)?tiap\s+(senin|selasa|rabu|kamis|jumat|sabtu|minggu)(?=\s|$)/i);
  if (recDayMatch?.[1]) {
    const dayKey = recDayMatch[1].toLowerCase();
    const dayInfo = WEEKDAYS[dayKey];
    if (dayInfo) {
      recurrenceRule = `FREQ=WEEKLY;BYDAY=${dayInfo.rrule}`;
      recurrenceLabel = `Tiap ${dayInfo.label}`;
      if (!dueDate) {
        dueDate = formatDateLocal(getNextWeekday(referenceDate, dayInfo.index));
      }
      stripMatch(recDayMatch);
    }
  } else {
    const recDateMatch = text.match(/(?:^|\s)(?:se)?tiap\s+tanggal\s+(\d{1,2})(?=\s|$)/i);
    if (recDateMatch?.[1]) {
      const dayNum = Number(recDateMatch[1]);
      if (dayNum >= 1 && dayNum <= 31) {
        recurrenceRule = `FREQ=MONTHLY;BYMONTHDAY=${dayNum}`;
        recurrenceLabel = `Tiap tgl ${dayNum}`;
        stripMatch(recDateMatch);
      }
    } else {
      const recPeriodMatch = text.match(/(?:^|\s)(?:se)?tiap\s+(hari|minggu|bulan)(?=\s|$)/i);
      if (recPeriodMatch?.[1]) {
        const period = recPeriodMatch[1].toLowerCase();
        if (period === 'hari') {
          recurrenceRule = 'FREQ=DAILY';
          recurrenceLabel = 'Setiap hari';
        } else if (period === 'minggu') {
          recurrenceRule = 'FREQ=WEEKLY';
          recurrenceLabel = 'Setiap minggu';
        } else {
          recurrenceRule = 'FREQ=MONTHLY';
          recurrenceLabel = 'Setiap bulan';
        }
        stripMatch(recPeriodMatch);
      }
    }
  }

  // 5. Time (jam 3 sore, jam 15.30, pukul 8 pagi, 15:30)
  const jamMatch = text.match(
    /(?:^|\s)(?:jam|pukul)\s+(\d{1,2})(?:[:.](\d{2}))?(?:\s+(pagi|siang|sore|malam))?(?=\s|$)/i,
  );
  if (jamMatch?.[1]) {
    let hour = Number(jamMatch[1]);
    const minute = Number(jamMatch[2] ?? '0');
    const meridiem = jamMatch[3]?.toLowerCase();

    if (meridiem === 'sore' || meridiem === 'malam') {
      if (hour < 12) {
        hour += 12;
      } else if (meridiem === 'malam' && hour === 12) {
        hour = 0;
      }
    } else if (meridiem === 'siang' && hour < 11) {
      hour += 12;
    }

    if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
      dueTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
      stripMatch(jamMatch);
    }
  } else {
    const colonTimeMatch = text.match(/(?:^|\s)(\d{1,2}):(\d{2})(?=\s|$)/);
    if (colonTimeMatch?.[1] && colonTimeMatch[2]) {
      const hour = Number(colonTimeMatch[1]);
      const minute = Number(colonTimeMatch[2]);
      if (hour >= 0 && hour <= 23 && minute >= 0 && minute <= 59) {
        dueTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
        stripMatch(colonTimeMatch);
      }
    }
  }

  // 6. Relative Dates
  const relMatch = text.match(
    /(?:^|\s)(hari ini|today|besok|tomorrow|lusa|minggu depan|pekan depan)(?=\s|$)/i,
  );
  if (relMatch?.[1]) {
    const token = relMatch[1].toLowerCase();
    if (token === 'hari ini' || token === 'today') {
      dueDate = formatDateLocal(referenceDate);
    } else if (token === 'besok' || token === 'tomorrow') {
      dueDate = formatDateLocal(addDaysLocal(referenceDate, 1));
    } else if (token === 'lusa') {
      dueDate = formatDateLocal(addDaysLocal(referenceDate, 2));
    } else if (token === 'minggu depan' || token === 'pekan depan') {
      dueDate = formatDateLocal(addDaysLocal(referenceDate, 7));
    }
    stripMatch(relMatch);
  }

  // 7. Weekday (senin, jumat depan)
  if (!dueDate) {
    const weekdayMatch = text.match(
      /(?:^|\s)(senin|selasa|rabu|kamis|jumat|sabtu|minggu)(?:\s+(depan))?(?=\s|$)/i,
    );
    if (weekdayMatch?.[1]) {
      const dayInfo = WEEKDAYS[weekdayMatch[1].toLowerCase()];
      if (dayInfo) {
        dueDate = formatDateLocal(
          getNextWeekday(referenceDate, dayInfo.index, Boolean(weekdayMatch[2])),
        );
        stripMatch(weekdayMatch);
      }
    }
  }

  // 8. Explicit Date ("20 des", "20 desember 2026", "20/12")
  if (!dueDate) {
    const monthNameMatch = text.match(
      /(?:^|\s)(\d{1,2})\s+(jan(?:uari)?|feb(?:ruari)?|mar(?:et)?|apr(?:il)?|mei|jun(?:i)?|jul(?:i)?|agu(?:stus)?|sep(?:tember)?|okt(?:ober)?|nov(?:ember)?|des(?:ember)?)(?:\s+(\d{4}))?(?=\s|$)/i,
    );
    if (monthNameMatch?.[1] && monthNameMatch[2]) {
      const day = Number(monthNameMatch[1]);
      const monthIdx = MONTHS[monthNameMatch[2].toLowerCase()];
      const year = monthNameMatch[3] ? Number(monthNameMatch[3]) : referenceDate.getFullYear();
      if (monthIdx !== undefined && day >= 1 && day <= 31) {
        const candidate = new Date(year, monthIdx, day);
        dueDate = formatDateLocal(candidate);
        stripMatch(monthNameMatch);
      }
    } else {
      const slashMatch = text.match(/(?:^|\s)(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?(?=\s|$)/);
      if (slashMatch?.[1] && slashMatch[2]) {
        const day = Number(slashMatch[1]);
        const month = Number(slashMatch[2]);
        let year = slashMatch[3] ? Number(slashMatch[3]) : referenceDate.getFullYear();
        if (year < 100) {
          year += 2000;
        }
        if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
          dueDate = formatDateLocal(new Date(year, month - 1, day));
          stripMatch(slashMatch);
        }
      }
    }
  }

  // If time was specified without a date, default to today
  if (dueTime && !dueDate) {
    dueDate = formatDateLocal(referenceDate);
  }

  const cleanTitle = text.replace(/\s+/g, ' ').trim();

  return parsedQuickCaptureSchema.parse({
    title: cleanTitle || rawInput.trim(),
    dueDate,
    dueTime,
    priority,
    projectName,
    labels,
    recurrenceRule,
    recurrenceLabel,
  });
}
