import HTMLFlipBook from 'react-pageflip';
import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ReaderControls from './ReaderControls.jsx';

const protectedShortcuts = new Set(['s', 'p', 'u']);
const protectedDevToolsShortcuts = new Set(['i', 'j', 'c']);

function isProtectedShortcut(event) {
  const key = event.key.toLowerCase();
  const commandKey = event.metaKey || event.ctrlKey;

  return (
    key === 'f12' ||
    (commandKey && protectedShortcuts.has(key)) ||
    (commandKey && event.shiftKey && protectedDevToolsShortcuts.has(key))
  );
}

const Page = forwardRef(function Page({ page, number, bookTitle }, ref) {
  return (
    <article className="book-page" ref={ref} aria-label={`Pagina ${number}`}>
      <img src={page.src} alt={page.alt} draggable="false" />
      <span className="security-watermark" aria-hidden="true">
        {bookTitle} · Lectura digital · Pagina {number}
      </span>
    </article>
  );
});

function getReaderSize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const chromeHeight = width < 760 ? 188 : 150;
  const maxPageHeight = Math.max(360, height - chromeHeight);
  const maxPageWidth = width < 760 ? width - 28 : (width - 124) / 2;
  const pageWidth = Math.min(560, maxPageWidth, maxPageHeight / 1.5);

  return {
    width: Math.max(250, Math.floor(pageWidth)),
    height: Math.max(375, Math.floor(pageWidth * 1.5)),
  };
}

function playPageSound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  const buffer = context.createBuffer(1, context.sampleRate * 0.12, context.sampleRate);
  const data = buffer.getChannelData(0);

  for (let index = 0; index < data.length; index += 1) {
    const fade = 1 - index / data.length;
    data[index] = (Math.random() * 2 - 1) * fade * 0.08;
  }

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();

  filter.type = 'highpass';
  filter.frequency.value = 1400;
  gain.gain.setValueAtTime(0.001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.18, context.currentTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.12);

  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);
  source.start();
  source.stop(context.currentTime + 0.13);
  source.onended = () => context.close();
}

export default function BookReader({ book, onBack }) {
  const flipBookRef = useRef(null);
  const readerRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [size, setSize] = useState(() => getReaderSize());

  const totalPages = book.pages.length;

  const pageFlip = useCallback(() => flipBookRef.current?.pageFlip(), []);

  const controls = useMemo(
    () => ({
      first: () => pageFlip()?.flip(0),
      previous: () => pageFlip()?.flipPrev(),
      next: () => pageFlip()?.flipNext(),
      last: () => pageFlip()?.flip(totalPages - 1),
    }),
    [pageFlip, totalPages],
  );

  useEffect(() => {
    const onResize = () => setSize(getReaderSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const indexes = [currentPage - 1, currentPage, currentPage + 1].filter(
      (index) => index >= 0 && index < totalPages,
    );

    indexes.forEach((index) => {
      const image = new Image();
      image.src = book.pages[index].src;
    });
  }, [book.pages, currentPage, totalPages]);

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (isProtectedShortcut(event)) {
        event.preventDefault();
        return;
      }

      if (event.key === 'ArrowLeft') controls.previous();
      if (event.key === 'ArrowRight') controls.next();
      if (event.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          onBack();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [controls, onBack]);

  const handleFlip = (event) => {
    setCurrentPage(event.data);
    if (soundEnabled) playPageSound();
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
      return;
    }

    readerRef.current?.requestFullscreen();
  };

  return (
    <section
      className={`reader-view theme-${book.theme}`}
      ref={readerRef}
      aria-label={book.title}
      onContextMenu={(event) => event.preventDefault()}
      onCopy={(event) => event.preventDefault()}
      onCut={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
    >
      <header className="reader-header">
        <div>
          <p className="eyebrow">{book.title}</p>
          <h1>{book.subtitle}</h1>
        </div>
      </header>

      <div className="flipbook-stage">
        <HTMLFlipBook
          key={`${book.id}-${size.width}-${size.height}`}
          ref={flipBookRef}
          width={size.width}
          height={size.height}
          size="stretch"
          minWidth={250}
          maxWidth={size.width}
          minHeight={375}
          maxHeight={size.height}
          maxShadowOpacity={0.35}
          showCover
          mobileScrollSupport
          usePortrait
          className="flipbook"
          onFlip={handleFlip}
        >
          {book.pages.map((bookPage, index) => (
            <Page key={bookPage.src} page={bookPage} number={index + 1} bookTitle={book.title} />
          ))}
        </HTMLFlipBook>
      </div>

      <ReaderControls
        currentPage={currentPage}
        totalPages={totalPages}
        isFullscreen={isFullscreen}
        soundEnabled={soundEnabled}
        onBack={onBack}
        onFirst={controls.first}
        onPrevious={controls.previous}
        onNext={controls.next}
        onLast={controls.last}
        onToggleFullscreen={toggleFullscreen}
        onToggleSound={() => setSoundEnabled((enabled) => !enabled)}
      />
    </section>
  );
}
