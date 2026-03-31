import { useBooks } from '../context/BooksContext';
import { Card, CardContent, Typography } from '@mui/material';

export default function BookList() {
  const { books } = useBooks();

  return (
    <div>
      {books.map((book, idx) => (
        <Card key={idx}>
          <CardContent>
            <Typography variant="h6">{book.title}</Typography>
            <Typography variant="body2">{book.author} -  {book.publisher}, ({book.year}) </Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}