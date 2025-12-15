import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { editTodo } from '../JS/store/slice/todoSlice'

export default function EditTodo({ todo }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description)
  const [isDone, setIsDone] = useState(todo.status)
  const dispatch = useDispatch()

  const handleEditClick = e => {
    e.preventDefault()

    dispatch(
      editTodo({
        id: todo.id,
        title,
        description,
        isDone,
      })
    )
    setIsEditing(!isEditing)
  }

  return (
    <>
      <button
        onClick={() => setIsEditing(!isEditing)}
        className="bg-blue-500 border border-transparent rounded px-4 py-1  text-slate-100 font-semibold hover:text-blue-500 hover:border-blue-500 hover:bg-white"
      >
        Edit
      </button>
      {isEditing && (
        // modal
        <div className="fixed inset-0 flex items-center justify-center bg-blue-50 bg-opacity-50">
          <form className="bg-white rounded-lg p-4 flex flex-col gap-y-3">
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="border border-slate-600 rounded-sm px-5 py-2"
              type="text"
              placeholder="Add Task title"
            />
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="border border-slate-600 rounded-sm px-5 py-2"
              name="description"
              id="description"
              cols="30"
              rows="5"
            ></textarea>
            <select
              value={isDone}
              onChange={e => setIsDone(e.target.value)}
              className="border border-slate-600 rounded-sm px-5 py-2"
            >
              <option value="false">ToDo</option>
              <option value="true">Completed</option>
            </select>
            <div className="flex gap-x-3">
              <button
                onClick={handleEditClick}
                className="bg-blue-500 border border-transparent rounded px-4 py-1  text-slate-100 font-semibold hover:text-blue-500 hover:border-blue-500 hover:bg-white flex-1"
              >
                Submit
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-red-500 border border-transparent rounded px-4 py-1  text-slate-100 font-semibold hover:text-red-500 hover:border-red-500 hover:bg-white flex-1"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
