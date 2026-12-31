
function SearchBar({filterText, multiharvest, setFilterText, setMultiharvest, setSeasons, sortBy, setSortBy, setCurrentPage }) {
    return (
        <div className="controls">
            <form>
                <input
                    className="search-bar"
                    type="text"
                    value={filterText}
                    placeholder="Search..."
                    onChange={(e) => { setFilterText(e.target.value); setCurrentPage(1) }}
                />
                <div className="filter-row">
                <fieldset className="filter-bar">
                    <legend>Filter by:</legend>
                    <div className="checkbox-container">
                        <label>
                            <input
                                type="checkbox"
                                id="spring"
                                name="spring"
                                    onChange={(e) => { setSeasons(e); setCurrentPage(1) }}
                            />
                            Spring
                        </label>
                    
                        <label>
                            <input
                                type="checkbox"
                                id="fall"
                                name="fall" 
                                    onChange={(e) => { setSeasons(e); setCurrentPage(1) }}
                            />
                            Fall
                        </label>
                   
                        <label>
                            <input
                                type="checkbox"
                                id="winter"
                                name="winter" 
                                    onChange={(e) => { setSeasons(e); setCurrentPage(1) }}
                            />
                            Winter
                        </label>
                        
                        <label>
                            <input
                                type="checkbox"
                                id="summer"
                                name="summer"
                                    onChange={(e) => { setSeasons(e); setCurrentPage(1) }}
                            />
                            Summer
                        </label>   
                        <label>
                            <input
                                type="checkbox"
                                checked={multiharvest}
                                    onChange={(e) => { setMultiharvest(e.target.checked); setCurrentPage(1) }}
                            />
                            Multiharvest?
                        </label>     
                    </div>
                        
                </fieldset>
                    <div className="sort-bar">
                        <label htmlFor="sort">Sort by:</label>
                        <select id="sort" value={sortBy} onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1) }}>
                            <option value="none">--Select--</option>
                            <option value="name">Name</option>
                            <option value="seed-price">Seed price</option>
                            <option value="sell-price">Sell price</option>
                        </select>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default SearchBar