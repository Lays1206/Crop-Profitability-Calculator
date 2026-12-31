# Crop Profitability Calculator

[![CI](https://github.com/Lays1206/Crop-Profitability-Calculator/actions/workflows/tests.yml/badge.svg)](https://github.com/Lays1206/Crop-Profitability-Calculator/actions/workflows/tests.yml)


[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Crop Profitability Calculator** is a full-stack application that indicates to players which Stardew Valley crops earn the most gold per day at their farming level and with their fertilizer of choice. A Django REST API calculates profitability inside the database, and a React frontend lets you browse crops, fertilizers, and rank crops by gold per day.

[**Live site**](https://crop-profitability-calculator.onrender.com/) · [**API root**](https://backend-ajm8.onrender.com/api/) · [**How the math works**](#how-gold-per-day-is-calculated)

> **Note:** the app runs on free hosting that sleeps when idle, so the first load can take up to a minute.

| Browse crops | Compare fertilizers | Calculate gold per day |
|---|---|---|
| ![Crops page](docs/screenshots/crops.png) | ![Fertilizer page](docs/screenshots/fertilizer.png) | ![Calculate page](docs/screenshots/calculate.png) |

*Unofficial fan project; All rights belong to ConcernedApe LLC.*

## Highlights

## Tech Stack

| Layer | Tools |
|---|---|
| Frontend | React, React Router, Axios, Vite, Sass, React-Bootstrap (pagination) |
| Backend | Python, Django, Django REST Framework, django-cors-headers, WhiteNoise, Gunicorn |
| Database | PostgreSQL (local for development, Neon in production) |
| Hosting | Render (static site and web service), Neon |
| Testing | Django `APITestCase` / `TestCase` |

## How It Connects

```
React (Render static site)  ──HTTPS/JSON──▶  Django REST API (Render web service)  ──▶  PostgreSQL (Neon)
```

## How gold per day is calculated
 
The project uses the in-game average gold per day formula for a single crop. In practice, this looks like:
 
1. **Max harvests in a 28-day season.** A crop that doesn't regrow is harvested once. A multiharvest crop gets one harvest at its growth time, plus one more for every time its regrow period fits in the remaining days.
2. **Total growing days** = growth time + (regrow days × (max harvests − 1)).
3. **Gold per day** = ((max harvests × sell price × price multiplier) − seed price) ÷ total growing days.
 
The price multiplier is 1.01 by default, and it changes with the fertilizer and the player's farming level, since both affect crop quality.
 
**Worked example: Pineapple** (no fertilizer, farming level 0, multiplier 1.01). A pineapple takes 14 days to grow, then 7 days to regrow after each harvest. Seeds can't be bought in shops, so the seed price is 0.
 
| Step | Calculation | Result |
|---|---|---|
| Max harvests in 28 days | 1 + [(28 − 14) ÷ 7] | 3 |
| Adjusted sell price | 300 × 1.01 | 303 |
| Total growing days | 14 + (7 × (3 − 1)) | 28 |
| Gold per day | ((3 × 303) − 0) ÷ 28 | **32.46** |

### Assumptions and limitations
 
- **A season is 28 days.** Crops that grow in several seasons are not modeled over their full multi-season lifespan, only within one 28-day window.
- **Seed price of 0 means the seeds aren't sold in shops** (for example, they come from trading or crafting). Those crops cost nothing in the formula, so they can rank higher than crops with buyable seeds. The ranking doesn't account for what it costs to obtain the seeds another way.
- **Growing seasons are the ones that apply on the Farm.** Other locations differ. For example, a pineapple can grow in every season on Ginger Island, but the API only lists Summer.
- **Seed cost is subtracted once** per planting cycle. Replanting costs for non-regrowing crops are not modeled.

## API
 
Base URL: `https://backend-ajm8.onrender.com/api/`
 
| Route | Returns |
|---|---|
| `GET /api/` | API root listing all routes |
| `GET /api/crops/` | Paginated list of crops: name, seasons, special location, growth time, sell price, seed price, multiharvest, days to regrow, and max harvests |
| `GET /api/crops/<id>/` | One crop by id |
| `GET /api/seasons/` | The four seasons |
| `GET /api/quality-chance/` | Quality chances and the average price multiplier for every fertilizer and farming level (60 rows) |
| `GET /api/gold-per-day/` | Crops ordered by gold per day, highest first |

### Query parameters
 
| Parameter | Used by | Accepted values | Default |
|---|---|---|---|
| `season` | `/api/crops/` | Spring, Summer, Fall, Winter. Repeat it to match crops in *any* of the listed seasons, for example `?season=Summer&season=Fall` | all seasons |
| `farming_level` | `/api/gold-per-day/` | 0–14 | 0 |
| `fertilizer` | `/api/gold-per-day/` | Basic, Quality, Deluxe | none |
| `limit` | all list routes | a positive integer (the page size) | 6 |
| `offset` | all list routes | a non-negative integer (where to start) | 0 |
 
Invalid values return `400 Bad Request` with an explanatory message.

### Try it out
 
- [Top 5 crops at farming level 14 with Deluxe fertilizer](https://backend-ajm8.onrender.com/api/gold-per-day/?farming_level=14&fertilizer=Deluxe&limit=5)
- [Crops that grow in Summer or Fall](https://backend-ajm8.onrender.com/api/crops/?season=Summer&season=Fall&limit=50)

### Example
 
```
GET /api/gold-per-day/?farming_level=1&fertilizer=Deluxe&limit=3
```
 
```json
{
    "count": 48,
    "next": "https://backend-ajm8.onrender.com/api/gold-per-day/?farming_level=1&fertilizer=Deluxe&limit=3&offset=3",
    "previous": null,
    "results": [
        {
            "id": 47,
            "name": "Sweet Gem Berry",
            "sell_price": 3000,
            "seed_price": 1000,
            "gold_per_day": 128.33
        },
        {
            "id": 23,
            "name": "Starfruit",
            "sell_price": 750,
            "seed_price": 400,
            "gold_per_day": 47.69
        },
        {
            "id": 44,
            "name": "Pineapple",
            "sell_price": 300,
            "seed_price": 0,
            "gold_per_day": 43.71
        }
    ]
}
```

Here `gold_per_day` accounts for the seed price and average price multiplier at the given farming level and fertilizer. A negative value means the crop loses gold. For example, the last crop in the list with these settings, Coffee Bean, comes to −82.0 per day.

## Running it locally
 
**Prerequisites:** Python 3.12 or newer (developed on 3.14), Node.js (current LTS), and PostgreSQL.

### Backend
 
```sh
cd backend
python -m venv .venv
 
# Activate the environment
#   Windows:        .venv\Scripts\activate
#   Linux / macOS:  source .venv/bin/activate
 
pip install -r requirements.txt
cp .env.example .env        # then fill in your values (see below)
 
python manage.py migrate
python manage.py load_crop_data
python manage.py load_fertilizer_data
python manage.py runserver
```
The API is now at `http://localhost:8000/api/`.

**Environment variables** (see `.env.example`):
 
| Variable | Purpose |
|---|---|
| `SECRET_KEY` | Django secret key. Use a unique random value. |
| `DEBUG` | `True` for local development. Defaults to off. |
| `ALLOWED_HOSTS` | Comma-separated hostnames, for example `localhost,127.0.0.1` |
| `CORS_ALLOWED_ORIGINS` | Frontend origin, for example `http://localhost:5173` |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD` | Local PostgreSQL credentials |
| `DATABASE_URL` | *Optional.* A full connection string. When set, it replaces the local `DB_*` settings (this is how production connects to Neon). |

### Frontend
 
```sh
cd frontend
npm install
echo "VITE_API_URL=http://localhost:8000/api" > .env
npm run dev
```
 
The site is now at `http://localhost:5173`.
 
## Running the tests
 
```sh
cd backend
python manage.py test
```
 
The test runner creates and drops a temporary database, so your local PostgreSQL user needs permission to create databases. The tests load their own data through the management commands, so they don't depend on your development data.
 
The suite covers:
- every endpoint: status codes, response shape, pagination, and 404s
- query parameter validation, including single and multiple seasons and out-of-range farming levels
- the quality-chance multipliers for every fertilizer, checked against hand-calculated values
- the gold-per-day queryset, with known crops and hand-computed expected results

GitHub Actions runs the same suite against PostgreSQL on every push to `main`.

## Deployment
 
- **Frontend:** a Render static site built from the Vite output. A rewrite rule sends all paths to `index.html` so client-side routes work on refresh.
- **API:** a Render web service running Gunicorn. The build installs requirements, collects static files (served by WhiteNoise), and runs migrations.
- **Database:** Neon PostgreSQL, connected through the `DATABASE_URL` environment variable.
- **Secrets** live in the hosts' environment settings and are never committed to the repository.

## Roadmap

- User accounts and saved farm plans (authenticated POST endpoints)
- Detail page for individual crops
- Per-location growing seasons, such as Ginger Island
- Multi-season harvest modeling

## Credits

- Game data: [Stardew Valley Wiki](https://stardewvalleywiki.com/Stardew_Valley_Wiki)
- In-game sprites belong to ConcernedApe LLC and are used with permission from the ConcernedApe support team.
- Wooden borders and coin sprites: [Wooden UI Pack – 16x16 Pixel Art](https://alicc.itch.io/rustic-wood-ui-pack-pixel-art-game-interface)
- Forest background: [Autumn Backgrounds](https://craftpix.net/freebies/free-autumn-pixel-backgrounds-for-game/)
- Fonts: VT323 and Silkscreen, via Google Fonts (SIL Open Font License)

## License
 
The code is released under the [MIT License](LICENSE). Game sprites and the third-party art listed above are not covered by that license.
 
*This project is a fan-made work based on the indie video game Stardew Valley. It is not endorsed by or affiliated with ConcernedApe LLC.*

