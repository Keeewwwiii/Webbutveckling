import ProjectGrid from "./components/ProjectGrid"
import projects from "./data/projects.json"
function App() {
  
  return (
    <>
        <main>
            <ProjectGrid projects={projects}/>
        </main>
    </>
  )
}

export default App
