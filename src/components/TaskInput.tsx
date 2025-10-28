import React from 'react';

interface TaskInputProps {
  onAddTask: (task: string) => void
}
function TaskInput ({onAddTask}: TaskInputProps) {
  const [task, setTask] = React.useState('');
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTask(e.target.value)
  };

  const handleAddTask = () => {
    if (task) {
      onAddTask(task)
      setTask('')
    }
  }

  const handleEnterBtn = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddTask();
    }
  }
return (
  <div className="flex space-x-2">
    <input
      type="text"
      placeholder="Enter task description..."
      value={task}
      onChange={handleInputChange}
      onKeyDown={handleEnterBtn}
      className="flex-1 bg-black border border-green-400 text-green-400 p-2 font-mono focus:outline-none focus:border-cyan-400"
    />
    <button
      onClick={handleAddTask}
      className="px-4 py-2 bg-green-600 text-black font-bold hover:bg-green-500 transition-colors"
    >
      ADD TASK
    </button>
  </div>
)
}
export default TaskInput;
