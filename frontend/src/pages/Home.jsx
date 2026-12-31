import { useState, useEffect } from 'react'
import { NavLink } from 'react-router'

import CropProfitCard from '../components/CropProfitCard'
import Footer from '../components/Footer'
import Loading from '../components/Loading'
import api from '../api'

function Home() {
    const [topCrops, setTopCrops] = useState([])
    const [fetchError, setFetchError] = useState(false)

    useEffect(() => {
        api.get('/gold-per-day/?limit=5')
            .then((response) => {
                setTopCrops(response.data['results'])
            })
            .catch((error) => {
                console.error(error)
                setFetchError(true)
            })
    }, [])

    return (
        <>
            <div className="home">
                <h2>Find the most profitable <br></br>crops for your farm!</h2>
                <p>With the Crop Profitability Calculator you can calculate crops that return the most
                    gold per day for any farming level or fertilizer.<br></br>
                    <span className="note">* This is a fan-made project based on Stardew Valley *</span>
                </p>
                <div className="btn-group">
                    <button><NavLink className="btn-link" to="/calculate">To Calculate</NavLink></button>
                    <button><NavLink className="btn-link" to="/crops">To Crops</NavLink></button>
                </div>

                {
                    (fetchError) ? "" :
                        <div>
                            <h2 className="home-section">Top 5 Most Profitable Crops</h2>
                            <p>...at farming level 0 and without fertilizer</p>
                            {topCrops.length === 0 ? <Loading /> :
                                <ul className="top-5-list">
                                    {topCrops.map((crop, i) =>
                                        <li key={crop.name}><CropProfitCard crop={crop} index={i} /></li>
                                    )}
                                </ul>
                            }

                        </div>
                }

                <h2 className="home-section">Features and how it works</h2>


                <div className="features">
                    <p>
                        API Root: You can explore all endpoints <a className="link" href="https://backend-ajm8.onrender.com/api/" target="_blank">here</a>! <br></br>
                        README Docs: You may also take a look at the <a className="link" href="https://github.com/Lays1206/Crop-Profitability-Calculator/blob/main/README.md" target="_blank">'README'</a> to
                        learn more about endpoints and allowed query parameters.
                    </p>
                    <h3>How It's Built</h3>

                    <p>
                        This is a React application built with the Django REST Framework and a PostgreSQL database on the backend.
                        Profitability (gold per day) for each crop is calculated in the database using query annotations.
                    </p>

                    <h3>Gold Per Day Calculations</h3>
                    <p>
                        The in-game formula for calculating the average gold earned per day for a single crop was used for this project. This formula takes into account
                        several properties of a crop such as days to grow (for its first harvest), days to regrow (if a multiharvest crop), the maximum amount of times a crop can be harvested in a 28-day season (1 if a non-multiharvest crop),
                        seed price, sell price, and the average price multiplier. The price multiplier is set to 1.01 by default but changes based on fertilizer type and the player's farming level.
                    </p>
                    <p>
                        To demonstrate this, let's walk through an example with the Pineapple crop. In the game, a pineapple takes 14 days to grow when it's
                        first planted and 7 days to regrow for every harvest that follows. Given that each season has 28 days total, this means that a pineapple
                        can be harvested a maximum of 3 times. The base sell price for a pineapple is 300g, while its seeds cost 0g because they can only be obtained
                        through trading.

                        For this example, we'll assume a price multiplier of 1.01 (no fertilizer and farming level 0).
                        <br></br>
                        <br></br>
                        <span style={{ fontWeight: "bold" }}>Step 1 (Applying multiplier to price):</span> Multiply the sell price (300g) by the multiplier &rarr; 300 * 1.01 = 303 <br></br>
                        <span style={{ fontWeight: "bold" }}>Step 2 (Finding total growing days):</span> Add initial growing days (14 days) to the product of the days it takes to regrow (7 days) and
                        its max harvests minus one (since the first harvest is accounted for) &rarr; 14 + (7 * (3-1)) = 28 <br></br>
                        <span style={{ fontWeight: "bold" }}>Step 3 (Calculating gold per day):</span> First, multiply max harvests by the price found in step 1. Then, subtract the seed price.
                        Finally, divide by total growing days from step 2 to compute average gold per day. &rarr; ((3 * 303) - 0) / 28 = 32.46
                    </p>

                    <h3>Assumptions and Limitations</h3>
                    <p>
                        There are a few things that are important to note about the way data is interpreted by the models and API. For one, crops that can't be bought (and
                        therefore have a seed price of 0g) will typically rank higher than seed-buyable crops in the API. This means that the gold per day calculation may appear
                        inflated for certain crops which are obtained through trading an in-game item more that costs more relative to the seed price of other crops. The model ignores the fact that some crops
                        are multi-season and strictly adheres to the 28-day formula, rather than computing total growing days across all seasons in which that crop can be harvested.
                        It should also be noted that the data sourced on this site only counts a crops growing seasons for when placed on the Farm, not anywhere else in the game.
                        As an example, a pineapple can grow in all seasons if planted on Ginger Island, but the API only lists its growing season as Summer,
                        which is the case when on the Farm.
                    </p>

                    <h3>Stats</h3>
                    <div className="stats">
                        <div>
                            <p className="quantity">48</p>
                            <p>Crops</p>
                        </div>
                        <div>
                            <p className="quantity">4</p>
                            <p>Seasons</p>
                        </div>
                        <div>
                            <p className="quantity">3</p>
                            <p>Fertilizers</p>
                        </div>
                        <div>
                            <p className="quantity">15</p>
                            <p>Levels</p>
                        </div>
                        <div>
                            <p className="quantity">4</p>
                            <p>Endpoints</p>
                        </div>
                        <div>
                            <p className="quantity">28</p>
                            <p>Tests</p>
                        </div>
                    </div>

                    <p style={{ textAlign: "center" }}>
                        To learn more about the site itself, visit the 'About' page!
                    </p>

                    <div className="btn-group">
                        <button><NavLink className="btn-link" to="/about" target="_top">To About</NavLink></button>
                    </div>
                </div>

                <h2 className="promo">You can visit the GitHub repo here:</h2>
                <a href="https://github.com/Lays1206/Crop-Profitability-Calculator" target="_blank"><img className="github-logo" src="/github.png" /></a>

                <h3>Credits</h3>
                <ul className="credits">
                    <li>In-game sprites belong to ConcernedApe LLC</li>
                    <li>
                        Information regarding the game (crops, seasons, fertilizers, etc.)
                        &rarr; <a className="link" href="https://stardewvalleywiki.com/Stardew_Valley_Wiki">Stardew Valley Wiki</a>
                    </li>
                    <li>
                        Wooden borders and coin sprites
                        &rarr; <a className="link" href="https://alicc.itch.io/rustic-wood-ui-pack-pixel-art-game-interface" target="_blank">Wooden UI Pack - 16x16 Pixel Art</a>
                    </li>
                    <li>
                        Forest background
                        &rarr; <a className="link" href="https://craftpix.net/freebies/free-autumn-pixel-backgrounds-for-game/">Autumn Backgrounds</a>
                    </li>
                </ul>

                <Footer />
            </div>
        </>
    )
}

export default Home