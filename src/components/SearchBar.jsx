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
                    <SearchResult strenght={0} hint="hello"/>
                    <SearchResult strenght={1} hint="hell"/>
                    <SearchResult strenght={1} hint="hellig"/>
                    <SearchResult strenght={2} hint="he"/>

                </ul>
            </div>

        
        </div>
    );
}
export default SearchBar