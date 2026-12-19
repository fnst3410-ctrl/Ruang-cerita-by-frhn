import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bookmark,
  BookOpen,
  Check,
  Clock,
  Copy,
  LogOut,
  MessageCircle,
  Moon,
  Sun,
} from 'lucide-react';
import {
  CHAPTERS,
  NADIA_EPILOGUE,
  STORIES_CATALOG,
  STORY_META,
  type ChapterData,
  type StoryCatalogItem,
} from './data/storyData';
import {
  STORY_TWO_BIO,
  STORY_TWO_CAST,
  STORY_TWO_CHAPTERS,
  STORY_TWO_META,
  STORY_TWO_NEXT_CHAPTER,
} from './data/storyTwoData';
import {
  STORY_THREE_CAST,
  STORY_THREE_CHAPTERS,
  STORY_THREE_META,
} from './data/storyThreeData';
import { EditorialImage } from './components/EditorialImage';
import {
  DialogueSubtextArtifact,
  SharedPlansLedger,
  WeddingEnvelopeArtifact,
} from './components/StoryArtifacts';
import {
  ElzanEvidenceFolderArtifact,
  ElzanMidnightChatArtifact,
  VickyDoubleFaceArtifact,
} from './components/StoryTwoArtifacts';
import {
  AraaPhoneStarArtifact,
  DagoAlertArtifact,
  ElzanChoiceClimax,
  InstagramDmArtifact,
  SchoolGossipChatArtifact,
  ThreeYearsMemoriesArtifact,
} from './components/StoryThreeArtifacts';
import { SavedQuotesDrawer, type SavedQuote } from './components/SavedQuotesDrawer';

type FontScale = 'sm' | 'md' | 'lg';
type ReadingMode = 'continuous' | 'chapter';

