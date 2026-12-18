import styles from "./css/SearchBar.module.css"
import SearchResult from "./SearchResult"
function SearchBar() {
    let isSearching = false;
    return(

        <div className={ !isSearching ? styles.searchBar : styles.searchBarWindow }>
            <input className={styles.searchField} type="text" placeholder="Search anything..."/>
            <span className={styles.searchShortcut}>Ctrl + K</span>

            <div className={styles.searchResults}>
                <h4>Search results for <span>Hello</span></h4>
                <ul>
                    <SearchResult/>
                    <SearchResult/>
                    <SearchResult/>
                    <SearchResult/>
                    
                </ul>
            </div>

        
        </div>
    );
}
export default SearchBar