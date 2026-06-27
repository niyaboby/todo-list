import Input from './Input.jsx'
import Card from './Card.jsx'
import { useEffect, useState } from 'react'
import { Await } from 'react-router-dom';

const initialTask = [
  { text: "My First Task", id: 0 },
  { text: "My Second Task", id: 1 },
  { text: "My Third Task", id: 2 },
]

const Task = () => {

  const [TaskList, setTaskList] = useState(initialTask);

  const handleNewTask = async (newTask) => {
    const body = {
      task_id: newTask.id,
      task_name: newTask.text,
    };
    await fetch("http://localhost:8010",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
    await handleGetTasks();
  };

  const handleDelete = async (id) => {
    await fetch("http://localhost:8010/" + id, {
      method: "DELETE"
    });
    await handleGetTasks();

   };
  const handleGetTasks = async () => {
    const response = await fetch("http://localhost:8010");
    const data = await response.json();
    setTaskList(data.map((item) => ({
      id: item.task_id,
      text: item.task_name,


    }))
    );
    console.log(data);
  };
  useEffect(() => {
    handleGetTasks();


  }, []);

  return (

    <>
      <header>My Todo List</header>
      <div id='tasks'>
        <Input onAddTask={handleNewTask} />
        {
          TaskList.map((task) => {
            return (
              <Card key={task.id} props={task} onDelete={handleDelete} />
            );
          })}

      </div>
    </> <///fragmrent
  )




}


export default Task
