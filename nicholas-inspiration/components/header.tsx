'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useLanguage();

  // Close mobile menu when changing routes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-2 md:top-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] md:w-full md:max-w-3xl">
      <div className="bg-gray-400/12 backdrop-blur-md border border-white/20 rounded-full px-3 md:px-8 py-2 md:py-3 flex items-center gap-2 md:gap-6 max-w-full">
        {/* Logo */}
        <div className="relative group flex-shrink-0">
          <Link
            href="/"
            className={`flex items-center transition-all duration-200 p-1 rounded-full ${pathname === '/'
              ? 'opacity-100'
              : 'hover:opacity-80 hover:bg-stone-800 hover:scale-110'
              }`}
            aria-label={t('nav.home')}
          >
            <img
              src="/ghcat.png"
              alt="Harsha"
              className="h-7 md:h-9 w-auto rounded-sm transition-transform duration-200 group-hover:scale-125"
            />
          </Link>
          <span className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2 py-1 text-xs rounded bg-stone-800 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
            {t('nav.home')}
          </span>
        </div>

        {/* Navigation - Show all links */}
        <nav className="flex items-center flex-1 justify-center">
          <div className="flex gap-2 md:gap-6 lg:gap-8 xl:gap-10 items-center">
            <a href="mailto:harsha3190@gmail.com" className="font-minecraft uppercase tracking-widest text-[9px] md:text-xs text-stone-400 hover:text-white transition-colors hover:scale-110 transition-transform duration-200">{t('nav.contact')}</a>
            <a href="https://www.linkedin.com/in/sk2003/" target="_blank" rel="noopener noreferrer" className="font-minecraft uppercase tracking-widest text-[9px] md:text-xs text-stone-400 hover:text-white transition-colors hover:scale-110 transition-transform duration-200">{t('nav.linkedin')}</a>
            <a href="https://github.com/Harsha0912" target="_blank" rel="noopener noreferrer" className="font-minecraft uppercase tracking-widest text-[9px] md:text-xs text-stone-400 hover:text-white transition-colors hover:scale-110 transition-transform duration-200">{t('nav.github')}</a>
            <a href="/resume.md" target="_blank" rel="noopener noreferrer" className="font-minecraft uppercase tracking-widest text-[9px] md:text-xs text-stone-300 hover:text-white transition-colors hover:scale-110 transition-transform duration-200">Resume</a>
            <a href="https://x.com/nicholaschen__" target="_blank" rel="noopener noreferrer" className="font-minecraft uppercase tracking-widest text-[9px] md:text-xs text-stone-400 hover:text-white transition-colors hover:scale-110 transition-transform duration-200">Twitter/X</a>
          </div>
        </nav>

        {/* Language toggle removed */}
      </div>
    </header>
  );
}
