import Footer from '../components/Footer'

function About() {
    return (
        <div className="about">
            <h2>Crops Page</h2>
            <section className="crop-section">
                <img src={new URL("../assets/screenshots/Crops.png", import.meta.url).href} alt="Photo of Crops page"></img>
                <p>
                    On the Crops page, you can view all ground-grown crops available within the game. Individual crops can be found through the search bar and are ordered as they are in the backend API by default.
                    The list can be filtered by seasons and those that are multiharvest only, as well as sorted by name in alphabetical order, seed price (in ascending order), and sell price (in descending order).
                </p>
            </section>

            <h2>Fertilizer Page</h2>
            <section className="fertilizer-section">  
                <p>
                    On the Fertilizer Page, you can view all fertilizers available within the game. Each fertilizer has a different effect on the price multiplier applied to the gold earned for a crop, with an additional price increase with each farming level gain.
                    There are four separate tables (no fertilizer, basic fertilizer, quality fertilizer, and deluxe fertilizer) displaying the price multipliers calculated using the in-game formula for each level (0 - 14).
                </p>
                <img src={new URL("../assets/screenshots/Fertilizer.png", import.meta.url).href} alt="Photo of Fertilizer page"></img>
            </section>

            <h2>Calculate page</h2>
            <section className="calculate-section">
                <img src={new URL("../assets/screenshots/Calculate.png", import.meta.url).href} alt="Photo of Calculate page"></img>
                <p>
                    The Calculate page is where you calculate each crop's average gold per day and see where they rank among others.
                    A higher ranking means more gold per day. Rankings and gold per day change based on two parameters: fertilizer type and farming level. As you change either,
                    you can see its realtime effect on the list and crop details.
                </p>
                
            </section>

            <Footer />
        </div>
    )
}

export default About