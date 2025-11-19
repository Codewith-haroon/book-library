import React from 'react'

export default function BookCard({ title, author, genre, year, description }) {
  return (
    <article className="book-card">
      <h2 className="book-title">{title}</h2>
      <div className="meta">
        <span className="author">{author}</span> • <span className="genre">{genre}</span> • <span className="year">{year}</span>
      </div>
      <p className="desc">{description}</p>
      <button className="more-btn" aria-label={`Learn more about ${title}`}>Details</button>
    </article>
  )
}
