import './App.css';
import TodoList from './TodoList';
import {TodoContext} from './TodoContext';
import { useState } from 'react';

import { createTheme } from '@mui/material/styles';
import { ThemeProvider } from '@mui/material/styles';
import SnackProvider from './SnackBarContext';
let todos = [];

function App() {
  
 const theme = createTheme({
  palette: {
    primary: {
      main: "#ff0707", // الأزرق
    },

  },
});



  let [Alltodos,setAllTodos] = useState(todos);

  return (
      <ThemeProvider theme={theme}>
    <SnackProvider >
    <div className="App">

        <TodoContext.Provider value={{Alltodos,setAllTodos} }>
        <TodoList />
    </TodoContext.Provider>
      </div>
      </SnackProvider>
      </ThemeProvider>
  );
}

export default App;
