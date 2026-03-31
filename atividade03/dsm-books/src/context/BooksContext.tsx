import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import axios from 'axios';
import { Book } from '../type'; 

interface BooksContextType {
  books: Book[];
}

export const BooksContext = createContext<BooksContextType>({ books: [] });

export const useBooks = () => useContext(BooksContext);

type BooksProviderProps = { children: ReactNode };

export const BooksProvider: React.FC<BooksProviderProps> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    axios.get('/data/books.json')
      .then(response => setBooks(response.data))
      .catch(err => console.error("Erro ao carregar books.json", err));
  }, []);

  return (
    <BooksContext.Provider value={{ books }}>
      {children}
    </BooksContext.Provider>
  );
};