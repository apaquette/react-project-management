import NewTask from "./NewTask";
import Button from "./Button"

export default function Tasks({tasks, onAdd, onDelete}){
    console.log(tasks);

    return <section>
        <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
        <NewTask onAdd={onAdd} />
        {tasks.length <= 0 && <p className="text-stone-800 my-4">This project does not have any tasks yet.</p>}
        {tasks.length > 0 && 
        <ul className="p-4 mt-8 rounded-md bg-stone-100">
            {tasks.map((task) => (
                <li 
                    key={task.id}
                    className="flex justify-between"
                >
                    <span>
                        {task.name}
                    </span>
                    <Button danger onClick={() => onDelete(task.id)}>Clear</Button>
                </li>
            ))}
        </ul>}
    </section>
}