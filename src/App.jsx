import React from 'react'
import TodoInput from './components/TodoInput'
import FilterButtons from './components/FilterButtons'
import TodoList from './components/TodoList'
import TodoStats from './components/TodoStats'

const App = () => {
  return (
    <div className='min-h-screen w-screen overflow-x-hidden bg-[#292929]'>
      <TodoInput/>
      <FilterButtons/>
      <TodoStats/>
      <TodoList/>
      
      
    </div>
    
  )
}

export default App