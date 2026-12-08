import Button from "./Button";
import { useState, useRef } from "react";
import Modal from "./Modal";

export default function NewTask({onAdd}){
    const modal = useRef();
    const [enteredTask, setEnteredTask] = useState('');

    function handleChange(event){
        setEnteredTask(event.target.value);
    }

    function handleAddTask(){
        if(enteredTask.trim() === ''){
            modal.current.open();
            return;
        }
        onAdd(enteredTask);
        setEnteredTask('');
    }

    return <>
        <Modal ref={modal} buttonCaption="Dismiss">
            <h2 className='text-xl font-bold text-stone-700 mt-4 my-4'>Invalid Input</h2>
            <p className='text-stone-600 mb-4'> Please provide a task name.</p>
        </Modal>
        <div className="flex items-center gap-4">
            <input 
                type="text" 
                className="w-64 px-2 py-1 rounded-sm bg-stone-200" 
                onChange={handleChange}
                value={enteredTask}
            />
            <Button onClick={handleAddTask}>Add Task</Button>
        </div>
    </>
}