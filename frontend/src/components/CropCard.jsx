import { NavLink } from 'react-router'


const SEASON_ABBR = { Spring: "Spr", Summer: "Sum", Fall: "Fall", Winter: "Win" }

function getSeasonColor(season) {
    switch (season) {
        case "Spring":
            return "#42a866"
        case "Summer":
            return "#c2ab15"
        case "Fall":
            return "#a16c1d"
        case "Winter":
            return "#2bcdd9"
        default:
            return "black";
    }
}

function getImageUrl(name) {
    const cropName = name.split(" ").join("_")
    return new URL(`../assets/crops/${cropName}_Seeds.png`, import.meta.url).href
}

function CropCard({ crop }) {
    const allSeasons = crop.season.length === 4

    return (
        <div className="crop-card">
            <div className="sprite-name">
                <NavLink to={""/*`/crops/${crop.id}`*/}>
                    <img className="crop-img" src={getImageUrl(crop.name)} alt={`Photo of ${crop.name}`}></img>
                </NavLink>
                <h3>{crop.name}</h3>
            </div>


            <ul className="crop-info">
                <li>
                    <span className="label" style={{ fontWeight: 'bold' }}>{crop.season.length === 1 ? 'Season' : 'Seasons'}: </span>
                    <div className="seasons">
                        {allSeasons ? (
                            <span className="value">
                                <span className="full">All Seasons</span>
                                <span className="short">All</span>
                            </span>
                        ) : (
                                crop.season.map((s) => (
                                    <span key={s.name} className="value" style={{ color: getSeasonColor(s.name) }}>
                                        <span className="full">{s.name}</span>
                                        <span className="short">{SEASON_ABBR[s.name]}</span>
                                    </span>
                            ))
                        )
                        }
                    </div>
                </li>
                <li>
                    <span className="label">Seed price:</span>
                    <span className="value price" >{crop.seed_price}</span>
                </li>
                <li>
                    <span className="label">Sell price:</span>
                    <span className="value price">{crop.sell_price}</span>
                </li>
                <li>
                    <span className="label">Multiharvest:</span>
                    <span className="value">{crop.multiharvest ? "Yes" : "No"}</span>
                </li>
            </ul>
        </div>
    )
}

export default CropCard