import React from 'react'
import BookCard from './components/BookCard'

const books = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    year: 1960,
    description: "A timeless novel about justice, morality and childhood in the American South."
  },
  {
    id: 2,
    title: "Sapiens: A Brief History of Humankind",
    author: "Yuval Noah Harari",
    genre: "Non-Fiction",
    year: 2011,
    description: "A sweeping narrative that explores the history and impact of Homo sapiens."
  },
  {
    id: 3,
    title: "The Hound of the Baskervilles",
    author: "Arthur Conan Doyle",
    genre: "Mystery",
    year: 1902,
    description: "Sherlock Holmes investigates a supernatural hound on the English moors."
  },
  {
    id: 4,
    title: "1984",
    author: "George Orwell",
    genre: "Fiction",
    year: 1949,
    description: "A dystopian novel about surveillance and the dangers of totalitarianism."
  },
  {
    id: 5,
    title: "The Subtle Art of Not Giving a F*ck",
    author: "Mark Manson",
    genre: "Non-Fiction",
    year: 2016,
    description: "A blunt guide to choosing what matters and letting go of the rest."
  }
];

function mostCommonGenre(booksArray) {
  const counts = {};
  booksArray.forEach(b => {
    counts[b.genre] = (counts[b.genre] || 0) + 1;
  });
  // find max
  let maxGenre = null;
  let maxCount = 0;
  for (const genre in counts) {
    if (counts[genre] > maxCount) {
      maxCount = counts[genre];
      maxGenre = genre;
    }
  }
  return maxGenre;
}

export default function App() {
  const totalBooks = books.length;
  const commonGenre = mostCommonGenre(books) || 'N/A';
  const currentYear = new Date().getFullYear();

  return (
    <div className="container">
      <header className="header">
        <h1>My Book Collection</h1>
        <p className="subtitle">Books That Changed My Perspective</p>
      </header>

      <section className="summary">
        <div>Total books: <strong>{totalBooks}</strong></div>
        <div>Most common genre: <strong>{commonGenre}</strong></div>
      </section>

      <section className="books-grid">
        {books.map(book => (
          <BookCard
            key={book.id}     // unique key prop!!
            title={book.title}
            author={book.author}
            genre={book.genre}
            year={book.year}
            description={book.description}
          />
        ))}
      </section>

      <footer className="footer">
        <div>Created by: Thahani Hussain</div>
        <div>Contact: tahanihussain4@gmail.com</div>
        <div>© {currentYear} Book Lover</div>
      </footer>
    </div>
  );
}
