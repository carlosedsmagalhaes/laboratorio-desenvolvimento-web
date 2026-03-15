import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'
import type { RootState } from '../../store/store'
import type { Habit } from '../../types/habit'

interface HabitsState {
  items: Habit[]
  filterCategory: string
}

interface AddHabitPayload {
  name: string
  category?: string
}

interface EditHabitPayload {
  id: string
  name: string
  category?: string
}

const initialState: HabitsState = {
  items: [],
  filterCategory: 'all',
}

const habitsSlice = createSlice({
  name: 'habits',
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<AddHabitPayload>) => {
      const newHabit: Habit = {
        id: nanoid(),
        name: action.payload.name.trim(),
        category: action.payload.category?.trim() || 'Sem categoria',
        completed: false,
      }

      state.items.push(newHabit)
    },
    editHabit: (state, action: PayloadAction<EditHabitPayload>) => {
      const habit = state.items.find((item) => item.id === action.payload.id)
      if (!habit) {
        return
      }

      habit.name = action.payload.name.trim()
      habit.category = action.payload.category?.trim() || 'Sem categoria'
    },
    deleteHabit: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    toggleHabitCompleted: (state, action: PayloadAction<string>) => {
      const habit = state.items.find((item) => item.id === action.payload)
      if (!habit) {
        return
      }

      habit.completed = !habit.completed
    },
    clearCompleted: (state) => {
      state.items = state.items.filter((item) => !item.completed)
    },
    setFilterCategory: (state, action: PayloadAction<string>) => {
      state.filterCategory = action.payload
    },
  },
})

export const {
  addHabit,
  editHabit,
  deleteHabit,
  toggleHabitCompleted,
  clearCompleted,
  setFilterCategory,
} = habitsSlice.actions

export const selectHabits = (state: RootState) => state.habits.items
export const selectFilterCategory = (state: RootState) => state.habits.filterCategory
export const selectCategories = (state: RootState) => {
  const categories = new Set(state.habits.items.map((item) => item.category))
  return Array.from(categories).sort((a, b) => a.localeCompare(b))
}
export const selectFilteredHabits = (state: RootState) => {
  const { items, filterCategory } = state.habits

  if (filterCategory === 'all') {
    return items
  }

  return items.filter((item) => item.category === filterCategory)
}

export default habitsSlice.reducer
