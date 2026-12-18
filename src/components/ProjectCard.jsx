import styles from './css/ProjectCard.module.css'
import { Fragment } from 'react'
function ProjectCard({ title, tags, description, link, cover }){
    return(
        <div className={styles.card}>
            <div className={styles.cardTop}>
                <img src={cover} alt={title} className={styles.cardImage} />
            </div>
            <div className={styles.cardBottom}>
                <div className={styles.cardHeader}>
                    <span>
                    {tags.map((tag, index) => (
                        <Fragment key={tag}>
                            {tag}
                            {index < tags.length - 1 && <div className={styles.dot}></div>}
                        </Fragment>
                    ))}
                    </span>
                    <h2>{title}</h2>
                </div>
                
                <p>{description}</p>
                <a className={styles.viewButton} href={import.meta.env.BASE_URL + link}>
                    View Project
                </a>
            </div>
        </div>
    );
}
export default ProjectCard