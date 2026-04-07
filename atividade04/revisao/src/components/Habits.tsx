import { useSelector, useDispatch } from 'react-redux'
import { useState } from 'react'
import { addHabit, filteredHabits } from '../store/habitSlice'

export const Habit = () => {
    const habits = useSelector((state: any) => state.habits.filteredHabits);
    const dispatch = useDispatch();
    const [name, setName] = useState("");
    const [categoria, setCategoria] = useState("");

    const handleAddHabit = () => {
        if (!name || !categoria) {
            alert("Preencha todos os campos");
            return;
        }
        dispatch(addHabit({ id: habits.length + 1, name, categoria }));
        setName("");
        setCategoria("");
    }

    const handleFilterHabits = (categoria: string) => {
        dispatch(filteredHabits(categoria));
    }

    return (
        <div>
            <h2>Hábitos</h2>
            <input type="text" placeholder="Nome do hábito" value={name} onChange={(e) => setName(e.target.value)} />
            <input type="text" placeholder="Categoria do hábito" value={categoria} onChange={(e) => setCategoria(e.target.value)} />
            <button onClick={handleAddHabit}>Adicionar hábito</button>
            <select name="categoria" id="categoria" onChange={(e) => handleFilterHabits(e.target.value)}>
                <option value="">Todas as categorias</option>
                <option value="Saúde">Saúde</option>
                <option value="Estudo">Estudo</option>
                <option value="Lazer">Lazer</option>
            </select>
            <ul>
                {habits.map((habit: any) => (
                    <li key={habit.id}>{habit.name} - {habit.categoria}</li>
                ))}
            </ul>
        </div>
    );
};
