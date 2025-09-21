import React, { useState, useEffect } from "react";

function BookForm({ onAddBook, editingBook, onUpdateBook, onCancelEditing }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (editingBook) {
      setTitle(editingBook.nome);
      setAuthor(editingBook.autor);
    } else {
      setTitle("");
      setAuthor("");
    }
  }, [editingBook]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !author.trim()) {
      alert("Por favor, preencha todos os campos");
      return;
    }

    setIsSubmitting(true);

    try {
      if (editingBook) {
        await onUpdateBook(editingBook.id, {
          nome: title.trim(),
          autor: author.trim(),
        });
      } else {
        await onAddBook({
          nome: title.trim(),
          autor: author.trim(),
        });
      }
      setTitle("");
      setAuthor("");
    } catch (error) {
      console.error("Erro ao salvar livro:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Título do Livro</label>
        <input
          id="title"
          type="text"
          placeholder="Ex: Dom Casmurro"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="author">Autor</label>
        <input
          id="author"
          type="text"
          placeholder="Ex: Machado de Assis"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          disabled={isSubmitting}
        />
      </div>

      <div className="form-buttons">
        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting
            ? editingBook
              ? "Salvando..."
              : "Adicionando..."
            : editingBook
            ? "💾 Salvar edição"
            : "➕ Adicionar Livro"}
        </button>

        {editingBook && (
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancelEditing}
            disabled={isSubmitting}
          >
            ❌ Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default BookForm;
