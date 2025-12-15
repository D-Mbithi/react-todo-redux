import { useSelector } from 'react-redux'
import DeleteTodo from './DeleteTodo.jsx'
import EditTodo from './EditTodo.jsx'

function TodoList() {
  const todos = useSelector(state => state.todos.todos)
  const loading = useSelector(state => state.todos.loading)
  const error = useSelector(state => state.todos.error)
  const filterStatus = useSelector(state => state.todos.status)

  const visibleTodos =
    filterStatus === 'all'
      ? todos
      : todos.filter(t => String(t.status) === String(filterStatus))

  if (loading) return <p>Todos loading...</p>
  if (error) return <p>There are errors: {error}</p>

  return (
    <>
      <div className="mx-auto max-w-6xl py-5 space-y-3">
        <ul>
          {visibleTodos.map(todo => (
            <li key={todo.id}>
              <div className="border-b border-gray-200 bg-white px-4 py-5 sm:px-6 shadow-sm rounded flex gap-5 justify-between">
                <div className="space-y-2">
                  <h3 className="text-3xl capitalize text-slate-700">{todo.title}</h3>
                  <p className="text-slate-600 text-sm">{todo.description}</p>
                  <p className="text-slate-500 text-sm">
                    Status:{' '}
                    <span
                      className={
                        todo.status === 'false'
                          ? 'text-blue-500 capitalize underline italic'
                          : 'text-green-500 capitalize underline italic'
                      }
                    >
                      {todo.status === 'false' ? 'ToDo' : 'Completed'}
                    </span>
                  </p>
                </div>
                <div className="w-1/5 flex justify-end items-center gap-2">
                  <EditTodo todo={todo} />
                  <DeleteTodo todo={todo} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default TodoList
