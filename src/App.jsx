import { useMemo, useState } from 'react';
import BookReader from './components/BookReader.jsx';
import BookSelector from './components/BookSelector.jsx';
import { books } from './data/books.js';

export default function App() {
  const [activeBookId, setActiveBookId] = useState(null);

  const activeBook = useMemo(
    () => books.find((book) => book.id === activeBookId),
    [activeBookId],
  );

  return (
    <main className={`app-shell ${activeBook ? `theme-${activeBook.theme}` : ''}`}>
      {activeBook ? (
        <BookReader book={activeBook} onBack={() => setActiveBookId(null)} />
      ) : (
        <BookSelector books={books} onSelect={setActiveBookId} />
      )}
    </main>
  );
}
