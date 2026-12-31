import type { Metadata } from 'next';

import { RootDocument } from '../components/RootDocument';

export const metadata: Metadata = {
  title: 'Page not found – Bokor Ármin',
  robots: { index: false },
};

const GlobalNotFound = () => (
  <RootDocument lang="en">
    <main className="not-found">
      <div className="not-found-stack" aria-hidden>
        <span>4</span>
        <span>0</span>
        <span>4</span>
      </div>
      <h1>This block is missing from the stack.</h1>
      <p>The page you’re looking for doesn’t exist, but the CV does.</p>
      {/* A full load: the 404 page lives outside both root layouts */}
      <a className="btn btn-yellow" href="/">
        Go to the homepage
      </a>
    </main>
  </RootDocument>
);

export default GlobalNotFound;
