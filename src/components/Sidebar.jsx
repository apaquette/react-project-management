import Button from "./Button";

export default function Sidebar({title, onStartAddProject, projects, onSelectProject}) {
    return <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
        <div className="flex gap-4 items-baseline">
            <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">{title}</h2>
            <Button onClick={onStartAddProject} >+</Button>
        </div>
        <ul className="flex flex-col gap-4 mt-8">
            {projects.map((project) => (
                <li key={project.id}>
                    <button className="text-stone-300 hover:text-stone-50" onClick={() => onSelectProject(project.id)}>
                        {project.title}
                    </button>
                </li>
            ))}
        </ul>
    </aside>
}