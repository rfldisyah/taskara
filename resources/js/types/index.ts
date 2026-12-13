import type { ProjectTheme, ThemeMode } from '@/lib/tokens';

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

export type PageProps<
  T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
  auth: {
    user: User;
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
