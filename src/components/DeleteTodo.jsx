import { useDispatch } from 'react-redux'
import { deleteTodo } from '../JS/store/slice/todoSlice'

export default function DeleteTodo({ todo }) {
  const dispatch = useDispatch()

  const handleDelete = e => {
    e.preventDefault()
    dispatch(deleteTodo(todo))
  }

  return (
    <>
      <button
        onClick={handleDelete}
        className="bg-red-500 border border-transparent rounded px-4 py-1  text-slate-100 font-semibold hover:text-red-500 hover:border-red-500 hover:bg-white"
      >
        Delete
      </button>
    </>
  )
}
