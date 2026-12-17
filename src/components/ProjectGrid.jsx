import styles from './ProjectGrid.module.css'
import ProjectCard from './ProjectCard'

function ProjectGrid({projects}) {
    return (

        <div className={styles.projectGrid}>
            
            {
                Object.entries(projects).map(([id, p]) => (
                    <ProjectCard
                        key={id}
                        title={p["title"]}
                        tags={p["tags"]}
                        description={p["description"]}
                        path={p["path"]}
                        cover={p["cover"]}
                    />
                ))
            }

           

        </div>
    );
}
export default ProjectGrid