function getImageUrl(fertilizerType) {
    return new URL(`../assets/fertilizer/${fertilizerType}_Fertilizer.png`, import.meta.url).href
}

function FertilizerCard({ fertilizer }) {
    return (
        <div className="fertilizer-card">
            <img src={getImageUrl(fertilizer)} alt={`Photo of ${fertilizer}`} />
            <h3>{fertilizer}</h3>
        </div>
    )
}

export default FertilizerCard