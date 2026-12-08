import { useRef } from "react";
import Input from "./Input";
import Modal from "./Modal";

export default function NewProject({ onAdd, onCancel }) {
    const title = useRef();
    const description = useRef();
    const dueDate = useRef();
    const modal = useRef();

    function handleSave() {
        const enteredTitle = title.current.value;
        const enteredDescription = description.current.value;
        const enteredDueDate = dueDate.current.value;

        if(enteredTitle.trim() === '' || enteredDescription.trim() === '' || enteredDueDate.trim() === '') {
            modal.current.open();
            return;
        }

        onAdd({
            title: enteredTitle,
            description: enteredDescription,
            dueDate: enteredDueDate,
            tasks: []
        })
    }

    return <>
    <Modal ref={modal} buttonCaption="Dismiss">
        <h2 className='text-xl font-bold text-stone-700 mt-4 my-4'>Invalid Input</h2>
        <p className='text-stone-600 mb-4'> Please fill in all fields.</p>
    </Modal>
    <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
            <li><button className="text-stone-800 hover:text-stone-950" onClick={onCancel}>Cancel</button></li>
            <li><button 
                    className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950" 
                    onClick={handleSave}>
                        Save
                </button>
            </li>
        </menu>
        <div>
            <Input type="text" label="Title" ref={title} />
            <Input label="Description" textarea ref={description} />
            <Input type="date" label="Due Date"  ref={dueDate} />
        </div>
    </div>
    </>
}