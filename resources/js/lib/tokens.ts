export const PRIORITIES = ['low', 'medium', 'high', 'urgent'] as const;
export type Priority = (typeof PRIORITIES)[number];

export const TASK_STATUSES = ['todo', 'in_progress', 'review', 'done'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const PROJECT_THEMES = ['periwinkle', 'butter', 'sage', 'peach', 'sky'] as const;
export type ProjectTheme = (typeof PROJECT_THEMES)[number];

export const THEME_MODES = ['light', 'dark', 'system'] as const;
export type ThemeMode = (typeof THEME_MODES)[number];

/** Kelas Tailwind untuk tiap prioritas (warna + ikon, bukan warna saja). */
export const priorityStyle: Record<Priority, { label: string; bg: string; icon: string }> = {
  low: { label: 'Rendah', bg: 'bg-sky', icon: 'chevron-down' },
  medium: { label: 'Sedang', bg: 'bg-butter', icon: 'minus' },
  high: { label: 'Tinggi', bg: 'bg-peach', icon: 'chevron-up' },
  urgent: { label: 'Urgent', bg: 'bg-coral', icon: 'alert-triangle' },
};

export const statusStyle: Record<TaskStatus, { label: string; bg: string }> = {
  todo: { label: 'To Do', bg: 'bg-canvas-sunken' },
  in_progress: { label: 'In Progress', bg: 'bg-brand' },
  review: { label: 'Review', bg: 'bg-blush' },
  done: { label: 'Done', bg: 'bg-sage' },
};

export const themeStyle: Record<ProjectTheme, { header: string; ring: string; dot: string }> = {
  periwinkle: { header: 'bg-brand-soft', ring: 'stroke-brand-strong', dot: 'bg-brand' },
  butter: { header: 'bg-butter', ring: 'stroke-butter-edge', dot: 'bg-butter' },
  sage: { header: 'bg-sage', ring: 'stroke-sage-edge', dot: 'bg-sage' },
  peach: { header: 'bg-peach', ring: 'stroke-peach-edge', dot: 'bg-peach' },
  sky: { header: 'bg-sky', ring: 'stroke-sky-edge', dot: 'bg-sky' },
};
