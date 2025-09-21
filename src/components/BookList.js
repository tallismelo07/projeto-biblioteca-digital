import React from "react";

function BookList({ books, onRemoveBook, onEditBook }) {
  if (books.length === 0) {
    return (
      <div className="empty-state">
        <p>Nenhum livro cadastrado ainda.</p>
        <p>Adicione seu primeiro livro usando o formulário acima!</p>
      </div>
    );
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <div key={book.id} className="book-card">
          <div className="book-info">
            <h3 className="book-title">{book.nome}</h3>
            <p className="book-author">por {book.autor}</p>
          </div>

          <div className="book-actions">
            <button
              className="edit-btn"
              onClick={() => onEditBook(book)}
              title="Editar livro"
            >
              ✏️
            </button>

            <button
              className="remove-btn"
              onClick={() => onRemoveBook(book.id)}
              title="Remover livro"
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BookList;
