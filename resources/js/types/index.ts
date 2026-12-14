import type { Priority, ProjectTheme, ThemeMode } from '@/lib/tokens';

export interface ProjectSummary {
  id: string;
  name: string;
  icon: string | null;
  color_theme: ProjectTheme;
}

export interface ProjectDetail extends ProjectSummary {
  description: string | null;
  archived_at: string | null;
}

export interface ProjectListItem extends ProjectDetail {
  tasks_count: number;
  completed_tasks_count: number;
}

export interface ColumnData {
  id: string;
  name: string;
  position: string;
  is_done_column: boolean;
}

export interface LabelSummary {
  id: string;
  name: string;
  color: ProjectTheme;
}

export interface SubtaskData {
  id: string;
  title: string;
  is_done: boolean;
  position: string;
}

export interface TaskItemData {
  id: string;
  title: string;
  description: string | null;
  priority: Priority;
  position: string;
  due_date: string | null;
  due_time: string | null;
  due_has_time: boolean;
  completed_at: string | null;
  project_id: string | null;
  column_id: string | null;
  project: ProjectSummary | null;
  labels?: LabelSummary[];
  subtasks?: SubtaskData[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  avatar_url: string | null;
  timezone: string;
  locale: string;
  week_starts_on: number;
  accent_color: ProjectTheme;
  theme: ThemeMode;
  kara_enabled: boolean;
  onboarding_done: boolean;
  is_demo: boolean;
}

export interface TaskStats {
  all: number;
  pending: number;
  completed: number;
  trash: number;
}

export type PageProps<
  T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
  auth: {
    user: User;
    projects?: ProjectSummary[];
    taskStats?: TaskStats | null;
  };
};

declare global {
  function route(
    name?: string,
    params?: Record<string, unknown> | string | number,
    absolute?: boolean,
  ): string;
  function route(): {
    current: (name?: string, params?: Record<string, unknown>) => boolean;
  };
}
