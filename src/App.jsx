import React, { useState } from 'react';
import TodoList from './components/TodoList';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { TodosContext } from './contexts/todosContext';
import { v4 as uuidv4 } from 'uuid';

const theme = createTheme({
  palette: {
    primary: {
      main: "#d84315",
    }
  }
});

const initialTodos = [
  {
    id: uuidv4(),
    title: 'Realisation 1',
    details: "Création d'un site web responsive.",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: 'Realisation 2',
    details: "Application Android.",
    isCompleted: false,
  },
  {
    id: uuidv4(),
    title: 'Realisation 3',
    details: "Interface iOS.",
    isCompleted: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);
const theme = createTheme({
  palette: {
    primary: { main: "#d84315" }
  },
  transitions: {
    duration: {
      standard: 300,
    },
  },
});
  return (
    <ThemeProvider theme={theme}>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: '#191b1f',
      }}>
        <TodosContext.Provider value={{ todos, setTodos }}>
          <TodoList />
        </TodosContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;