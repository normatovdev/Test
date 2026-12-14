import React from 'react'

const TodoItem = ({ task, onToggle, onDelete }) => {
  return (
    <div className='flex justify-start items-center gap-2'>
      <button onClick={() => onToggle(task.id)}>
        {task.completed ? '🔙' : '✅'}
      </button>

      <p className={task.completed ? 'line-through text-gray-400' : ''}>
        {task.title}
      </p>

      <button onClick={() => onDelete(task.id)}>
        ❌
      </button>
    </div>
  )
}

export default TodoItem
