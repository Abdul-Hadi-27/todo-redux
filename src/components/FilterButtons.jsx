import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from '../redux/todoSlice'

const FilterButtons = () => {
  const dispatch=useDispatch()
   const currentFilter = useSelector((state) => state.todo.filter)
   const isActive=(filterType)=>{
    return currentFilter===filterType
    
   }
  return (
    <div className='flex justify-center filter-box items-center mt-8 '>
      <div className='bg-[#333333] px-6 filter-box-two rounded-lg w-fit h-12 flex  '>
        <div className='w-full flex gap-x-15 py-2'>
         <button
            onClick={() => dispatch(setFilter('all'))}
            className={`px-5 rounded cursor-pointer all-btn transition
              ${isActive('all') ? 'bg-zinc-700' : 'hover:bg-gray-600'}
            `}
          >
            All
          </button>
          <button
            onClick={() => dispatch(setFilter('pending'))}
            className={`px-5 rounded pending-btn cursor-pointer transition
              ${isActive('pending') ? 'bg-zinc-700' : 'hover:bg-gray-600'}
            `}
          >
            Pending
          </button>

          <button
            onClick={() => dispatch(setFilter('completed'))}
            className={`px-5 rounded  completed-btn cursor-pointer transition
              ${isActive('completed') ? 'bg-zinc-700' : 'hover:bg-gray-600'}
            `}
          >
            Completed
          </button>
        </div>
      </div>
    </div>
  )
}

export default FilterButtons