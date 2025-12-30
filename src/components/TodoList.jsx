import { useDispatch, useSelector } from "react-redux"
import { deleteTodo, toggleTodo } from "../redux/todoSlice"
import { toast } from "react-toastify"

const TodoList = () => {
   const dispatch=useDispatch()
   const todos=useSelector((state)=>state.todo.todos)
     
   const filter=useSelector((state)=>state.todo.filter)
    const filteredTodos=todos.filter((todo)=>{
    if(filter==='completed') return todo.completed
   
    if(filter==='pending') return !todo.completed
    return true
    })
    if(filteredTodos.length===0){
      return(
        <p className="text-center empty-box text-gray-400 mt-6">
          No tasks found!
        </p>
      )
    }
  
   
  return (

    <div>
      {filteredTodos.map((todo)=>{
      return( <div key={todo.id}
         className="bg-[#333333] w-120 px-5 py-4 mt-10 m-auto rounded-lg task-box flex  justify-between items-center">
          
          <div className="flex flex-col justify-center items-center ">
            <h3  onClick={() => dispatch(toggleTodo(todo.id))}
            className={`cursor-pointer task-text text-lg font-semibold ${todo.completed?'line-through text-gray-400':''}`}>{todo.text}</h3>
            
              {todo.description && (
              <p className="text-gray-400 task-desc text-sm">
                {todo.description}
              </p>
            )}
          </div>

          <button
            onClick={() =>{
               dispatch(deleteTodo(todo))
              toast.success('Task deleted successfully')}}
            className="text-red-400 delete-btn hover:text-red-600 transition"
          >
            <i className="ri-delete-bin-line"></i>
          </button>
          </div>
      )
   
      })}
    </div>
  )
}

export default TodoList