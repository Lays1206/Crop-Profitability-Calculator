import { useState, useEffect } from 'react'
import CalculateList from '../components/CalculateList'
import ProfitSearchBar from '../components/ProfitSearchBar'
import ProfitFilterBar from '../components/ProfitFilterBar'
import Footer from '../components/Footer'
import Error from '../components/Error'

import api from '../api'

function Calculate() {
    const [cropsByProfit, setCropsByProfit] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [filterText, setFilterText] = useState('')
    const [farmingLevel, setFarmingLevel] = useState(0)
    const [fertilizer, setFertilizer] = useState(null)
    const [fetchError, setFetchError] = useState(false)

    useEffect(() => {
        api.get(`/gold-per-day/?limit=100&farming_level=${farmingLevel}&fertilizer=${fertilizer}`)
            .then((response) => {
                setCropsByProfit(response.data.results)
                console.log(farmingLevel)
                console.log(fertilizer)
            })
            .catch((err) => {
                console.error(err)
                setFetchError(true)
            })
    }, [farmingLevel, fertilizer])

    if (fetchError) return <Error />
    
    return (
        <>
            <div className="calculate-header-container">
                <h2 className="calculate-header">Calculate</h2>
                <div className="controls">
                    <form>
                        <ProfitSearchBar
                            filterText={filterText}
                            setFilterText={setFilterText}
                            currentPage={currentPage}
                            setCurrentPage={setCurrentPage}
                        />
                        <ProfitFilterBar
                            farmingLevel={farmingLevel}
                            setFarmingLevel={setFarmingLevel}
                            fertilizer={fertilizer}
                            setFertilizer={setFertilizer}
                            setCurrentPage={setCurrentPage}
                        />
                    </form>

                </div>

            </div>

            <CalculateList
                crops={cropsByProfit}
                filterText={filterText}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
            />

            <Footer />
        </>
    )

}

export default Calculate