import { useState } from "react"

const Input = ({ onAddTask }) => {
    const [newTask, setNewTask] = useState("")

    const isValid = newTask.trim().length > 3;

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!isValid) return;

        const value = {
            text: newTask.trim(),
            id: Math.random()
        };
        onAddTask(value);
        setNewTask("");
    }

    return ( 
        <>
            Typed:{newTask}
            <form id="add task" onSubmit={handleSubmit}>
                <input className='task-input'
                    value={newTask}
                    placeholder="Add new task here"
                    onChange={(event) => { setNewTask(event.target.value) }} />
                <button className='add-task-button'
                    type="submit"
                    disabled={!isValid}>
                    Add Task
                </button>
            </form>
        </>
    )
}

export default Input