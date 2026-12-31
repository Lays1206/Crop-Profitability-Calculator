import { useState, useEffect } from 'react'
import FertilizerList from '../components/FertilizerList'
import QualityList from '../components/QualityList'
import Footer from '../components/Footer'
import Loading from '../components/Loading'
import Error from '../components/Error' 
    
import api from '../api'

const FERTILIZER_TYPES = ["Basic", "Quality", "Deluxe"]

function Fertilizer() {
    const [qualityList, setQualityList] = useState([])
    const [fetchError, setFetchError] = useState(false)

    useEffect(() => {
        api.get('/quality-chance/?limit=60')
            .then((response) => {
                setQualityList(response.data['results'])
            })
            .catch((err) => {
                console.error(err)
                setFetchError(true)
            })
    }, [])

    if (fetchError) return <Error />

    return (
        <>  
            <div className="fertilizer-header-container">
                <h2 className="fertilizer-header">Fertilizer Library</h2>
            </div>

            <FertilizerList fertilizers={FERTILIZER_TYPES} />
            {qualityList.length === 0 ? <Loading /> : <QualityList qualities={qualityList} />}
            <Footer />
        </>
    ) 
}

export default Fertilizer