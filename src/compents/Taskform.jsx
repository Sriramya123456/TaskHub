import React, { useState }from 'react'

export default function Taskform({addtask}) {
    const[task, settask] = useState('');
    const[priority, setpriority] = useState('medium');
    const[category, setcategory] = useState('general');


    const handlesubmit = (e) => {
        e.preventDefault();//refersh
        addtask({text: task, priority, category, completed: false});
        //reset
        settask('');
        setpriority('medium');
        setcategory('general');
    }

  return (
    <form onSubmit={handlesubmit} className='Task-form'>
        <div id='inp'>
            <input type='text' placeholder='Enter the task' onChange={(e) => settask(e.target.value)} value={task}/>
            <button type='submit'>Add Task</button>
           {/*} <h2>{task} {priority} {category}</h2> */}
        </div>
        
        <div id='btns'>
            <select value={priority} onChange={(e) => setpriority(e.target.value)}>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
            </select>

            <select value={category} onChange={(e) => setcategory(e.target.value)}>
                <option value="general">general</option>
                <option value="work">Work</option>
                <option value="personal">Personal</option>
            </select>
        </div>
    </form>
  )
}
