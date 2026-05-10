// import React, { useEffect, useState } from 'react'
// import Taskform from './compents/Taskform'
// import TaskList from './compents/TaskList'
// import ProgressTracker from './compents/ProgressTracker'

// export default function App() {
//   const[tasks, settasks] = useState([]);

//   useEffect(() => {
//     localStorage.setItem('tasks', JSON.stringify(tasks))
//   });

//   //add task
//   const addtask = (task) => {
//     settasks([...tasks, task]);
//   }
//   //updated task(complete/undo)
//     const updateTask = (updatedTask, index) => {
//     const newtask = [...tasks];
//     newtask[index] = updatedTask;
//     settasks(newtask);
//   }
//   //delete task
//   const deleteTask = (index) => {
//     settasks(tasks.filter((_, i) => i != index ))
//   }
//    const clearTasks = () => {
//     setTasks([]);
//   }


//   return (
//     <div>
//       <h1>TaskHub</h1>
//       <p><i>your friendly Taskhub</i></p>

//       <Taskform addtask = {addtask}/>

//       <TaskList 
//       tasks = {tasks}
//       updateTask = {updateTask} 
//       deleteTask = {deleteTask}/>
//       <ProgressTracker tasks = {tasks}/>

      
//     {tasks.length>0 && 
//     (<button onClick= {clearTasks} className='clear-btn'> Clear All Tasks</button>)}
//       {/* <button onClick={clearTasks}>Clear all Tasks</button> */}
//     </div>
//   )
// }
import React, { useEffect, useState } from 'react'
import Taskform from './compents/Taskform'
import TaskList from './compents/TaskList'
import ProgressTracker from './compents/ProgressTracker'

export default function App() {
  const [tasks, settasks] = useState([]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Add Task
  const addtask = (task) => {
    settasks([...tasks, task]);
  };

  // Update Task
  const updateTask = (updatedTask, index) => {
    const newtask = [...tasks];
    newtask[index] = updatedTask;
    settasks(newtask);
  };

  // Delete Task
  const deleteTask = (index) => {
    settasks(tasks.filter((_, i) => i !== index));
  };

  // Clear All Tasks
  const clearTasks = () => {
    settasks([]);
  };

  return (
    <div className="container">
      <h1>TaskHub</h1>
      <p><i>Your Friendly TaskHub</i></p>

      <Taskform addtask={addtask} />

      <TaskList
        tasks={tasks}
        updateTask={updateTask}
        deleteTask={deleteTask}
      />

      <ProgressTracker tasks={tasks} />

      {tasks.length > 0 && (
        <button onClick={clearTasks} className='clear-btn'>
          Clear All Tasks
        </button>
      )}
    </div>
  );
}