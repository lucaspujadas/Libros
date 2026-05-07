import {
  ChevronsLeft,
  ChevronsRight,
  Home,
  Maximize2,
  Minimize2,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';

export default function ReaderControls({
  currentPage,
  totalPages,
  isFullscreen,
  soundEnabled,
  onBack,
  onFirst,
  onPrevious,
  onNext,
  onLast,
  onToggleFullscreen,
  onToggleSound,
}) {
  return (
    <nav className="reader-controls" aria-label="Controles de lectura">
      <button type="button" onClick={onBack} aria-label="Volver a la biblioteca" title="Biblioteca">
        <Home aria-hidden="true" />
      </button>
      <div className="control-group" aria-label="Navegacion de paginas">
        <button type="button" onClick={onFirst} aria-label="Ir a la primera pagina" title="Primera">
          <ChevronsLeft aria-hidden="true" />
        </button>
        <button type="button" onClick={onPrevious} aria-label="Pagina anterior" title="Anterior">
          <SkipBack aria-hidden="true" />
        </button>
        <span className="page-progress" aria-live="polite">
          Pagina {currentPage + 1} / {totalPages}
        </span>
        <button type="button" onClick={onNext} aria-label="Pagina siguiente" title="Siguiente">
          <SkipForward aria-hidden="true" />
        </button>
        <button type="button" onClick={onLast} aria-label="Ir a la ultima pagina" title="Ultima">
          <ChevronsRight aria-hidden="true" />
        </button>
      </div>
      <div className="control-group">
        <button
          type="button"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Desactivar sonido' : 'Activar sonido'}
          title={soundEnabled ? 'Silenciar' : 'Sonido'}
          aria-pressed={soundEnabled}
        >
          {soundEnabled ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Entrar en pantalla completa'}
          title={isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
        >
          {isFullscreen ? <Minimize2 aria-hidden="true" /> : <Maximize2 aria-hidden="true" />}
        </button>
      </div>
    </nav>
  );
}
