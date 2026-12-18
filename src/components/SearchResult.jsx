import styles from "./css/SearchResult.module.css"

function SearchResult() {
    return(
        <li className={styles.searchResult}>
            <div className={`${styles.searchStrenght} ${styles.strong}`}>
             
            </div>
            <div className={styles.searchText}>
                <h3 className={styles.title}>Hello</h3>
                <p>Exact match</p>
            </div>
            
        </li>
    );
}
export default SearchResult