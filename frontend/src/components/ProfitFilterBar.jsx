function ProfitFilterBar({ farmingLevel, setFarmingLevel, fertilizer, setFertilizer, setCurrentPage }) {

    function selectFertilizer(value) {
        if (!value) {
            setFertilizer("null")
        } else {
            setFertilizer(value)
        }
    }

    return (
        <>
            <div className="sort-bar profit-filter">
                <div>
                    <label htmlFor="fertilizer">Fertilizer:</label>
                    <select id="fertilizer" value={fertilizer} onChange={(e) => { selectFertilizer(e.target.value); setCurrentPage(1) }}>
                        <option value="">--Select--</option>
                        <option value="Basic">Basic</option>
                        <option value="Quality">Quality</option>
                        <option value="Deluxe">Deluxe</option>
                    </select>
                </div>


                <div>
                    <label htmlFor="farming-level">Farming Level:</label>
                    <select id="farming-level" value={farmingLevel} onChange={(e) => { setFarmingLevel(e.target.value); setCurrentPage(1) }}>
                        <option value="0">--Select--</option>
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                        <option value="6">6</option>
                        <option value="7">7</option>
                        <option value="8">8</option>
                        <option value="9">9</option>
                        <option value="10">10</option>
                        <option value="11">11</option>
                        <option value="12">12</option>
                        <option value="13">13</option>
                        <option value="14">14</option>
                    </select>
                </div>
            </div>

        </>

    )

}

export default ProfitFilterBar