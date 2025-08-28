'use client';
import SearchBar from '@/components/search/search';
import StaticFlowers from '@/components/ScrollBottomAnimation';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import dynamic from 'next/dynamic';

export default function Home() {
  const { t, language, setLanguage } = useLanguage();

  // Accordion state for each section
  const [openFuture, setOpenFuture] = useState(false);

  // Hydration safety
  const [mounted, setMounted] = useState(false);

  // Typewriter effect state
  const baseText = t('hero.greeting');
  const fullName = t('hero.name.full');
  const shortName = t('hero.name.short');

  const [displayText, setDisplayText] = useState(baseText); // Initialize with base text to prevent hydration mismatch
  const [phase, setPhase] = useState<'typingFull' | 'backspacingFull' | 'typingShort' | 'backspacingShort'>('typingFull');
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return; // Only run animation after component mounts

    let timeout: NodeJS.Timeout | undefined;
    if (phase === 'typingFull') {
      if (charIndex <= fullName.length) {
        setDisplayText(baseText + fullName.slice(0, charIndex));
        timeout = setTimeout(() => setCharIndex(charIndex + 1), 120);
      } else {
        timeout = setTimeout(() => setPhase('backspacingFull'), 1000);
      }
    } else if (phase === 'backspacingFull') {
      if (charIndex > 0) {
        setDisplayText(baseText + fullName.slice(0, charIndex - 1));
        timeout = setTimeout(() => setCharIndex(charIndex - 1), 80);
      } else {
        setPhase('typingShort');
        setCharIndex(0);
      }
    } else if (phase === 'typingShort') {
      if (charIndex <= shortName.length) {
        setDisplayText(baseText + shortName.slice(0, charIndex));
        timeout = setTimeout(() => setCharIndex(charIndex + 1), 120);
      } else {
        timeout = setTimeout(() => setPhase('backspacingShort'), 1000);
      }
    } else if (phase === 'backspacingShort') {
      if (charIndex > 0) {
        setDisplayText(baseText + shortName.slice(0, charIndex - 1));
        timeout = setTimeout(() => setCharIndex(charIndex - 1), 80);
      } else {
        setPhase('typingFull');
        setCharIndex(0);
      }
    }
    return () => clearTimeout(timeout);
  }, [mounted, phase, charIndex, baseText, fullName, shortName]);

  if (!mounted) {
    return (
      <main className="flex min-h-screen flex-col items-center p-4 md:p-12 overflow-x-hidden md:ml-10 -mt-4 relative z-10">
        <div className="max-w-3xl w-full space-y-3 md:space-y-3 mb-6 md:mb-8 pt-24 md:pt-32 mx-auto md:mx-0 md:ml-16">
          <h1 className="text-3xl sm:text-3xl md:text-5xl font-bold text-white mb-4 font-minecraft min-h-[3.5rem]">
            {baseText}
          </h1>
        </div>
      </main>
    );
  }

  return (
    <>
      <main className="flex min-h-screen flex-col items-center p-4 md:p-12 overflow-x-hidden md:ml-10 -mt-4 relative z-10">
        {/* Hero Section */}
        <div className="max-w-3xl w-full space-y-3 md:space-y-3 mb-6 md:mb-8 pt-24 md:pt-32 mx-auto md:mx-0 md:ml-16">
          <h1 className="text-3xl sm:text-3xl md:text-5xl font-bold text-white mb-4 font-minecraft min-h-[3.5rem]">
            {displayText}
            {mounted && <span className="animate-pulse">|</span>}
          </h1>
          <div className="text-xs text-stone-400 space-y-1">
            <p className="text-sm text-stone-400">
              {(() => {
                const text = t('hero.location');
                // Split by toronto first
                const torontoParts = text.split('austin');
                const result: (string | React.ReactElement)[] = [];

                torontoParts.forEach((part, index) => {
                  // Handle new york city in each part
                  const nycParts = part.split('boston');
                  nycParts.forEach((nycPart, nycIndex) => {
                    result.push(nycPart);
                    if (nycIndex < nycParts.length - 1) {
                      result.push(
                        <span key={`boston-${index}-${nycIndex}`} className="underline">boston</span>
                      );
                    }
                  });

                  if (index < torontoParts.length - 1) {
                    result.push(
                      <span key={`austin-${index}`} className="underline">austin</span>
                    );
                  }
                });

                return result;
              })()}
            </p>
            <p className="text-sm text-stone-400">
              {(() => {
                const text = t('hero.building');
                const dayMatch = text.match(/(\d+)\s*(?:days|天)/i);
                if (text && dayMatch) {
                  const days = parseInt(dayMatch[1]);
                  const years = (days / 365.25).toFixed(1);
                  const beforeDays = text.substring(0, text.indexOf(dayMatch[0]));
                  const afterDays = text.substring(text.indexOf(dayMatch[0]) + dayMatch[0].length);

                  return (
                    <>
                      {beforeDays}
                      <span className="relative group">
                        <span className="cursor-pointer underline underline-offset-2">
                          {dayMatch[0]}
                        </span>
                        <span className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-2 py-1 text-xs rounded bg-stone-800 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap">
                          {years} years
                        </span>
                      </span>
                      {afterDays}
                    </>
                  );
                }
                return text;
              })()}
            </p>
          </div>

          <div>
            <p className="mb-4 text-stone-300">{t('hero.currently')}</p>
            <ul className="text-sm text-stone-400 space-y-1">
              <li>
                {'>'} {t('hero.current1').split('statistics and data science')[0]}
                <a href="https://stat.utexas.edu/" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-100 transition-colors inline-block transform transition-transform duration-200 hover:scale-110">
                  statistics and data science
                </a>
                {t('hero.current1').split('university of texas at austin')[0].split('statistics and data science')[1]}
                <a href="https://www.utexas.edu/" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-100 transition-colors inline-block transform transition-transform duration-200 hover:scale-110 group">university of texas at austin</a>
              </li>
              {/* Removed TextQL line per request */}


            </ul>
          </div>



          <div className="h-auto min-h-[80px] md:min-h-[60px]">
            <div className="mt-4 space-y-3">
              <div>
                <p className="mb-2 text-stone-300">{t('previously.title')}</p>
                <ul className="text-sm text-stone-400 space-y-1">
                  <li>
                    {'>'} {t('previously.item1').split('lyondellbasell')[0]}
                    <a href="https://www.lyondellbasell.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-100 transition-colors inline-block transform transition-transform duration-200 hover:scale-110 group">lyondellbasell</a>
                    {t('previously.item1').split('lyondellbasell')[1]}
                  </li>
                  <li>
                    {'>'} {t('previously.item2').split('doordash')[0]}
                    <a href="https://www.doordash.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-stone-100 transition-colors inline-block transform transition-transform duration-200 hover:scale-110 group">doordash</a>
                    {t('previously.item2').split('doordash')[1]}
                  </li>


                </ul>
              </div>

              <div>
                <p className="mb-2 text-stone-300">{t('projects.title')}</p>
                <ul className="text-sm text-stone-400 space-y-1">
                  <li>{'>'} {t('projects.propBets')}</li>
                  <li>{'>'} {t('projects.audioDiary')}</li>
                  <li>{'>'} {t('projects.cardCV')}</li>
                  <li>{'>'} {t('projects.blackjack')}</li>
                </ul>
              </div>

            </div>
          </div>


          <SearchBar />

          <section className="mt-2 -mb-4 font-minecraft">
            <p className="max-w-2xl text-sm text-stone-400 font-minecraft">
              {t('contact.text').split('email')[0]}
              <a href="mailto:harsha3190@gmail.com" className="text-stone-400 underline hover:text-stone-100 font-minecraft inline-block transform transition-transform duration-200 hover:scale-110 group">email</a>
              {t('contact.text').split('linkedin')[0].split('email')[1]}
              <a href="https://www.linkedin.com/in/sk2003/" target="_blank" rel="noopener noreferrer" className="text-stone-400 underline hover:text-stone-100 font-minecraft inline-block transform transition-transform duration-200 hover:scale-110 group">linkedin</a>
              {t('contact.text').split('linkedin')[1]}
            </p>
          </section>

          {/* Links to blogs and art */}
          <section className="mt-1 mb-8 font-minecraft">
            <p className="max-w-2xl text-sm text-stone-400 font-minecraft mb-2">
              {t('links.blogPrompt')} {' '}
              <a
                href="https://your-blog.example.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 underline hover:text-stone-100 font-minecraft inline-block transform transition-transform duration-200 hover:scale-110 group"
              >
                <img src="/substack.png" alt="Substack" className="inline w-4 h-4 mr-1 group-hover:scale-110 transition-transform duration-200" />
                {t('links.blogLink')}
              </a>
            </p>
            <p className="max-w-2xl text-sm text-stone-400 font-minecraft">
              {t('links.artPrompt')} {' '}
              <a
                href="https://your-art-portfolio.example.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-400 underline hover:text-stone-100 font-minecraft inline-block transform transition-transform duration-200 hover:scale-110 group"
              >
                <img src="/artlogo.png" alt="Art" className="inline w-4 h-4 mr-1 group-hover:scale-110 transition-transform duration-200" />
                {t('links.artLink')}
              </a>
            </p>
          </section>

          {/* About Me */}
          <section className="mt-10 font-minecraft">
            <h2 className="text-xl text-white mb-2">About Me</h2>
            <p className="max-w-2xl text-sm text-stone-300">
              I’m Sriharsha Kondapalli (Harsha) — a data scientist, legal consultant, and builder who thrives at the intersection of law, finance, and AI technology. My work spans high-stakes litigation, advanced analytics, and innovative software projects that push boundaries in productivity, automation, and decision-making.
            </p>
          </section>

          {/* Professional Work */}
          <section className="mt-6 font-minecraft">
            <h2 className="text-xl text-white mb-2">Professional Work</h2>
            <h3 className="text-base text-stone-200 mb-1">Expert Witness & Legal Consulting</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-stone-300 max-w-2xl">
              <li>Supporting expert reports and rebuttals including a Web Impression Model to calculate damages from media reach.</li>
              <li>Conducting solvency analysis for a large firm post bankruptcy with cross-functional teams, delivering under tight deadlines.</li>
              <li>Developing workflows for Daubert challenges to ensure expert opinions meet admissibility standards.</li>
            </ul>
          </section>

          {/* AI & Legal Tech Projects */}
          <section className="mt-6 font-minecraft">
            <h3 className="text-base text-stone-200 mb-1">AI & Legal Tech Projects</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-stone-300 max-w-2xl">
              <li><span className="font-semibold">Daubert Checker</span> – AI tool that detects vulnerabilities in expert reports, depositions, and motions; highlights issues inline, scores severity, and suggests fixes.</li>
              <li><span className="font-semibold">Methodology Finder</span> – Assistant that maps case facts to precedent methodologies, reports, and academic references with citation-backed outputs.</li>
              <li><span className="font-semibold">Expert Witness Copilot</span> – Vision for an integrated litigation assistant combining client search, methodology recommendation, and Daubert compliance.</li>
            </ul>
          </section>

          {/* Finance & Trading Projects */}
          <section className="mt-6 font-minecraft">
            <h3 className="text-base text-stone-200 mb-1">Finance & Trading Projects</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-stone-300 max-w-2xl">
              <li><span className="font-semibold">Blackjack Simulator</span> – Python simulator with perfect basic strategy, deviations, multi-hand play, Hi-Lo count, EV/variance/ruin metrics.</li>
              <li><span className="font-semibold">IMC Trading Competition</span> – Backtested R strategies for SQUID_INK using z-score, cumulative deviation, Kalman filters, and Simple Mean Reversion.</li>
              <li><span className="font-semibold">Trend-Following Algorithms</span> – Moving average crossover strategies for simulated environments.</li>
              <li><span className="font-semibold">Prop Betting Platform</span> – Social betting site for custom prop bets, line aggregation, and settlement workflows.</li>
            </ul>
          </section>

          {/* Productivity & Workflow Tools */}
          <section className="mt-6 font-minecraft">
            <h3 className="text-base text-stone-200 mb-1">Productivity & Workflow Tools</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-stone-300 max-w-2xl">
              <li>Excel AI Copilot – Traces formulas, explains calculations, and embeds AI insights for analysts.</li>
              <li>Daily Computer Activity Tracker – Logs activity to generate AI-powered daily summaries.</li>
              <li>24/7 Audio Diary Recorder – ESP32 + web endpoints prototype for encrypted capture and AI summaries.</li>
              <li>AI Chatbot with Memory – Conversational styles with long-term recall across users.</li>
            </ul>
          </section>

          {/* Other Technical Projects */}
          <section className="mt-6 font-minecraft">
            <h3 className="text-base text-stone-2 00 mb-1">Other Technical Projects</h3>
            <ul className="list-disc pl-5 space-y-1 text-sm text-stone-300 max-w-2xl">
              <li>Card Counting Detection with Computer Vision – Tracks bets and counts to flag potential counters; extensions into profiling and marketing optimization.</li>
              <li>Website Development – Responsive web design with multi-screen support.</li>
              <li>APIs & Data Analysis – Twitter API v2 pipelines for retweeter impressions and ticker window analysis; Compustat-based financial analysis.</li>
            </ul>
          </section>

          {/* Education */}
          <section className="mt-6 font-minecraft">
            <h2 className="text-xl text-white mb-2">Education</h2>
            <p className="text-sm text-stone-300">University of Texas at Austin</p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-stone-300 max-w-2xl">
              <li>Major: Statistics & Data Science</li>
              <li>Minor: Business</li>
              <li>Certificate: Computer Science</li>
            </ul>
          </section>

          {/* Navigation arrows */}
          <div className="flex items-center gap-2 justify-start mt-24 mb-6 max-w-2xl">
            {/* Left Arrow */}
            <a href="https://about.ceruleanechoes.com/" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-60 transition-all duration-200 group/arrow hover:scale-125 hover:opacity-100 cursor-pointer"><path d="M12 15L6 9L12 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="https://www.sydeb.me/" target="_blank" rel="noopener noreferrer" className="group">
              <img src="/white.svg" alt="White SVG Pattern" className="w-6 h-6 opacity-60 group-hover:scale-125 group-hover:opacity-100 transition-all duration-200" />
            </a>
            {/* Right Arrow */}
            <a href="https://www.brandonling.me/" target="_blank" rel="noopener noreferrer">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-60 transition-all duration-200 group/arrow hover:scale-125 hover:opacity-100 cursor-pointer"><path d="M6 3L12 9L6 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>

          {/* Static Flowers - at the very bottom */}
          <StaticFlowers />
        </div>
        {/* Animated Drawing Sections */}
        <div className="mt-8 mb-12 space-y-8">
        </div>

      </main>
    </>
  );
}
