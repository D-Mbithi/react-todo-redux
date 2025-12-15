import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from './JS/store/slice/todoSlice'
import TodoForm from './components/TodoForm.jsx'
import TodoList from './components/TodoList'

function App() {
  const dispatch = useDispatch()
  const currentFilter = useSelector(state => state.todos.status)

  const handleFilter = value => () => dispatch(setFilter(value))

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 bg-gray-50 h-screen overflow-y-auto">
      <div className="mx-auto max-w-6xl py-5 space-y-3">
        <div className="border-b border-gray-200 bg-white px-4 py-5 sm:px-6 shadow rounded">
          <div className="-mt-2 -ml-4-ml-4 flex flex-wrap items-center justify-between sm:flex-nowrap px-5">
            <h3 className="text-4xl font-semibold text-gray-900">Task Listing</h3>
          </div>
        </div>
        <section className="bg-white px-4 py-5 sm:px-6 shadow rounded-lg">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-slate-700 font-semibold mr-2">Filter:</span>
              <button
                onClick={handleFilter('all')}
                className={`border rounded px-3 py-1 text-sm ${
                  currentFilter === 'all'
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'text-blue-500 border-blue-500 hover:bg-blue-50'
                }`}
              >
                All
              </button>
              <button
                onClick={handleFilter('false')}
                className={`border rounded px-3 py-1 text-sm ${
                  currentFilter === 'false'
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'text-blue-500 border-blue-500 hover:bg-blue-50'
                }`}
              >
                ToDo
              </button>
              <button
                onClick={handleFilter('true')}
                className={`border rounded px-3 py-1 text-sm ${
                  currentFilter === 'true'
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'text-blue-500 border-blue-500 hover:bg-blue-50'
                }`}
              >
                Completed
              </button>
            </div>
            <TodoForm />
          </div>
          <TodoList />
        </section>
      </div>
    </div>
  )
}

export default App
