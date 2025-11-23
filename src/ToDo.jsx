import React from 'react'
import { useState } from 'react'

function ToDo() {
    const [task, setTask] = useState([ "Sample Task 1", "sample Task 2", "sample Task 3", "sample Task 4"]);
    const [newTask, setNewTask] = useState('');
    const [bgColor, setBgColor] = useState('black');
    function handleInputChange(e) {
        setNewTask(e.target.value);
    }

    function addTask() {

      if(newTask.trim() !== "") {
        setTask(t =>[...t, newTask]);
      setNewTask("");

      }
      
    }

    function deleteTask(index) {
            const deleteTasks = task.filter((_, i) => i !== index);
            setTask(deleteTasks);
            // setTask(t => t.filter((_, i) => i !== index));

    }

    function editTask(index) {
    }

    function doneTask() {
       setBgColor(bgColor === 'black' ? 'lightblue' : 'black');
    }

  return (
    <div className='todo-list'>
        <h1> To-Do-List</h1>

        <div>
            <input type='text' placeholder='enter a task' 
                   value={newTask} onChange={handleInputChange} />
            <button className='btn btn-primary'
                    onClick={addTask}>Add Task</button>
        </div>

        <ol>
            {task.map((task, index) => 
            <li key={index} style={{ bgColor: bgColor }}>
                  <span className='text'>{task}</span>
                  <button 
                      className='btn btn-sm btn-danger'
                      onClick={() => deleteTask(index)}>
                      Delete
                  </button>
                  <button 
                      className='btn btn-sm btn-success'
                      onClick={() => editTask(index)}>
                      Edit
                  </button>
                  <button 
                      className='btn btn-sm btn-warning'
                      onClick={() => doneTask()}>
                      Done
                  </button>
               </li>
            )}
        </ol>
    </div>
  )
}

export default ToDo