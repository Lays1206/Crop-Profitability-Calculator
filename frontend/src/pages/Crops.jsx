import { useState, useEffect } from 'react'
import SearchBar from '../components/SearchBar'
import CropList from '../components/CropList'
import Footer from '../components/Footer'
import Error from '../components/Error'
 
import api from '../api'

function Crops() {
    const [filterText, setFilterText] = useState('')
    const [multiharvest, setMultiharvest] = useState(false)
    const [crops, setCrops] = useState([])
    const [seasons, setSeasons] = useState([])
    const [sortBy, setSortBy] = useState("none")
    const [currentPage, setCurrentPage] = useState(1)
    const [fetchError, setFetchError] = useState(false)

    useEffect(() => {
        api.get('/crops/?limit=100')
            .then((response) => {
                console.log(response.data.results)
                setCrops(response.data.results)
            })
            .catch((error) => {
                console.error(error)
                setFetchError(true)
            })
    }, [])

    function handleSeasonChange(e) {
        setSeasons((seasons) =>
            seasons.includes(e.target.id)
                ? seasons.filter(s => s != e.target.id)
                : [...seasons, e.target.id]
        )
        console.log(seasons)
    }

    if (fetchError) return <Error />

    return (
        <>  
            <div className="crop-header-container">
                <h2 className="crop-header">Crop Library</h2>
                <SearchBar
                    filterText={filterText}
                    multiharvest={multiharvest}
                    setFilterText={setFilterText}
                    setMultiharvest={setMultiharvest}
                    setSeasons={handleSeasonChange}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    setCurrentPage={setCurrentPage}
                />
            </div>

            <CropList
                crops={crops}
                filterText={filterText}
                multiharvest={multiharvest}
                seasons={seasons}
                sortBy={sortBy}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
            />

            <Footer />
        </>
    )
}

export default Crops