import { BookOpen } from 'lucide-react';

export default function BookSelector({ books, onSelect }) {
  return (
    <section className="library-view" aria-labelledby="library-title">
      <div className="library-heading">
        <p className="eyebrow">Biblioteca interactiva</p>
        <h1 id="library-title">Electronica basica ilustrada</h1>
        <p className="library-credit">
          Material pedagogico realizado por el profesor Lucas Pujadas
          <sup aria-label="marca registrada">®</sup>
        </p>
      </div>

      <div className="book-grid">
        {books.map((book) => (
          <button
            className={`book-card theme-${book.theme}`}
            key={book.id}
            onClick={() => onSelect(book.id)}
            type="button"
            aria-label={`Abrir ${book.title}`}
          >
            <span className="book-cover-wrap">
              <img src={book.cover} alt="" className="book-cover" loading="eager" />
            </span>
            <span className="book-card-copy">
              <span className="book-card-kicker">
                <BookOpen aria-hidden="true" size={18} />
                Flipbook
              </span>
              <span className="book-card-title">{book.title}</span>
              <span className="book-card-subtitle">{book.subtitle}</span>
            </span>
          </button>
        ))}
      </div>

      <p className="library-rights">
        © Lucas Pujadas / Cítrica Estudio. Todos los derechos reservados.
      </p>
    </section>
  );
}
