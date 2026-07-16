import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const BooksContext = createContext();

export function BooksProvider({ children }) {
  const [books, setBooks] = useState([]);
const API_URL = 'http://localhost:3000/books';
  const fetchBooks = async () => {
    try {
      const response = await axios.get(API_URL);
      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const createBook = async (bookData) => {
    try {
      const response = await axios.post(API_URL, bookData);
      setBooks((prev) => [...prev, response.data]);
    } catch (error) {
      console.error("Error creating book:", error);
    }
  };

  const updateBook = async (id, updatedData) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedData);
      setBooks((prev) =>
        prev.map((book) => (book._id === id || book.id === id ? response.data : book))
      );
    } catch (error) {
      console.error("Error updating book:", error);
    }
  };

  const deleteBook = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setBooks((prev) => prev.filter((book) => book._id !== id && book.id !== id));
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  return (
    <BooksContext.Provider value={{ books, createBook, updateBook, deleteBook }}>
      {children}
    </BooksContext.Provider>
  );
}

export function useBooks() {
  return useContext(BooksContext);
}
