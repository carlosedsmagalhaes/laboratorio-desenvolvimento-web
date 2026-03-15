import { useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import {
  addHabit,
  clearCompleted,
  deleteHabit,
  editHabit,
  selectCategories,
  selectFilterCategory,
  selectFilteredHabits,
  selectHabits,
  setFilterCategory,
  toggleHabitCompleted,
} from './features/habits/habitsSlice'
import { useAppDispatch, useAppSelector } from './store/hooks'

function App() {
  const dispatch = useAppDispatch()
  const habits = useAppSelector(selectHabits)
  const filteredHabits = useAppSelector(selectFilteredHabits)
  const categories = useAppSelector(selectCategories)
  const filterCategory = useAppSelector(selectFilterCategory)

  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [nameError, setNameError] = useState('')

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState('')
  const [editCategory, setEditCategory] = useState('')
  const [editNameError, setEditNameError] = useState('')

  const completedCount = useMemo(
    () => habits.filter((habit) => habit.completed).length,
    [habits],
  )

  const handleAddHabit = () => {
    const trimmedName = name.trim()
    if (!trimmedName) {
      setNameError('Nome do hábito e obrigatório.')
      return
    }

    dispatch(addHabit({ name: trimmedName, category }))
    setName('')
    setCategory('')
    setNameError('')
  }

  const openEditDialog = (id: string, currentName: string, currentCategory: string) => {
    setEditingId(id)
    setEditName(currentName)
    setEditCategory(currentCategory === 'Sem categoria' ? '' : currentCategory)
    setEditNameError('')
  }

  const handleEditHabit = () => {
    if (!editingId) {
      return
    }

    const trimmedName = editName.trim()
    if (!trimmedName) {
      setEditNameError('Nome do hábito e obrigatório.')
      return
    }

    dispatch(editHabit({ id: editingId, name: trimmedName, category: editCategory }))
    setEditingId(null)
    setEditName('')
    setEditCategory('')
    setEditNameError('')
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: 4,
        background:
          'linear-gradient(160deg, #f4efe6 0%, #dbe7f0 45%, #e8f5e1 100%)',
      }}
    >
      <Container maxWidth="md">
        <Card elevation={6} sx={{ borderRadius: 4 }}>
          <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
            <Stack spacing={3}>
              <Box>
                <Typography variant="h4" fontWeight={700} gutterBottom>
                  Controle de hábitos diários
                </Typography>
              </Box>

              <Grid container spacing={2} alignItems="center">
                <Grid size={{ xs: 12, sm: 5 }}>
                  <TextField
                    fullWidth
                    required
                    label="Nome do hábito"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value)
                      if (nameError) {
                        setNameError('')
                      }
                    }}
                    error={Boolean(nameError)}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                  <TextField
                    fullWidth
                    label="Categoria (opcional)"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                    placeholder="Saúde, estudo, lazer"
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 3 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    sx={{ height: 56 }}
                    onClick={handleAddHabit}
                  >
                    Adicionar
                  </Button>
                </Grid>
              </Grid>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                justifyContent="space-between"
                alignItems={{ xs: 'stretch', sm: 'center' }}
              >
                <FormControl sx={{ minWidth: { xs: '100%', sm: 260 } }}>
                  <InputLabel id="category-filter-label">Filtrar por categoria</InputLabel>
                  <Select
                    labelId="category-filter-label"
                    value={filterCategory}
                    label="Filtrar por categoria"
                    onChange={(event) => dispatch(setFilterCategory(event.target.value))}
                  >
                    <MenuItem value="all">Todas</MenuItem>
                    {categories.map((itemCategory) => (
                      <MenuItem key={itemCategory} value={itemCategory}>
                        {itemCategory}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Chip
                    color="success"
                    variant="outlined"
                    label={`Concluidos: ${completedCount}`}
                  />
                  <Button
                    color="error"
                    variant="outlined"
                    disabled={completedCount === 0}
                    onClick={() => dispatch(clearCompleted())}
                  >
                    Limpar concluídos
                  </Button>
                </Stack>
              </Stack>

              <Divider />

              <Stack spacing={1.5}>
                {filteredHabits.length === 0 ? (
                  <Alert severity="info">Nenhum hábito encontrado para o filtro selecionado.</Alert>
                ) : (
                  filteredHabits.map((habit) => (
                    <Card
                      key={habit.id}
                      variant="outlined"
                      sx={{
                        borderRadius: 3,
                        bgcolor: habit.completed ? 'success.50' : 'background.paper',
                      }}
                    >
                      <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Stack
                          direction={{ xs: 'column', sm: 'row' }}
                          justifyContent="space-between"
                          alignItems={{ xs: 'flex-start', sm: 'center' }}
                          spacing={1}
                        >
                          <Stack direction="row" alignItems="center" spacing={1}>
                            <Checkbox
                              checked={habit.completed}
                              onChange={() => dispatch(toggleHabitCompleted(habit.id))}
                            />
                            <Box>
                              <Typography
                                fontWeight={600}
                                sx={{
                                  textDecoration: habit.completed ? 'line-through' : 'none',
                                  opacity: habit.completed ? 0.7 : 1,
                                }}
                              >
                                {habit.name}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                Categoria: {habit.category}
                              </Typography>
                            </Box>
                          </Stack>

                          <Stack direction="row" spacing={1}>
                            <IconButton
                              color="primary"
                              onClick={() => openEditDialog(habit.id, habit.name, habit.category)}
                            >
                              <EditIcon />
                            </IconButton>
                            <IconButton
                              color="error"
                              onClick={() => dispatch(deleteHabit(habit.id))}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Stack>
                        </Stack>
                      </CardContent>
                    </Card>
                  ))
                )}
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Container>

      <Dialog open={Boolean(editingId)} onClose={() => setEditingId(null)} fullWidth maxWidth="sm">
        <DialogTitle>Editar habito</DialogTitle>
        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              required
              label="Nome do habito"
              value={editName}
              onChange={(event) => {
                setEditName(event.target.value)
                if (editNameError) {
                  setEditNameError('')
                }
              }}
              error={Boolean(editNameError)}
              helperText={editNameError}
            />
            <TextField
              label="Categoria (opcional)"
              value={editCategory}
              onChange={(event) => setEditCategory(event.target.value)}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditingId(null)}>Cancelar</Button>
          <Button variant="contained" onClick={handleEditHabit}>
            Salvar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default App
