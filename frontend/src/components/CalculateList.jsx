import CropProfitCard from './CropProfitCard'
import Loading from './Loading'
import CustomPagination from './Pagination/Pagination'

const ITEMS_PER_PAGE = 12

function CalculateList({ crops, filterText, currentPage, setCurrentPage }) {
    const filteredProfits = []

    crops.forEach((crop) => {
        if (crop.name.toLowerCase().indexOf(filterText.toLowerCase()) != -1) {
            filteredProfits.push(crop);
        }
    })

    const numOfPages = Math.ceil(filteredProfits.length / ITEMS_PER_PAGE)
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE

    const sliceLength = filteredProfits.slice(startIndex, endIndex).length
    const cropsPageStart = startIndex + 1
    const cropsPageEnd = startIndex + sliceLength

    return (
        <>
            {crops.length === 0 ? <Loading /> :
                <div className="profit-pagination">
                    <CustomPagination
                        currentPage={currentPage}
                        setCurrentPage={setCurrentPage}
                        numOfPages={numOfPages}
                        cropsStart={cropsPageStart}
                        cropsEnd={cropsPageEnd}
                        totalCrops={filteredProfits.length}
                    />
                </div>

            }

            <ul className="profit-card-list">
                {
                    filteredProfits.slice(startIndex, endIndex).map((crop) =>
                        <li><CropProfitCard crop={crop} index={crops.indexOf(crop)} /></li>
                    )
                }
            </ul>

            {(crops.length != 0 && filteredProfits.length === 0) && <p className='no-result'>No matching results found.</p>}

        </>
    )
}

export default CalculateList