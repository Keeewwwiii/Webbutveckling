import styles from "./css/SearchResult.module.css"


function SearchResult({hint,strenght} ) {
    let st =[styles.strong, styles.medium, styles.weak][strenght]
    return(
        <li className={styles.searchResult}>
            <div className={`${styles.searchStrenght} ${st}`}>
             
            </div>
            <div className={styles.searchText}>
                <h3 className={styles.title}>{hint}</h3>
                <p>Exact match</p>
            </div>
            
        </li>
    );
}
export default SearchResult