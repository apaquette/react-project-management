import Button from "./Button";

export default function Project({ project, onClose }) {
    return <div className="mt-24 text-center w-2/3">
        <h2 className="text-2xl font-bold text-stone-700">{project.title}</h2>
        <p className="text-stone-600">{project.description}</p>
        <p className="text-stone-400">Due Date: {project.dueDate}</p>
        <p className='mt-8'>
            <Button onClick={onClose}>Close</Button>
        </p>
    </div>
}