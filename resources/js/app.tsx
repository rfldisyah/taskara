import '../css/app.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/plus-jakarta-sans/300.css';
import '@fontsource/outfit/500.css';
import '@fontsource/outfit/600.css';
import '@fontsource/outfit/700.css';
import '@fontsource/outfit/800.css';
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/700.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

const appName = 'Taskara';

createInertiaApp({
  title: (title) => (title ? `${title} - ${appName}` : appName),
  resolve: (name) =>
    resolvePageComponent(
      `./Pages/${name}.tsx`,
      import.meta.glob('./Pages/**/*.tsx'),
    ),
  setup({ el, App, props }) {
    const root = createRoot(el);

    const user = (props.initialPage.props as { auth?: { user?: { accent_color?: string; theme?: string } } })?.auth?.user;
    if (user?.accent_color) {
      document.documentElement.setAttribute('data-accent', user.accent_color);
    }
    if (user?.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else if (user?.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    root.render(<App {...props} />);
  },
  progress: {
    color: '#6366F1',
  },
});
