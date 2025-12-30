import { useSelector } from "react-redux"

const TodoStats = () => {
     const todos=useSelector((state)=>state.todo.todos)
    const pending = todos.filter(t => !t.completed).length
  const completed = todos.filter(t => t.completed).length
  return (
    <div>
        {todos.length>0? <div className="flex  justify-center text-gray-400 mb-2 mt-4 text-lg px-2 gap-x-5 stats-btn ">
              <p>Pending: <span className="font-semibold">{pending}</span></p>
              <p>Completed: <span className="font-semibold">{completed}</span></p></div>:''}
            
    </div>
  )
}

export default TodoStats