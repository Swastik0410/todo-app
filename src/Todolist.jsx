import React, { useState } from 'react'

const Todolist = () => {
  const [tasks, setTasks] = useState(['Have Breakfast','Take a shower','Study']);
  const [newTask, setNewTasks] = useState("");

  function handleInputChange(event){
    setNewTasks(event.target.value);
  }

  function addTask(){
    if(newTask.trim() !== ""){   // prevent empty tasks
      setTasks(t => [...t, newTask]);
      setNewTasks("");
    }
  }

  function deleteTask(index){
    setTasks(tasks.filter((_, i) => i !== index));
  }

  function moveTaskUp(index){
    if(index === 0) return; // can't move first item up
    const updatedTasks = [...tasks];
    [updatedTasks[index-1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index-1]];
    setTasks(updatedTasks);
  }

  function moveTaskDown(index){
    if(index === tasks.length-1) return; // can't move last item down
    const updatedTasks = [...tasks];
    [updatedTasks[index+1], updatedTasks[index]] = [updatedTasks[index], updatedTasks[index+1]];
    setTasks(updatedTasks);
  }

  return (
    <div className='To-Do-List'>
      <h1>To-Do List</h1>
      <div>
        <input 
          type="text" 
          placeholder='Enter a task ...' 
          value={newTask} 
          onChange={handleInputChange}
        />
        <button className='add-btn' onClick={addTask}>
          Add
        </button>
      </div>
      <ol>
        {tasks.map((task,index)=>
          <li key={index}>
            <span className='text'>{task}</span>
            <button className='delete-btn' onClick={()=>deleteTask(index)}>Delete</button>
            <button className='move-btn' onClick={()=>moveTaskUp(index)}>Up</button>
            <button className='move-btn' onClick={()=>moveTaskDown(index)}>Down</button>
          </li>
        )}
      </ol>
    </div>
  )
}

export default Todolist
