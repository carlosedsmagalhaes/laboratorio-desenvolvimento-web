import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Provider } from 'react-redux'
import { store } from './store/store.ts'
/* import { addUser } from './store/userSlice.ts' */
/* import { addHabit, filteredHabits } from './store/habitSlice.ts'
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)

/* ;(window as any).store = store */
/* store.dispatch(addUser({ id: 1, name: 'Carlos' })); */

/* store.dispatch(addHabit({ id: 1, name: 'Academia', categoria: 'Saúde' }))
store.dispatch(addHabit({ id: 2, name: 'Estudar React', categoria: 'Estudo' }))
store.dispatch(filteredHabits('Saúde')) */

//store.getState() - Utilizar n o console para verificar o estado atualizado do Redux após a ação de adicionar um usuário.
