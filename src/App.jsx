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

  function handleSelectProject(projectId){
    setProjectState(prevState => {
      return {
        ...prevState,
        selectedProjectId: projectId
      }
    })
  }

  let content;

  // undefined = no project selected
  // null = adding a new project
  if(projectsState.selectedProjectId === undefined) {
    content = <NoProjectSelected onStartAddProject={handleStartAddProject} />
  } else if(projectsState.selectedProjectId === null) {
    content = <NewProject onAdd={handleAddProject} onCancel={handleProjectDeselection} />
  } else if(projectsState.selectedProjectId) {
    content = <Project project={projectsState.projects.find(p => p.id === projectsState.selectedProjectId)} onClose={handleProjectDeselection} />
  }

  return (
    <main className="h-screen my-8 flex gap-8">
      <Sidebar 
        title="Projects" 
        onStartAddProject={handleStartAddProject} 
        projects={projectsState.projects} 
        onSelectProject={handleSelectProject}
      />
      {content}
    </main>
  );
}

export default App;
