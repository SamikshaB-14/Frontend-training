import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../features/todo/todoSlice';

// The store is the single source of truth for all Redux state
// `todos` is the key for this slice in the global Redux state
export const store = configureStore({
  reducer: {
    todos: todoReducer, // 'todos' will be the name under which todoReducer's state is stored
  },
});
