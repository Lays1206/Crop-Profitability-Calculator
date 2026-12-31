import FertilizerCard from '../components/FertilizerCard'

function FertilizerList({ fertilizers }) {
    return (
        <>
            <ul className="fertilizer-list">
                {
                    fertilizers.map(fertilizer => 
                        <li key={fertilizer}><FertilizerCard fertilizer={fertilizer} /></li>
                    )
                }
            </ul>
        </>
    )
}

export default FertilizerList