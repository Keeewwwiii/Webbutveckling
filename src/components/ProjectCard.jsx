import styles from './ProjectCard.module.css'

function ProjectCard({ title, tags, description, path, image }){
    return(
        <div className={styles.card}>
            <div className={styles.cardTop}>
                <img src={image} alt={title} className={styles.cardImage} />
            </div>
            <div className={styles.cardBottom}>
                <div className={styles.cardHeader}>
                    <span>
                    {tags.map((tag, index) =>(
                        <>{tag}
                        {
                            index < tags.length-1 ? <div  className={styles.dot}></div> : <></>  
                        }
                        </>
                         
                    ))}
                    </span>
                    <h2>{title}</h2>
                </div>
                
                <p>{description}</p>
                <button className={styles.viewButton} onClick={() => window.location.href = path}>
                    View Project
                </button>
            </div>
        </div>
    );
}
export default ProjectCard