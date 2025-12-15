// javascript
import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  todos: [
    {
      id: 1,
      title: 'Title',
      description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis elementum odio. Mauris blandit nisi ligula, sit amet iaculis velit feugiat eget.',
      status: 'true',
    },
    {
      id: 2,
      title: 'Title',
      description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis elementum odio. Mauris blandit nisi ligula, sit amet iaculis velit feugiat eget.',
      status: 'false',
    },
    {
      id: 3,
      title: 'Title',
      description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis elementum odio. Mauris blandit nisi ligula, sit amet iaculis velit feugiat eget.',
      status: 'false',
    },
    {
      id: 4,
      title: 'Title',
      description:
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus quis elementum odio. Mauris blandit nisi ligula, sit amet iaculis velit feugiat eget.',
      status: 'true',
    },
  ],
  loading: false,
  error: null,
  status: 'all',
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push(action.payload)
    },
    editTodo: (state, action) => {
      state.todos = state.todos.map(todo =>
          todo.id === action.payload.id ? action.payload : todo
      )
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter(todo => todo.id !== action.payload.id)
    },
    setFilter: (state, action) => {
      // allowed values: 'all' | 'true' | 'false'
      const next = action.payload
      if (next === 'all' || next === 'true' || next === 'false') {
        state.status = next
      }
    },
  },
})

export const { addTodo, editTodo, deleteTodo, setFilter } = todoSlice.actions
export default todoSlice.reducer
