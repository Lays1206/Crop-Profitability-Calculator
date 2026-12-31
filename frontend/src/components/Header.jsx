function Header() {
    function getImageUrl(urlPath) {
        return new URL(`../assets/crops/${urlPath}`, import.meta.url).href
    }

    return (
        <div className="headerContainer">
            <div className="seed-row">
                <img src={getImageUrl("Strawberry_Seeds.png")} />
                <img src={getImageUrl("Carrot_Seeds.png")} alt={`Photo of Strawberry`} />
                <img src={getImageUrl("Potato_Seeds.png")} />
            </div>
            <h1>Crop Profitability Calculator</h1>
            <div className="seed-row">
                <img src={getImageUrl("Corn_Seeds.png")} />
                <img src={getImageUrl("Broccoli_Seeds.png")} />
                <img src={getImageUrl("Cranberries_Seeds.png")} />
            </div>
            
        </div>
    )
}

export default Header