const STORAGE_QUOTES_KEY = 'pertanyaan-ujung-sore:quotes';
const STORAGE_THEME_KEY = 'pertanyaan-ujung-sore:theme';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(STORAGE_THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [selectedStory, setSelectedStory] = useState<StoryCatalogItem['id'] | null>(null);
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [readingMode, setReadingMode] = useState<ReadingMode>('continuous');
  const [activeChapterIdx, setActiveChapterIdx] = useState<number>(0);
  const [showEndingReveal, setShowEndingReveal] = useState<boolean>(false);
  const [quotesDrawerOpen, setQuotesDrawerOpen] = useState<boolean>(false);
  const [readProgress, setReadProgress] = useState<number>(0);
  const [copiedWa, setCopiedWa] = useState<boolean>(false);
  const [savedQuotes, setSavedQuotes] = useState<SavedQuote[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_QUOTES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const isInCatalog = selectedStory === null;
  const isStoryOne = selectedStory === 'story-1';
  const isStoryTwo = selectedStory === 'story-2';
  const isStoryThree = selectedStory === 'story-3';
  const isComingSoon = selectedStory === 'story-4';

  const activeMeta = isStoryOne
    ? STORY_META
    : isStoryTwo
      ? STORY_TWO_META
      : STORY_THREE_META;
  const activeChapters = isStoryOne
    ? CHAPTERS
    : isStoryTwo
      ? STORY_TWO_CHAPTERS
      : STORY_THREE_CHAPTERS;
  const activeEnding = isStoryOne ? NADIA_EPILOGUE : STORY_TWO_NEXT_CHAPTER;

  useEffect(() => {
    if (isInCatalog) {
      document.title = 'Ruang Cerita By FRHN — Pilihan Cerita';
    } else if (isComingSoon) {
      document.title = 'Cerita Baru (Segera Hadir) — Ruang Cerita By FRHN';
    } else {
      document.title = `${activeMeta.title} — Ruang Cerita By FRHN`;
    }
  }, [activeMeta.title, isComingSoon, isInCatalog]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_QUOTES_KEY, JSON.stringify(savedQuotes));
    } catch {
      // Ignore storage errors
    }
  }, [savedQuotes]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [readingMode, activeChapterIdx, showEndingReveal, selectedStory]);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnterStory = (storyId: StoryCatalogItem['id']) => {
    setSelectedStory(storyId);
    setActiveChapterIdx(0);
    setShowEndingReveal(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitStory = () => {
    setSelectedStory(null);
    setActiveChapterIdx(0);
    setShowEndingReveal(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (idx: number) => {
    setActiveChapterIdx(idx);
    if (readingMode === 'continuous') {
      scrollToElement(activeChapters[idx].id);
    } else {
      scrollToElement('ruang-baca');
    }
  };

  const handleStartReadingChapter = () => {
    if (readingMode === 'chapter') {
      setActiveChapterIdx(0);
      scrollToElement('ruang-baca');
    } else {
      scrollToElement(activeChapters[0].id);
    }
  };

  const handleOpenStorySection = (sectionId: string, goLastChapter = false) => {
    if (goLastChapter && readingMode === 'chapter') {
      setActiveChapterIdx(activeChapters.length - 1);
    }
    window.setTimeout(() => scrollToElement(sectionId), 30);
  };

  const toggleSaveQuote = (chapter: ChapterData, paragraphId: string, text: string) => {
    setSavedQuotes((prev) => {
      const exists = prev.some((q) => q.id === paragraphId);
      if (exists) {
        return prev.filter((q) => q.id !== paragraphId);
      }
      return [
        ...prev,
        {
          id: paragraphId,
          storyTitle: activeMeta.title,
          chapterTitle: chapter.title,
          chapterRoman: chapter.roman,
          text,
        },
      ];
    });
  };

  const isQuoteSaved = (paragraphId: string) =>
    savedQuotes.some((q) => q.id === paragraphId);

  const proseSizeClass =
    fontScale === 'sm'
      ? 'text-[16px] leading-[1.8]'
      : fontScale === 'lg'
        ? 'text-[20px] leading-[1.9]'
        : 'text-[18px] leading-[1.85]';

  const safeChapterIdx = Math.min(activeChapterIdx, activeChapters.length - 1);
  const visibleChapters =
    readingMode === 'continuous' ? activeChapters : [activeChapters[safeChapterIdx]];

  const showEndingSection =
    readingMode === 'continuous' || safeChapterIdx === activeChapters.length - 1;

  const navEndingLabel = isStoryOne
    ? 'Epilog'
    : isStoryTwo
      ? 'Cuplikan Bab 11'
      : 'Pilihan Akhir';

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] transition-colors duration-200 dark:bg-[#141311] dark:text-[#EAE5DD]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-stone-200/90 bg-[#FBF9F5]/95 backdrop-blur-sm dark:border-stone-800/90 dark:bg-[#141311]/95">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleExitStory();
            }}
            className="font-display text-lg font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 dark:text-stone-100"
          >
            Ruang Cerita By FRHN
          </a>

          {isInCatalog ? (
            <>
              <nav
                aria-label="Navigasi utama"
                className="hidden items-center gap-7 text-sm text-stone-600 md:flex dark:text-stone-300"
              >
                <a
                  href="#katalog"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElement('katalog');
                  }}
                  className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
                >
                  Pilihan Cerita
                </a>
                <a
                  href="#request-cerita"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElement('request-cerita');
                  }}
                  className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
                >
                  Request Cerita
                </a>
                <button
                  type="button"
                  onClick={() => setQuotesDrawerOpen(true)}
                  className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
                >
                  Kutipan ({savedQuotes.length})
                </button>
              </nav>

              <button
                type="button"
                onClick={() => scrollToElement('request-cerita')}
                className="min-h-[40px] whitespace-nowrap shrink-0 bg-stone-900 px-4 py-2 text-xs font-medium tracking-wide text-stone-50 transition-colors hover:bg-[#7C2D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-[#C2785C]"
              >
                Request Cerita
              </button>
            </>
          ) : (
            <>
              <nav
                aria-label="Navigasi di dalam cerita"
                className="hidden items-center gap-7 text-sm text-stone-600 md:flex dark:text-stone-300"
              >
                {!isComingSoon && (
                  <>
                    <a
                      href="#prolog"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToElement('prolog');
                      }}
                      className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
                    >
                      Prolog
                    </a>
                    <a
                      href="#daftar-bab"
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenStorySection('daftar-bab');
                      }}
                      className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
                    >
                      Daftar Bab
                    </a>
                    <a
                      href="#penutup"
                      onClick={(e) => {
                        e.preventDefault();
                        handleOpenStorySection('penutup', true);
                      }}
                      className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
                    >
                      {navEndingLabel}
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setQuotesDrawerOpen(true)}
                  className="whitespace-nowrap shrink-0 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-50"
                >
                  Kutipan ({savedQuotes.length})
                </button>
              </nav>

              <button
                type="button"
                onClick={handleExitStory}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 bg-stone-900 px-4 py-2 text-xs font-medium tracking-wide text-stone-50 transition-colors hover:bg-[#7C2D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-[#C2785C]"
              >
                <LogOut className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Keluar
              </button>
            </>
          )}
        </div>

        {/* Hairline reading depth indicator when reading a story */}
        {!isInCatalog && !isComingSoon && (
          <div className="h-[2px] w-full bg-stone-200/70 dark:bg-stone-800/70">
            <div
              className="h-full origin-left bg-[#7C2D12] transition-transform duration-150 dark:bg-[#C2785C]"
              style={{ transform: `scaleX(${readProgress / 100})` }}
            />
          </div>
        )}
      </header>

      <main id="top" className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {isInCatalog ? (
          /* HOME SCREEN: Story Selection Catalog Only */
          <section
            id="katalog"
            aria-label="Pilihan cerita Ruang Cerita By FRHN"
            className="scroll-mt-20 py-12 sm:py-16"
          >
            <div className="flex flex-col gap-6 border-b border-stone-200 pb-10 lg:flex-row lg:items-end lg:justify-between dark:border-stone-800">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                  <span className="font-medium text-[#7C2D12] dark:text-[#E2A890]">
                    Koleksi Pilihan
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>3 Cerita Tersedia</span>
                  <span aria-hidden="true">·</span>
                  <span>1 Segera Hadir</span>
                </div>

                <h1 className="editorial-headline mt-4 font-display text-[clamp(2.3rem,4.2vw,3.6rem)] font-medium leading-[1.1] tracking-tight text-stone-950 dark:text-stone-50">
                  Pilih Cerita yang Ingin Kamu Baca
                </h1>

                <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-300">
                  Tekan salah satu judul di bawah untuk masuk ke ruang baca penuh tanpa gangguan. Kamu bisa kembali ke halaman pilihan ini kapan saja lewat tombol <span className="font-medium text-stone-900 dark:text-stone-100">Keluar</span>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setDarkMode((prev) => !prev)}
                  className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 border border-stone-200 px-4 py-2 text-xs font-medium text-stone-700 transition-colors hover:border-stone-500 hover:text-stone-950 dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-500 dark:hover:text-stone-50"
                >
                  {darkMode ? (
                    <>
                      <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Mode Kertas
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      Mode Senja
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setQuotesDrawerOpen(true)}
                  className="inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap shrink-0 border border-stone-200 px-4 py-2 text-xs font-medium text-stone-700 transition-colors hover:border-stone-500 hover:text-stone-950 md:hidden dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-500"
                >
                  <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Kutipan ({savedQuotes.length})
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {STORIES_CATALOG.map((story) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => handleEnterStory(story.id)}
                  className="group flex flex-col justify-between border border-stone-200 bg-[#F4F0E8]/45 text-left transition-colors hover:border-stone-900 hover:bg-[#F4F0E8]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:border-stone-800 dark:bg-[#1B1916]/60 dark:hover:border-stone-300 dark:hover:bg-[#1B1916]"
                >
                  <div className="w-full">
                    {story.coverImage ? (
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-stone-200/90 bg-stone-100 dark:border-stone-800 dark:bg-stone-900">
                        <img
                          src={story.coverImage}
                          alt={story.coverAlt ?? story.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-3 border-b border-stone-200/90 bg-[#F4F0E8] px-6 text-center dark:border-stone-800 dark:bg-[#181613]">
                        <Clock
                          className="h-6 w-6 text-[#7C2D12] dark:text-[#E2A890]"
                          aria-hidden="true"
                        />
                        <p className="font-display text-xl italic text-stone-700 dark:text-stone-300">
                          Sedang Ditulis · Segera Hadir
                        </p>
                      </div>
                    )}

                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-stone-500 dark:text-stone-400">
                        <span className="font-medium text-[#7C2D12] dark:text-[#E2A890]">
                          Cerita {story.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{story.author}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.statusLabel}</span>
                      </div>

                      <h2 className="mt-3 font-display text-2xl font-medium text-stone-950 sm:text-[26px] dark:text-stone-50">
                        {story.title}
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-[15px] dark:text-stone-400">
                        {story.teaser}
                      </p>
                    </div>
                  </div>

                  <div className="flex w-full items-center justify-between gap-4 border-t border-stone-200/80 px-6 py-4 text-xs sm:px-7 dark:border-stone-800">
                    <span className="font-mono text-[11px] text-stone-500 dark:text-stone-400">
                      {story.meta}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-medium text-stone-950 transition-colors group-hover:text-[#7C2D12] dark:text-stone-100 dark:group-hover:text-[#E2A890]">
                      {story.isComingSoon ? 'Lihat Pratinjau' : 'Masuk ke Cerita'}
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ) : isComingSoon ? (
          /* COMING SOON STORY 04 VIEW (Catalog Hidden, Exit Button Visible) */
          <section
            aria-label="Cerita baru segera hadir"
            className="py-16 sm:py-24"
          >
            <div className="mx-auto max-w-2xl border border-stone-200 bg-[#F4F0E8]/75 p-8 sm:p-12 dark:border-stone-800 dark:bg-[#1B1916]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                <span className="font-medium text-[#7C2D12] dark:text-[#E2A890]">
                  Cerita 04
                </span>
                <span aria-hidden="true">·</span>
                <span>Oleh FRHN</span>
                <span aria-hidden="true">·</span>
                <span>Coming Soon</span>
              </div>

              <h1 className="editorial-headline mt-5 font-display text-3xl font-medium leading-tight text-stone-950 sm:text-4xl dark:text-stone-50">
                Cerita Baru Sedang Disiapkan
              </h1>

              <p className="mt-5 text-base leading-relaxed text-stone-700 sm:text-lg dark:text-stone-300">
                Setelah <span className="italic">Pertanyaan di Ujung Sore</span>,{' '}
                <span className="italic">Luka dari Rumah</span>, dan{' '}
                <span className="italic">Aku dan Kamu</span>, edisi keempat di{' '}
                <span className="font-medium text-stone-950 dark:text-stone-100">
                  Ruang Cerita By FRHN
                </span>{' '}
                sedang dalam tahap penulisan.
              </p>

              <div className="mt-8 border-t border-stone-200/90 pt-6 dark:border-stone-800">
                <div className="flex items-start gap-3 text-sm text-stone-600 dark:text-stone-400">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7C2D12] dark:text-[#E2A890]"
                    aria-hidden="true"
                  />
                  <p className="leading-relaxed">
                    Nantikan karya terbaru lengkap dengan ilustrasi, catatan tepi, dan arsip interaktif berikutnya dari FRHN.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleExitStory}
                    className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#7C2D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-[#C2785C]"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Keluar ke Pilihan Cerita
                  </button>
                </div>
              </div>
            </div>
          </section>
        ) : (
          /* FOCUSED STORY READING VIEW (Catalog Completely Hidden) */
          <>
            {/* Hero Editorial Broadsheet Cover */}
            <section
              id="prolog"
              className="scroll-mt-20 border-b border-stone-200 py-12 sm:py-16 lg:py-20 dark:border-stone-800"
            >
              <div className="mb-8">
                <button
                  type="button"
                  onClick={handleExitStory}
                  className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-xs font-medium text-stone-600 underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:text-stone-400 dark:hover:text-stone-50"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Keluar ke Pilihan Cerita
                </button>
              </div>

              <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                      <span className="font-medium text-[#7C2D12] dark:text-[#E2A890]">
                        {activeMeta.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeChapters.length} Bab</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeMeta.totalReadTime}</span>
                    </div>

                    <h1 className="editorial-headline mt-6 font-display text-[clamp(2.4rem,4.5vw,3.9rem)] font-medium leading-[1.08] tracking-tight text-stone-950 dark:text-stone-50">
                      {activeMeta.title}
                    </h1>

                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl dark:text-stone-300">
                      {activeMeta.subtitle}
                    </p>
                  </div>

                  <div className="mt-10 border-t border-stone-200 pt-6 dark:border-stone-800">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="text-sm">
                        <p className="font-medium text-stone-900 dark:text-stone-100">
                          {isStoryTwo
                            ? `Bio dari ${activeMeta.author} · ${activeMeta.perspective}`
                            : `Dibikin oleh ${activeMeta.author} · ${activeMeta.perspective}`}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-stone-500 dark:text-stone-400">
                          {activeMeta.yearSpan}
                        </p>
                      </div>

                      <div className="flex items-center gap-5">
                        <button
                          type="button"
                          onClick={handleStartReadingChapter}
                          className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-[#7C2D12] px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#66240E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-[#C2785C] dark:text-stone-950 dark:hover:bg-[#D48C72]"
                        >
                          Baca Bab Pertama
                          <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <EditorialImage
                    src={activeMeta.heroImage}
                    alt={
                      isStoryOne
                        ? 'Meja sudut kedai kopi kayu dekat jendela kaca yang basah oleh hujan senja dengan dua gelas kopi setengah habis'
                        : isStoryTwo
                          ? 'Ruang keluarga rumah kayu tradisional di malam hari dengan lampu meja temaram dan amplop kosong di atas lemari'
                          : 'Halaman dan parkiran SMA di Bandung pada pagi hari yang cerah dengan motor sport hitam di tepi koridor teduh'
                    }
                    caption={activeMeta.heroCaption}
                    aspect="stretch"
                    className="flex h-full flex-col"
                  />
                </div>
              </div>
            </section>

            {/* Author Bio (Izza Akmal) & Cast strip for Luka dari Rumah */}
            {isStoryTwo && (
              <>
                <section
                  aria-label="Bio Izza Akmal"
                  className="border-b border-stone-200 py-8 dark:border-stone-800"
                >
                  <div className="grid grid-cols-1 gap-6 border border-stone-200 bg-[#F4F0E8]/70 p-6 sm:p-8 lg:grid-cols-12 lg:items-start dark:border-stone-800 dark:bg-[#1B1916]">
                    <div className="lg:col-span-4">
                      <p className="font-mono text-[11px] tracking-wide text-[#7C2D12] dark:text-[#E2A890]">
                        {STORY_TWO_BIO.kicker}
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-medium text-stone-950 dark:text-stone-50">
                        {STORY_TWO_BIO.name}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-500 dark:text-stone-400">
                        {STORY_TWO_BIO.role}
                      </p>
                    </div>

                    <div className="space-y-3 border-t border-stone-200/80 pt-5 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-stone-800">
                      <p className="text-sm leading-relaxed text-stone-800 sm:text-[15px] dark:text-stone-200">
                        {STORY_TWO_BIO.statement}
                      </p>
                      <p className="text-xs italic leading-relaxed text-stone-500 dark:text-stone-400">
                        {STORY_TWO_BIO.note}
                      </p>
                    </div>
                  </div>
                </section>

                <section
                  aria-label="Daftar tokoh cerita Luka dari Rumah"
                  className="border-b border-stone-200 py-8 dark:border-stone-800"
                >
                  <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
                    Tokoh Utama · 3 Bersaudara &amp; Orang Tua
                  </p>
                  <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {STORY_TWO_CAST.map((person) => (
                      <div
                        key={person.name}
                        className="border-t border-stone-200/90 pt-3 dark:border-stone-800"
                      >
                        <p className="font-mono text-[11px] text-[#7C2D12] dark:text-[#E2A890]">
                          {person.role}
                        </p>
                        <h3 className="mt-1 font-display text-lg font-medium text-stone-950 dark:text-stone-50">
                          {person.name}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                          {person.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* Cast strip for Aku dan Kamu */}
            {isStoryThree && (
              <section
                aria-label="Daftar tokoh utama Aku dan Kamu"
                className="border-b border-stone-200 py-8 dark:border-stone-800"
              >
                <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
                  Tokoh Utama · SMA Arunika Bandung (2024–2027)
                </p>
                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {STORY_THREE_CAST.map((person) => (
                    <div
                      key={person.name}
                      className="border-t border-stone-200/90 pt-3 dark:border-stone-800"
                    >
                      <p className="font-mono text-[11px] text-[#7C2D12] dark:text-[#E2A890]">
                        {person.role}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-medium text-stone-950 dark:text-stone-50">
                        {person.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                        {person.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Quiet Reading Preferences & Chapter Rail */}
            <section
              id="daftar-bab"
              aria-label="Pengaturan membaca dan daftar bab"
              className="scroll-mt-20 border-b border-stone-200 py-6 dark:border-stone-800"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  {activeChapters.map((chapter, idx) => {
                    const isActive =
                      readingMode === 'chapter' && safeChapterIdx === idx;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => handleSelectChapter(idx)}
                        className={`min-h-[40px] whitespace-nowrap shrink-0 border px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] ${
                          isActive
                            ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                            : 'border-stone-200 bg-transparent text-stone-700 hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50'
                        }`}
                      >
                        <span className="mr-1.5 font-mono tabular-nums opacity-70">
                          {chapter.number}
                        </span>
                        Bab {chapter.roman}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <div
                    role="group"
                    aria-label="Mode tampilan cerita"
                    className="inline-flex items-center border border-stone-200 bg-[#F4F0E8]/70 p-0.5 dark:border-stone-800 dark:bg-[#1B1916]"
                  >
                    <button
                      type="button"
                      onClick={() => setReadingMode('continuous')}
                      className={`min-h-[36px] whitespace-nowrap shrink-0 px-3 py-1 text-xs font-medium transition-colors ${
                        readingMode === 'continuous'
                          ? 'bg-[#FBF9F5] text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-stone-100'
                          : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                      }`}
                    >
                      Semua Bab
                    </button>
                    <button
                      type="button"
                      onClick={() => setReadingMode('chapter')}
                      className={`min-h-[36px] whitespace-nowrap shrink-0 px-3 py-1 text-xs font-medium transition-colors ${
                        readingMode === 'chapter'
                          ? 'bg-[#FBF9F5] text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-stone-100'
                          : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                      }`}
                    >
                      Per Bab
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label="Ukuran huruf"
                    className="inline-flex items-center border border-stone-200 bg-[#F4F0E8]/70 p-0.5 dark:border-stone-800 dark:bg-[#1B1916]"
                  >
                    {(['sm', 'md', 'lg'] as FontScale[]).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setFontScale(size)}
                        aria-label={
                          size === 'sm'
                            ? 'Huruf kecil'
                            : size === 'md'
                              ? 'Huruf sedang'
                              : 'Huruf besar'
                        }
                        className={`min-h-[36px] min-w-[36px] whitespace-nowrap shrink-0 px-2.5 py-1 text-xs font-medium transition-colors ${
                          fontScale === size
                            ? 'bg-[#FBF9F5] text-stone-950 shadow-2xs dark:bg-stone-800 dark:text-stone-100'
                            : 'text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                        }`}
                      >
                        {size === 'sm' ? 'A-' : size === 'md' ? 'A' : 'A+'}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setDarkMode((prev) => !prev)}
                    className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 border border-stone-200 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-600 dark:hover:text-stone-50"
                  >
                    {darkMode ? (
                      <>
                        <Sun className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Mode Kertas
                      </>
                    ) : (
                      <>
                        <Moon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        Mode Senja
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setQuotesDrawerOpen(true)}
                    className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap shrink-0 border border-stone-200 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition-colors hover:border-stone-400 hover:text-stone-950 md:hidden dark:border-stone-800 dark:text-stone-300 dark:hover:border-stone-600"
                  >
                    <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Kutipan ({savedQuotes.length})
                  </button>
                </div>
              </div>
            </section>

            {/* Asymmetric Reading Canvas (70% Main Narrative / 30% Margin Notes) */}
            <div id="ruang-baca" className="divide-y divide-stone-200 dark:divide-stone-800">
              {visibleChapters.map((chapter) => (
                <article
                  key={chapter.id}
                  id={chapter.id}
                  className="scroll-mt-24 py-14 sm:py-20"
                >
                  <header className="max-w-3xl">
                    {chapter.season && (
                      <p className="mb-2 font-mono text-[11px] tracking-wide text-stone-500 dark:text-stone-400">
                        {chapter.season}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-stone-500 dark:text-stone-400">
                      <span className="font-medium text-[#7C2D12] dark:text-[#E2A890]">
                        Bab {chapter.number}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{chapter.timeline}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.readTime}</span>
                    </div>

                    <h2 className="editorial-headline mt-4 font-display text-3xl font-medium leading-tight text-stone-950 sm:text-4xl dark:text-stone-50">
                      {chapter.title}
                    </h2>
                    <p className="mt-3 text-base italic leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
                      {chapter.subtitle}
                    </p>
                  </header>

                  <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
                    {/* Main Story Column */}
                    <div className="lg:col-span-8">
                      {chapter.figure && (
                        <EditorialImage
                          src={chapter.figure.src}
                          alt={chapter.figure.alt}
                          caption={chapter.figure.caption}
                          figureNumber={chapter.figure.figureNumber}
                          aspect={chapter.figure.aspect}
                          className="mb-10"
                        />
                      )}

                      <div className={`max-w-[68ch] space-y-6 ${proseSizeClass}`}>
                        {chapter.paragraphs.map((paragraph, pIdx) => {
                          const saved = isQuoteSaved(paragraph.id);

                          if (paragraph.isPullQuote) {
                            return (
                              <div
                                key={paragraph.id}
                                className="my-10 border-y border-stone-300/90 py-8 dark:border-stone-700/80"
                              >
                                <blockquote className="font-display text-xl italic leading-relaxed text-stone-900 sm:text-2xl dark:text-stone-100">
                                  {paragraph.text.startsWith('“')
                                    ? paragraph.text
                                    : `“${paragraph.text}”`}
                                </blockquote>
                                {paragraph.quotable && (
                                  <div className="mt-4">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        toggleSaveQuote(chapter, paragraph.id, paragraph.text)
                                      }
                                      className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap text-xs font-medium transition-colors ${
                                        saved
                                          ? 'text-[#7C2D12] dark:text-[#E2A890]'
                                          : 'text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100'
                                      }`}
                                    >
                                      <Bookmark
                                        className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                                        aria-hidden="true"
                                      />
                                      {saved ? 'Tersimpan di kutipan' : 'Simpan kutipan'}
                                    </button>
                                  </div>
                                )}
                              </div>
                            );
                          }

                          return (
                            <div key={paragraph.id} className="group">
                              <p
                                className={`${
                                  pIdx === 0 ? 'drop-cap' : ''
                                } ${
                                  paragraph.isDialogue
                                    ? 'text-stone-900 dark:text-stone-100'
                                    : 'text-stone-800 dark:text-stone-200/95'
                                }`}
                              >
                                {paragraph.text}
                              </p>
                              {paragraph.quotable && (
                                <div className="mt-2">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      toggleSaveQuote(chapter, paragraph.id, paragraph.text)
                                    }
                                    className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap text-xs transition-colors ${
                                      saved
                                        ? 'font-medium text-[#7C2D12] dark:text-[#E2A890]'
                                        : 'text-stone-400 hover:text-stone-800 dark:text-stone-500 dark:hover:text-stone-200'
                                    }`}
                                  >
                                    <Bookmark
                                      className={`h-3.5 w-3.5 ${saved ? 'fill-current' : ''}`}
                                      aria-hidden="true"
                                    />
                                    {saved ? 'Kutipan tersimpan' : 'Simpan kalimat ini'}
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Story 01 Interactive Artifacts */}
                      {chapter.artifactType === 'dialogue-subtext' && (
                        <DialogueSubtextArtifact />
                      )}
                      {chapter.artifactType === 'plans-ledger' && (
                        <SharedPlansLedger />
                      )}
                      {chapter.artifactType === 'wedding-envelope' && (
                        <WeddingEnvelopeArtifact />
                      )}

                      {/* Story 02 Interactive Artifacts */}
                      {chapter.artifactType === 'vicky-two-faces' && (
                        <VickyDoubleFaceArtifact />
                      )}
                      {chapter.artifactType === 'elzan-whatsapp' && (
                        <ElzanMidnightChatArtifact />
                      )}
                      {chapter.artifactType === 'elzan-evidence-folder' && (
                        <ElzanEvidenceFolderArtifact />
                      )}

                      {/* Story 03 Interactive Artifacts */}
                      {chapter.artifactType === 'instagram-dm' && (
                        <InstagramDmArtifact />
                      )}
                      {chapter.artifactType === 'three-year-memories' && (
                        <ThreeYearsMemoriesArtifact />
                      )}
                      {chapter.artifactType === 'school-group-chat' && (
                        <SchoolGossipChatArtifact />
                      )}
                      {chapter.artifactType === 'dago-alert' && (
                        <DagoAlertArtifact />
                      )}
                      {chapter.artifactType === 'araa-phone-star' && (
                        <AraaPhoneStarArtifact />
                      )}
                    </div>

                    {/* Margin Notes Column (30%) */}
                    <aside
                      aria-label={`Catatan tepi Bab ${chapter.roman}`}
                      className="lg:col-span-4"
                    >
                      <div className="space-y-8 border-t border-stone-200 pt-6 lg:sticky lg:top-24 lg:border-t-0 lg:border-l lg:border-stone-200/80 lg:pt-0 lg:pl-8 dark:border-stone-800 lg:dark:border-stone-800/80">
                        {chapter.marginNotes.map((note) => (
                          <div key={note.id} className="space-y-2">
                            <p className="font-mono text-[11px] tracking-wide text-stone-500 dark:text-stone-400">
                              {note.label}
                            </p>
                            <h3 className="font-display text-lg font-medium text-stone-900 dark:text-stone-100">
                              {note.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                              {note.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    </aside>
                  </div>
                </article>
              ))}
            </div>

            {/* Chapter-by-chapter navigation bar when in focused Per Bab mode */}
            {readingMode === 'chapter' && (
              <nav
                aria-label="Navigasi antar bab"
                className="flex items-center justify-between gap-4 border-t border-stone-200 py-8 dark:border-stone-800"
              >
                <button
                  type="button"
                  disabled={safeChapterIdx === 0}
                  onClick={() => handleSelectChapter(safeChapterIdx - 1)}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap border border-stone-300 px-4 py-2 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 disabled:cursor-not-allowed disabled:opacity-40 dark:border-stone-700 dark:text-stone-200 dark:hover:border-stone-300"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Bab Sebelumnya
                </button>

                <span className="font-mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
                  Bab {safeChapterIdx + 1} dari {activeChapters.length}
                </span>

                <button
                  type="button"
                  disabled={safeChapterIdx === activeChapters.length - 1}
                  onClick={() => handleSelectChapter(safeChapterIdx + 1)}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-stone-900 px-4 py-2 text-sm font-medium text-stone-50 transition-colors hover:bg-[#7C2D12] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-[#C2785C]"
                >
                  Bab Berikutnya
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </nav>
            )}

            {/* Ending Section: Story 03 Interactive Climax OR Story 01/02 Reveal Card */}
            {showEndingSection &&
              (isStoryThree ? (
                <ElzanChoiceClimax proseSizeClass={proseSizeClass} />
              ) : (
                <section
                  id="penutup"
                  className="scroll-mt-24 border-t border-stone-200 py-16 sm:py-20 dark:border-stone-800"
                >
                  <div className="mx-auto max-w-3xl border border-stone-200 bg-[#F4F0E8]/75 p-7 sm:p-12 dark:border-stone-800 dark:bg-[#1B1916]">
                    <p className="font-mono text-xs tracking-wide text-[#7C2D12] dark:text-[#E2A890]">
                      {activeEnding.kicker}
                    </p>
                    <h2 className="editorial-headline mt-3 font-display text-2xl font-medium text-stone-950 sm:text-3xl dark:text-stone-50">
                      {activeEnding.title}
                    </h2>

                    {!showEndingReveal ? (
                      <div className="mt-5 space-y-6">
                        <p className="text-base leading-relaxed text-stone-600 dark:text-stone-300">
                          {isStoryOne
                            ? 'Setelah Raka pulang dari pendopo hari itu, ada satu sisi cerita yang tidak pernah ia dengar secara utuh—tentang alasan mengapa Nadia pernah bertanya soal pernikahan, dan mengapa ia akhirnya memilih melangkah bersama orang lain.'
                            : 'Tiga hari setelah kepulangan Elzan, sebuah kejadian baru kembali mengguncang keluarga—dan membuka konflik yang jauh lebih besar daripada sekadar emas yang hilang.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowEndingReveal(true)}
                          className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap bg-[#7C2D12] px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#66240E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-[#C2785C] dark:text-stone-950 dark:hover:bg-[#D48C72]"
                        >
                          <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {isStoryOne
                            ? 'Baca dari Sudut Pandang Nadia'
                            : 'Buka Cuplikan Bab 11'}
                        </button>
                      </div>
                    ) : (
                      <div className="mt-6">
                        <p className="font-mono text-xs text-stone-500 dark:text-stone-400">
                          {activeEnding.date}
                        </p>
                        <div
                          className={`mt-6 space-y-5 border-t border-stone-200/90 pt-6 dark:border-stone-800 ${proseSizeClass} text-stone-800 dark:text-stone-200`}
                        >
                          {activeEnding.paragraphs.map((text, idx) => (
                            <p key={idx} className={idx === 0 ? 'drop-cap' : ''}>
                              {text}
                            </p>
                          ))}
                        </div>
                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200/90 pt-5 dark:border-stone-800">
                          <span className="font-display text-base italic text-stone-600 dark:text-stone-400">
                            {isStoryOne
                              ? '— Nadia Kirana'
                              : '— Bersambung ke Bab 11 · Ruang Cerita By FRHN'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowEndingReveal(false)}
                            className="min-h-[38px] whitespace-nowrap text-xs text-stone-500 underline-offset-4 hover:text-stone-900 hover:underline dark:text-stone-400 dark:hover:text-stone-100"
                          >
                            {isStoryOne ? 'Tutup surat' : 'Tutup cuplikan'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              ))}

            {/* Bottom Exit / Return to Catalog bar inside the story */}
            <section
              aria-label="Kembali ke pilihan cerita"
              className="border-t border-stone-200 py-14 dark:border-stone-800"
            >
              <div className="flex flex-col items-start justify-between gap-6 border border-stone-200 bg-[#F4F0E8]/60 p-7 sm:flex-row sm:items-center sm:p-9 dark:border-stone-800 dark:bg-[#1B1916]">
                <div className="max-w-xl">
                  <p className="font-mono text-xs tracking-wide text-stone-500 dark:text-stone-400">
                    Selesai Membaca · {activeMeta.title}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-medium text-stone-950 dark:text-stone-50">
                    Ingin Membaca Cerita Lainnya?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    Keluar dari halaman cerita ini untuk kembali melihat semua pilihan cerita di Ruang Cerita By FRHN.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleExitStory}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap bg-stone-900 px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#7C2D12] dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-[#C2785C]"
                >
                  <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Keluar ke Pilihan Cerita
                </button>
              </div>
            </section>
          </>
        )}

        {/* Request Cerita — WhatsApp Contact Section */}
        <section
          id="request-cerita"
          aria-label="Request cerita via WhatsApp"
          className="border-t border-stone-200 py-14 dark:border-stone-800"
        >
          <div className="grid grid-cols-1 gap-8 border border-stone-200 bg-[#F4F0E8]/75 p-7 sm:p-10 lg:grid-cols-12 lg:items-center dark:border-stone-800 dark:bg-[#1B1916]">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs tracking-wide text-[#7C2D12] dark:text-[#E2A890]">
                Request Cerita · Ruang Cerita By FRHN
              </p>
              <h2 className="editorial-headline mt-2.5 font-display text-2xl font-medium text-stone-950 sm:text-3xl dark:text-stone-50">
                Mau Request Cerita Tentang Kepribadianmu?
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
                Kalau kamu mau request cerita tentang kepribadianmu dan ingin diluangkan serta ditampilkan di{' '}
                <span className="font-medium text-stone-900 dark:text-stone-100">
                  Ruang Cerita
                </span>
                , kamu bisa hubungi nomor WhatsApp berikut.
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-stone-200/90 pt-6 lg:col-span-5 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-stone-800">
              <div className="lg:text-right">
                <p className="font-mono text-[11px] tracking-wide text-stone-500 dark:text-stone-400">
                  WhatsApp Ruang Cerita
                </p>
                <p className="mt-1 font-mono text-xl font-medium tracking-wide tabular-nums text-stone-950 sm:text-2xl dark:text-stone-50">
                  083842981027
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/6283842981027?text=Halo%20Ruang%20Cerita%20By%20FRHN%2C%20saya%20mau%20request%20cerita%20tentang%20kepribadian%20saya."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 bg-[#7C2D12] px-5 py-2.5 text-sm font-medium text-stone-50 transition-colors hover:bg-[#66240E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:bg-[#C2785C] dark:text-stone-950 dark:hover:bg-[#D48C72]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Hubungi WhatsApp
                </a>

                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText('083842981027');
                      setCopiedWa(true);
                      window.setTimeout(() => setCopiedWa(false), 2000);
                    } catch {
                      setCopiedWa(false);
                    }
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 border border-stone-300 bg-[#FBF9F5] px-4 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-stone-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C2D12] dark:border-stone-700 dark:bg-[#141311] dark:text-stone-200 dark:hover:border-stone-300"
                >
                  {copiedWa ? (
                    <>
                      <Check
                        className="h-4 w-4 shrink-0 text-[#7C2D12] dark:text-[#E2A890]"
                        aria-hidden="true"
                      />
                      Nomor Disalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Salin Nomor
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="mt-8 border-t border-stone-200 py-10 dark:border-stone-800">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display text-base font-medium text-stone-900 dark:text-stone-100">
              {isInCatalog || isComingSoon ? 'Ruang Cerita By FRHN' : activeMeta.title}
            </p>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Ruang Cerita By FRHN · 3 Cerita Tersedia · Disimpan lokal di perangkatmu
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-stone-600 dark:text-stone-400">
            {!isInCatalog && (
              <button
                type="button"
                onClick={handleExitStory}
                className="min-h-[40px] whitespace-nowrap underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-100"
              >
                Keluar ke Pilihan Cerita
              </button>
            )}
            <button
              type="button"
              onClick={() => setQuotesDrawerOpen(true)}
              className="min-h-[40px] whitespace-nowrap underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-100"
            >
              Lihat Kutipan Tersimpan ({savedQuotes.length})
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap underline-offset-4 transition-colors hover:text-stone-950 hover:underline dark:hover:text-stone-100"
            >
              <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Kembali ke Atas
            </button>
          </div>
        </div>
      </footer>

      <SavedQuotesDrawer
        isOpen={quotesDrawerOpen}
        onClose={() => setQuotesDrawerOpen(false)}
        quotes={savedQuotes}
        onRemoveQuote={(id) =>
          setSavedQuotes((prev) => prev.filter((item) => item.id !== id))
        }
      />
    </div>
  );
}
