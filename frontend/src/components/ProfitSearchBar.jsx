function ProfitSearchBar({ filterText, setFilterText, setCurrentPage }) {
    return (
        <>
            <form>
                <input
                    className="search-bar"
                    type="text"
                    value={filterText}
                    placeholder="Search..."
                    onChange={(e) => { setFilterText(e.target.value); setCurrentPage(1) }}
                />
            </form>
        </>
    )
}

export default ProfitSearchBar