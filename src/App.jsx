import { useState } from "react";
import NewProject from "./components/NewProject";
import Project from "./components/Project";
import NoProjectSelected from "./components/NoProjectSelected";
import Sidebar from "./components/Sidebar";


function App() {
  const [projectsState, setProjectState] = useState({
    selectedProjectId: undefined,
    projects: []
  });

  function handleStartAddProject() {
    setProjectState(prevState => {
      return {
        selectedProjectId: null,
        projects: prevState.projects
      }
    })
  }

  function handleAddProject(projectData){
    setProjectState(prevState => {
      const newProject = {
        ...projectData,
        id: prevState.projects.length + 1
      };
      return {
        ...prevState,
        selectedProjectId: newProject.id,
        projects: [...prevState.projects, newProject]
      }
    })
  }

  function handleProjectDeselection(){
    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectId: undefined
      }
    })
  }

  function handleSelectProject(id){
    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectId: id
      }
    })
  }

  function handleDeleteProject(){
    setProjectState(prevState => {
      return{
        ...prevState,
        selectedProjectId: undefined,
        projects: prevState.projects.filter((project) => project.id !== prevState.selectedProjectId),
      }
    })
  }

  function handleAddTask(task) {
    setProjectState((prevState) => ({
      ...prevState,
      projects: prevState.projects.map((project) =>
        project.id === prevState.selectedProjectId
          ? { ...project, tasks: [...project.tasks, {name: task, id: project.tasks.length+1}] }
          : project
      ),
    }));
  }

  function handleDeleteTask(id){
    setProjectState((prevState) => ({
      ...prevState,
      projects: prevState.projects.map((project) =>
        project.id === prevState.selectedProjectId
          ? { ...project, tasks: project.tasks.filter((task) => task.id !== id) }
          : project
      ),
    }));
  }


  let content = <Project 
                  project={projectsState.projects.find(p => p.id === projectsState.selectedProjectId)} 
                  onDelete={handleDeleteProject} 
                  onAddTask={handleAddTask}
                  onDeleteTask={handleDeleteTask}
                />

  // undefined = no project selected
  // null = adding a new project
  if(projectsState.selectedProjectId === undefined) {
    content = <NoProjectSelected onStartAddProject={handleStartAddProject} />
  } else if(projectsState.selectedProjectId === null) {
    content = <NewProject onAdd={handleAddProject} onCancel={handleProjectDeselection} />
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <Sidebar 
        title="Projects" 
        onStartAddProject={handleStartAddProject} 
        projects={projectsState.projects} 
        onSelectProject={handleSelectProject}
        selectedProjectId={projectsState.selectedProjectId}
      />
      {content}
    </main>
  );
}

export default App;
