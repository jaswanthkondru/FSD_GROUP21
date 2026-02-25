import React from "react";

function BookList({ books }) {

  return (
    <div className="book-list">

      <h3>Books</h3>

      {books.length === 0 && <p>No Books</p>}

      {books.map(b => (
        <div key={b.id} className="book-card">

          <h4>{b.title}</h4>

          <a
            href={b.pdf}
            download={`${b.title}.pdf`}
          >
            Download
          </a>

        </div>
      ))}

    </div>
  );
}

export default BookList;