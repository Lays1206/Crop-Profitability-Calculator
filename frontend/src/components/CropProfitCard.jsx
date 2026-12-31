function CropProfitCard({ crop, index }) {

    function getImageUrl(name) {
        const cropName = name.split(" ").join("_")
        return new URL(`../assets/crops/${cropName}_Seeds.png`, import.meta.url).href
    }

    return (
        <div className="crop-card">
            <p className="ranking">#{index + 1}</p>
            <div className="profit-card">
                <div className="sprite-name">
                    <img className="crop-img" src={getImageUrl(crop.name)} alt={`Photo of ${crop.name}`}></img>
                    <h3>{crop.name}</h3> 
                </div>
                <ul className="crop-info profit-info">
                    <li>
                        <span className="label gold-label">Gold/day: </span>
                        <span className="value price gold-price">{ crop.gold_per_day }</span>
                    </li>
                    <li>
                        <span className="label">Seed price: </span>
                        <span className="value price" >{crop.seed_price}</span>
                    </li>
                    <li>
                        <span className="label">Sell price: </span>
                        <span className="value price">{crop.sell_price}</span>
                    </li>
                </ul>
            </div>     
        </div>
    )
}

export default CropProfitCard