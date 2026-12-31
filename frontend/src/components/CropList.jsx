import CropCard from './CropCard'
import Loading from './Loading'
import CustomPagination from './Pagination/Pagination'

const ITEMS_PER_PAGE = 12

function CropList({ crops, filterText, multiharvest, seasons, sortBy, currentPage, setCurrentPage }) {
    const filteredCrops = []
    const sortedCrops = filteredCrops

    crops.forEach((crop) => {
        if (crop.name.toLowerCase().indexOf(filterText.toLowerCase()) == -1) {
            return
        }

        if (multiharvest && !crop.multiharvest) {
            return
        }

        if (seasons.length === 0 || seasons.length === 4) {
            if (!filteredCrops.includes(crop)) {
                filteredCrops.push(crop)
            }

        } else {
            for (const season of seasons) {
                if (!filteredCrops.includes(crop)) {
                    crop.season.forEach((s) => {
                        if (s.name.toLowerCase() === season.toLowerCase()) {
                            filteredCrops.push(crop)
                        }
                    })
                }      
            }
        } 

    })  
    const numOfPages = Math.ceil(filteredCrops.length / ITEMS_PER_PAGE)
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE

    function sortCards() {
        switch (sortBy) {
            case "name":
                return sortedCrops.sort((a, b) => a.name.localeCompare(b.name))
            case "seed-price":
                return sortedCrops.sort((a, b) => {
                    if (a.seed_price < b.seed_price) return -1
                    else if (a.seed_price > b.seed_price) return 1
                    else return a.name.localeCompare(b.name)
                })
            case "sell-price":
                return sortedCrops.sort((a, b) => {
                    if (a.sell_price < b.sell_price) return 1
                    else if (a.sell_price > b.sell_price) return -1
                    else return a.name.localeCompare(b.name)
                })
            default:
                return sortedCrops
        }
    }
    sortCards()

    const sliceLength = sortedCrops.slice(startIndex, endIndex).length
    const cropsPageStart = startIndex + 1
    const cropsPageEnd = startIndex + sliceLength

    return (
        <>  
            {(crops.length === 0) ? <Loading /> :
                <CustomPagination
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                    numOfPages={numOfPages}
                    cropsStart={cropsPageStart}
                    cropsEnd={cropsPageEnd}
                    totalCrops={sortedCrops.length}
                />
            }
            
            <ul className="crop-list">
                {sortedCrops.slice(startIndex, endIndex).map(crop => 
                    <li key={crop.id}><CropCard crop={crop} /></li>
                )}
            </ul>

            {(crops.length != 0 && sortedCrops.length === 0) && <p className="no-result">No matching results found.</p>}
        </>
    )
}

export default CropList 