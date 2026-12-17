import styles from './ProjectGrid.module.css'
import ProjectCard from './ProjectCard'
function ProjectGrid() {
    return (
        <div className={styles.projectGrid}>
            <ProjectCard
                title="Gutenberg"
                tags={["HTML", "CSS", "JS"]}
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                path="/gutenberg"
                image="/images/gutenberg.png"
            />

            <ProjectCard
                title="Gutenberg"
                tags={["HTML", "CSS", "JS"]}
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                path="/gutenberg"
                image="/images/gutenberg.png"
            /><ProjectCard
                title="Gutenberg"
                tags={["HTML", "CSS", "JS"]}
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                path="/gutenberg"
                image="/images/gutenberg.png"
            />

            <ProjectCard
                title="Gutenberg"
                tags={["HTML", "CSS", "JS"]}
                description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
                path="/gutenberg"
                image="/images/gutenberg.png"
            />

        </div>
    );
}
export default ProjectGrid