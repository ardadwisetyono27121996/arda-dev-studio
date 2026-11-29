import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import DivisionsSection from './components/DivisionsSection';
import LocalBusinessMatrix from './components/LocalBusinessMatrix';
import ContactBrief from './components/ContactBrief';
import {
  STUDIO_INFO,
  type LocalBusinessTarget,
  type ServiceDivision,
} from './data/studioData';

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com/username_kamu',
    icon: (
      <svg
        viewBox='0 0 24 24'
        className='h-4 w-4 fill-current'
        aria-hidden='true'
      >
        <path d='M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.3H7.7v3.2h2.7V22h3.1z' />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/username_kamu',
    icon: (
      <svg
        viewBox='0 0 24 24'
        className='h-4 w-4 fill-current'
        aria-hidden='true'
      >
        <path d='M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25zM12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z' />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://tiktok.com/@username_kamu',
    icon: (
      <svg
        viewBox='0 0 24 24'
        className='h-4 w-4 fill-current'
        aria-hidden='true'
      >
        <path d='M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.27 8.27 0 0 0 4.76 1.5V6.79a4.83 4.83 0 0 1-1-.1z' />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/username_kamu',
    icon: (
      <svg
        viewBox='0 0 24 24'
        className='h-4 w-4 fill-current'
        aria-hidden='true'
      >
        <path d='M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.02c0-2.78-1.48-4.08-3.46-4.08-1.59 0-2.3.88-2.7 1.5V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.9.27-.66.88-1.35 1.9-1.35 1.34 0 1.88 1.02 1.88 2.52V19.5h3.38v-6.48h-.12z' />
      </svg>
    ),
  },
];

export default function App() {
  const [selectedDivision, setSelectedDivision] =
    useState<ServiceDivision | null>(null);
  const [selectedTarget, setSelectedTarget] =
    useState<LocalBusinessTarget | null>(null);

  const handleSelectDivision = (division: ServiceDivision) => {
    setSelectedDivision(division);
    setSelectedTarget(null);
  };

  const handleSelectTarget = (target: LocalBusinessTarget) => {
    setSelectedTarget(target);
    setSelectedDivision(null);
  };

  return (
    <div className='min-h-screen bg-[#F7F6F2] text-neutral-950'>
      <Navbar />

      <main>
        <Hero />

        <AboutMe />

        <DivisionsSection
          selectedDivisionId={selectedDivision?.id}
          onSelectDivision={handleSelectDivision}
        />

        <LocalBusinessMatrix
          selectedTargetId={selectedTarget?.id}
          onSelectTarget={handleSelectTarget}
        />

        <ContactBrief
          selectedDivision={selectedDivision}
          selectedTarget={selectedTarget}
        />
      </main>

      <footer className='border-t border-neutral-900/15 bg-white/70 py-8'>
        <div className='mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-neutral-600 sm:flex-row sm:items-center sm:px-6'>
          <div>
            <span className='font-bold text-neutral-950'>
              {STUDIO_INFO.brandName}
            </span>{' '}
            — {STUDIO_INFO.studioName}
          </div>

          <div className='flex items-center gap-2'>
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target='_blank'
                rel='noreferrer'
                aria-label={item.name}
                title={item.name}
                className='inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-900/15 bg-white text-neutral-700 transition hover:border-neutral-950 hover:bg-neutral-950 hover:text-white'
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
