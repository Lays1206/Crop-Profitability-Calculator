function QualityList({ qualities }) {
    const FERTILIZER_TYPES = [null, "Basic", "Quality", "Deluxe"]

    function isOfType(quality, type) {
        if (quality.fertilizer === null) {
            return quality.fertilizer === type
        }

        return quality.fertilizer.type === type
    }

    return (
        <div className="quality-list">
            {
                FERTILIZER_TYPES.map((type) => (
                    <div>
                        <h3 className="table-title">{type === null ? "No" : type} Fertilizer</h3>
                        <table>
                            <tr className="row-header">
                                <th>Farming Level</th>
                                <th>Regular %</th>
                                <th>Silver %</th>
                                <th>Gold %</th>
                                <th>Iridium %</th>
                                <th>Price Multiplier</th>
                            </tr>
                            {qualities.filter((quality) => isOfType(quality, type)).map(quality => 
                                <tr>
                                    <td>{quality.farming_level}</td>
                                    <td>{(type === "Deluxe") ? "--" : quality.regular_chance}</td>
                                    <td>{quality.silver_chance}</td>
                                    <td>{quality.gold_chance}</td>
                                    <td>{(type != "Deluxe") ? "--" : quality.iridium_chance}</td>
                                    <td>{quality.average_price}</td>
                                </tr>
                            )}
                        </table>

                    </div>
                ))
            }
        </div>
    )
}

export default QualityList