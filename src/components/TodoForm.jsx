import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../JS/store/slice/todoSlice'

function TodoForm() {
  const [adding, setAdding] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [isDone, setIsDone] = useState('false')

  const dispatch = useDispatch()

  const handleSubmit = e => {
    e.preventDefault()
    // Handle form submission logic here
    const newTodo = {
      id: Date.now(),
      title,
      description,
      isDone,
    }
    dispatch(addTodo(newTodo))

    // Reset form fields
    setTitle('')
    setDescription('')
    setAdding(!adding)
  }

  return (
    <>
      <div className="flex justify-end">
        <button
          onClick={() => setAdding(!adding)}
          className="bg-blue-500 border border-transparent rounded px-4 py-1  text-slate-100 font-semibold hover:text-blue-500 hover:border-blue-500 hover:bg-white"
        >
          Add Task
        </button>
      </div>
      {adding && (
        <div className="bg-white rounded-lg shadow py-10">
          <form className="flex flex-col gap-2 w-3/5 space-y-3 mx-auto" onSubmit={handleSubmit}>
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
              value={setIsDone}
              onChange={e => setIsDone(e.target.value)}
              className="border border-slate-600 rounded-sm px-5 py-2"
            >
              <option value="false">ToDo</option>
              <option value="true">Completed</option>
            </select>
            <button className="bg-cyan-700 text-slate-100 rounded-lg py-3" type="submit">
              Add
            </button>
          </form>
        </div>
      )}
    </>
  )
}

export default TodoForm
