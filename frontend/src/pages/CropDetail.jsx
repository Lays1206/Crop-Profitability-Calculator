import { useParams } from 'react-router'
import { useState, useEffect } from 'react'
import api from '../api'
import Loading from '../components/Loading'
import Footer from '../components/Footer'

function CropDetail() {
    let [crop, setCrop] = useState([])
    let { cropId } = useParams()

    useEffect(() => {
        api.get(`/crops/${cropId}`)
            .then(response => {
                setCrop(response.data)
            })
            .catch(error => {
                console.error(error)
            })
    }, [])

    return (
        <>
            {crop.length === 0 && <Loading />}
            <h2 className="crop-detail">{`Detail page for ${crop.name}: Work in Progress`}</h2> 

            <Footer />
        </>
    )
        
}

export default CropDetail