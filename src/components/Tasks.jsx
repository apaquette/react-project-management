import NewTask from "./NewTask";

export default function Tasks({tasks, onAddTask}){
    console.log(tasks);

    return <section>
        <h2 className="text-2xl font-bold text-stone-700 mb-4">Tasks</h2>
        <NewTask onAddTask={onAddTask} />
        {tasks.length <= 0 && <p className="text-stone-800 my-4">This project does not have any tasks yet.</p>}
        {tasks.length > 0 && 
        <ul>
            {tasks.map((task) => (
                <li>{task}</li>
            ))}
        </ul>}
    </section>
}