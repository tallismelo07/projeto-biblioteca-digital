import React, { useState, useEffect } from "react";
import axios from "axios";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";

const API_URL = "https://68d005faec1a5ff338263afe.mockapi.io/api/v1/livros";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(API_URL);
      setBooks(response.data);
    } catch (error) {
      setError("Erro ao carregar livros");
      console.error("Erro:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const addBook = async (bookData) => {
    try {
      const response = await axios.post(API_URL, bookData);
      setBooks((prevBooks) => [...prevBooks, response.data]);
    } catch (error) {
      alert("Erro ao adicionar livro");
      console.error("Erro:", error);
    }
  };

  const updateBook = async (id, updatedData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedData);
      setBooks((prevBooks) =>
        prevBooks.map((book) => (book.id === id ? response.data : book))
      );
      setEditingBook(null);
    } catch (error) {
      alert("Erro ao atualizar livro");
      console.error("Erro:", error);
    }
  };

  const removeBook = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== id));
      if (editingBook && editingBook.id === id) {
        setEditingBook(null);
      }
    } catch (error) {
      alert("Erro ao remover livro");
      console.error("Erro:", error);
    }
  };
  const startEditing = (book) => {
    setEditingBook(book);
  };
  const cancelEditing = () => {
    setEditingBook(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📚 Biblioteca Digital</h1>
        <p>Gerencie sua coleção de livros</p>
      </header>

      <main className="app-main">
        <BookForm
          onAddBook={addBook}
          editingBook={editingBook}
          onUpdateBook={updateBook}
          onCancelEditing={cancelEditing}
        />

        <section className="books-section">
          <h2>Minha Coleção ({books.length} livros)</h2>

          {loading ? (
            <div className="loading">Carregando livros...</div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : (
            <BookList
              books={books}
              onRemoveBook={removeBook}
              onEditBook={startEditing}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
