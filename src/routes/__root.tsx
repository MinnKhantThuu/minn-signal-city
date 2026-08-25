import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router';
import type { ReactNode } from 'react';
import appCss from '../styles.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      { title: 'Minn Khant Thu — Signal City' },
      {
        name: 'description',
        content:
          'Explore the immersive portfolio of Minn Khant Thu, Senior Flutter Developer and mobile systems engineer.',
      },
      { name: 'theme-color', content: '#060913' },
      { property: 'og:title', content: 'Minn Khant Thu — Signal City' },
      { property: 'og:type', content: 'website' },
      {
        property: 'og:url',
        content: 'https://minn-khant-thu-signal-city.esazogice18.chatgpt.site',
      },
      {
        property: 'og:description',
        content: 'Mobile craft, web systems, and production delivery in one explorable city.',
      },
      {
        property: 'og:image',
        content: 'https://minn-khant-thu-signal-city.esazogice18.chatgpt.site/og.png',
      },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Minn Khant Thu — Signal City social preview' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Minn Khant Thu — Signal City' },
      {
        name: 'twitter:description',
        content: 'Mobile craft, web systems, and production delivery in one explorable city.',
      },
      {
        name: 'twitter:image',
        content: 'https://minn-khant-thu-signal-city.esazogice18.chatgpt.site/og.png',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'canonical', href: 'https://minn-khant-thu-signal-city.esazogice18.chatgpt.site' },
    ],
  }),
  notFoundComponent: NotFoundPage,
  shellComponent: RootDocument,
});

function NotFoundPage() {
  return (
    <main className="not-found-shell">
      <p>Signal not found · 404</p>
      <h1>This district is outside the city map.</h1>
      <Link to="/">Return to Signal City</Link>
    </main>
  );
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}
