import React, { useState } from "react";
import "./BookCard.css";

function BookCard({ title, author, genre, year, description }) {
  const [open, setOpen] = useState(false);

  const shortDesc = description.length > 120 ? description.slice(0, 120) + "…" : description;

  return (
    <article className={`book-card ${open ? "open" : ""}`} onClick={() => setOpen(o => !o)} tabIndex={0} role="button">
      <div className="card-header">
        <h2>{title}</h2>
        <span className="badge">{genre}</span>
      </div>

      <p className="meta"><strong>Author:</strong> {author} • <strong>Published:</strong> {year}</p>

      <p className="desc">{open ? description : shortDesc}</p>

      <div className="card-footer">
        <button className="more-btn" onClick={(e) => { e.stopPropagation(); setOpen(o => !o); }}>
          {open ? 'Show Less' : 'Read More'}
        </button>
      </div>
    </article>
  );
}

export default BookCard;
