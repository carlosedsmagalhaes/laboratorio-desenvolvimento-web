import React, { useState } from "react"; 
import { useBooks } from "../context/BooksContext"; 
import { MenuItem, Select, Typography, Box, FormControl, InputLabel } from "@mui/material"; 

export default function CourseFilter() { 
  const { books } = useBooks(); 

  const [selectedCourse, setSelectedCourse] = useState(""); 
  const [selectedSemester, setSelectedSemester] = useState<string>("");

  const courses = [...new Set(books.map(book => book.course))]; 
  const semesters = [...new Set(books.map(book => book.semester))].sort((a, b) => a - b);

  const filteredBooks = books.filter((book) => {
    const matchCourse = selectedCourse === "" || book.course === selectedCourse;
    const matchSemester = selectedSemester === "" || selectedSemester === "" 
      || book.semester === Number(selectedSemester);
    return matchCourse && matchSemester;
  });

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>Filtrar por Disciplina e Semestre</Typography> 

      <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
        <FormControl fullWidth>
          <InputLabel>Disciplina</InputLabel>
          <Select
            value={selectedCourse}
            label="Disciplina"
            onChange={(e) => setSelectedCourse(e.target.value)}
          >
            <MenuItem value="">Todas as Disciplinas</MenuItem>
            {courses.map((course) => (
              <MenuItem key={course} value={course}>{course}</MenuItem> 
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel>Semestre</InputLabel>
          <Select
            value={selectedSemester}
            label="Semestre"
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            <MenuItem value="">Todos os Semestres</MenuItem>
            {semesters.map((sem) => (
              <MenuItem key={sem} value={String(sem)}>{sem}º Semestre</MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Box>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book, idx) => (
            <Typography key={idx} sx={{ mb: 1, p: 1, borderBottom: '1px solid #ddd' }}>  
              <strong>{book.title}</strong> - {book.course} ({book.semester}º Semestre)  
            </Typography> 
          ))
        ) : (
          <Typography>Nenhum livro encontrado para os filtros selecionados.</Typography>
        )}
      </Box>
    </Box>
  );
}