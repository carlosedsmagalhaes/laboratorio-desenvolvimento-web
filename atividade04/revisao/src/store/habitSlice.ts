import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface Habit {
  id: number;
  name: string;
  categoria: string;
}

interface HabitState {
  habits: Habit[];
  filteredHabits: Habit[];
}

const initialState: HabitState = {
  habits: [],
  filteredHabits: [],
};

const habitSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    addHabit: (state, action: PayloadAction<Habit>) => {
      state.habits.push(action.payload);
      state.filteredHabits = state.habits;
    },
    removeHabit: (state, action: PayloadAction<number>) => {
      state.habits = state.habits.filter(
        (habit) => habit.id !== action.payload,
      );
      state.filteredHabits = state.habits;
    },
    filteredHabits: (state, action: PayloadAction<string>) => {
      if (!action.payload) {
        state.filteredHabits = state.habits;
      } else {
        state.filteredHabits = state.habits.filter(
          (habit) => habit.categoria === action.payload,
        );
      }
    },
  },
});

export const { addHabit, removeHabit, filteredHabits } = habitSlice.actions;
export default habitSlice.reducer;
