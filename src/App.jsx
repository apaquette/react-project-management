import { useState } from "react";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import Sidebar from "./components/Sidebar";

function App() {
  const [selectedProject, setSelectedProject] = useState(false);
  return (
    <main className="h-screen my-8 flex gap-8">
      <Sidebar title="Projects" />
      {selectedProject ? <NewProject /> : <NoProjectSelected />}
    </main>
  );
}

export default App;
