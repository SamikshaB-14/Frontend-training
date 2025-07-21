import { createSlice, nanoid } from "@reduxjs/toolkit"; // nanoid is used to generate unique id.

const initialState = { // initial state for todo slice
    todos: [{id: 1, text : "Hello world"}]
}

export const todoSlice = createSlice({  // A function that accepts an initial state, an object full of reducer functions, and a "slice name", 
// and automatically generates action creators and action types that correspond to the reducers and state.
    
    name: "todo",
    initialState,
    reducers: {
        // reducer will have properties and function
        addTodo: (state, action) => { // state - current state/situation, action - value came 
            const todo = {
                id: nanoid(), 
                text : action.payload
            }
            state.todos.push(todo) // this will add/push in todo
        },
        removeTodo: (state, action) => { // this will remove a todo based on id
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        // Updates the text of a todo based on id
        updateTodo: (state, action) => {
            const { id, text } = action.payload; // geting id and new text from payload
            const todoToUpdate = state.todos.find((todo) => todo.id === id);
            if (todoToUpdate) {
                todoToUpdate.text = text; // setting the matched todo's text
            }
        },
    },
})


// exporting the actions for use in components as well as reducer for store use.
export const {addTodo, removeTodo, updateTodo} = todoSlice.actions

export default todoSlice.reducer;