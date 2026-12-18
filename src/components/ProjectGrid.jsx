import styles from './css/ProjectGrid.module.css'
import ProjectCard from './ProjectCard'

function ProjectGrid({projects}) {
    return (

        <div className={styles.projectGrid}>
            
            {
                Object.entries(projects).map(([id, p]) => (
                    <ProjectCard
                        key={id}
                        title={p["title"]}
                        tags={p["visual-tags"]}
                        description={p["description"]}
                        link={p["link"]}
                        cover={p["cover"]}
                    />
                ))
            }

           

        </div>
    );
}
export default ProjectGrid