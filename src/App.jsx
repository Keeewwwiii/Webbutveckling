import projects from "./data/projects.json"

// Components
import ProjectGrid from "./components/ProjectGrid"
import Navbar from "./components/Navbar"


function App() {
  
  return (
    <>
        <Navbar/>
        <main>

            <ProjectGrid projects={projects}/>
        </main>
    </>
  )
}

export default App
