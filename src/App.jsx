import "./App.css";
import BookCard from "./BookCard";
import { useMemo, useState } from "react";

function App() {
  const [query, setQuery] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  const books = [
    {
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self-Help",
      year: 2018,
      description:
        "A guide on building good habits and breaking bad ones. Teaches practical strategies for everyday improvement."
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      genre: "Fiction",
      year: 1988,
      description:
        "A magical story of a shepherd boy following his dreams. A journey filled with lessons about life and destiny."
    },
    {
      title: "Deep Work",
      author: "Cal Newport",
      genre: "Self-Help",
      year: 2016,
      description:
        "Focuses on the importance of distraction-free concentration to produce meaningful work and success."
    },
    {
      title: "1984",
      author: "George Orwell",
      genre: "Dystopian",
      year: 1949,
      description:
        "A powerful cautionary tale about totalitarianism and government control. A must-read classic."
    },
    {
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      genre: "Finance",
      year: 1997,
      description:
        "Explains money, investing, and financial freedom through the story of two dads and their different mindsets."
    },
  ];

  // compute most common genre from full list
  const mostCommonGenre = useMemo(() => {
    const counts = {};
    for (const b of books) counts[b.genre] = (counts[b.genre] || 0) + 1;
    const entries = Object.entries(counts);
    if (!entries.length) return "-";
    entries.sort((a, b) => b[1] - a[1]);
    return entries[0][0];
  }, []);

  const genres = useMemo(() => ["All", ...Array.from(new Set(books.map(b => b.genre)))], [books]);

  const filteredBooks = useMemo(() => {
    let list = books.filter(b => {
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      const matchesGenre = genreFilter === "All" || b.genre === genreFilter;
      return matchesQuery && matchesGenre;
    });

    if (sortOrder === "newest") list.sort((a, b) => b.year - a.year);
    else if (sortOrder === "oldest") list.sort((a, b) => a.year - b.year);

    return list;
  }, [books, query, genreFilter, sortOrder]);

  return (
    <div className="container">
      <header>
        <h1>My Book Collection</h1>
        <p className="subtitle">Books That Changed My Life</p>
      </header>

      <div className="controls">
        <input
          aria-label="Search books"
          className="search"
          placeholder="Search by title or author..."
          value={query}
          onChange={e => setQuery(e.target.value)}
        />

        <select value={genreFilter} onChange={e => setGenreFilter(e.target.value)}>
          {genres.map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>

        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>

      <div className="books-list">
        {filteredBooks.map(book => (
          <BookCard
            key={`${book.title}-${book.author}`}
            title={book.title}
            author={book.author}
            genre={book.genre}
            year={book.year}
            description={book.description}
          />
        ))}
      </div>

      <section className="summary">
        <h2>Books Summary</h2>
        <p>Total Books: {books.length} • Showing: {filteredBooks.length}</p>
        <p>Most Common Genre: {mostCommonGenre}</p>
      </section>

      <footer>
        <p>© 2025 Mohammed Salith</p>
        <p>Email: saleeth@example.com</p>
      </footer>
    </div>
  );
}

export default App;
