# Tablely — Restaurant and Café Discovery and Booking

## Project Overview

Tablely is a bilingual (Arabic / English) web app for finding restaurants and cafés and booking a table. Visitors search and filter venues, open a venue page with its menu and reviews, create an account with an email code, and book a table with instant confirmation. The catalog, accounts, bookings, favorites and reviews all come from a Flask REST API over MySQL; the front end is a multi-page Vite build in plain JavaScript modules with Tailwind CSS.

## Features

- Search by name or cuisine, filter by place type and minimum rating, sort and paginate. The filter state lives in the URL, so a filtered view can be shared and survives a refresh.
- Venue pages with a photo gallery, a menu grouped by course with prices, opening hours, address, price range and guest reviews.
- Accounts created with a six-digit code sent by email; only a verified account can book, save favorites or review.
- Bookings with date, time and party size (1 to 10 guests), cancellable before the reservation time, listed under My Bookings.
- Reviews allowed only after a confirmed booking whose reservation time has passed, one per venue, updating the venue's stored average rating.
- Arabic (right to left) and English interfaces, with a light and dark theme.

## Technologies Used

| Layer | Technology |
| --- | --- |
| Front end | HTML5, CSS3, JavaScript ES modules, Tailwind CSS 4, Vite 7 |
| Back end | Python, Flask, SQLAlchemy, Flask-Migrate, Flask-JWT-Extended |
| Database | MySQL locally, TiDB Cloud in production |
| Authentication | JWT in an HttpOnly cookie, CSRF header on state-changing requests, email OTP verification |

## Screenshots

![Tablely home page](https://res.cloudinary.com/dvjdwxxv/image/upload/v1797117091/portfolio/projects/covers/g96xouo2up3anoneedgu.png)

![Tablely explore page with search, place-type and rating filters](https://res.cloudinary.com/dvjdwxxv/image/upload/v1797117093/portfolio/projects/gallery/urzictbxu4ucuxya7laa.png)

## Live Demo

- Web app: https://tablely-web-psi.vercel.app
- API health check: https://tablely-backend-api.vercel.app/api/v1/health
- Backend repository: [Tablely_Backend](https://github.com/ahmedelsaidn10-art/Tablely_Backend)

## Installation and Setup

Prerequisites: Node.js 20 or newer, Python 3.12, and a running MySQL server.

Backend, from the [Tablely_Backend](https://github.com/ahmedelsaidn10-art/Tablely_Backend) repository:

```bash
py -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python -m flask --app app:create_app db upgrade
python -m flask --app app:create_app run --debug --port 5001
```

Create the `tablely_db` database first. The API answers on `http://127.0.0.1:5001/api/v1/health`.

Front end, in this repository:

```bash
npm install
cp .env.example .env
npm run dev
```

`VITE_API_BASE_URL` must include the version prefix, for example `http://127.0.0.1:5001/api/v1`. Without it the pages have no data. `npm run build` writes the production build to `dist/`.

The restaurant catalog starts empty. Create venues through the admin endpoints with an admin account, or import your own data.

## Project Structure

```
.
├── index.html, explore.html, restaurant-details.html     public pages
├── login.html, register.html, verify-email.html          account pages
├── my-bookings.html, my-favorites.html, my-reviews.html
├── src/
│   ├── css/          Tailwind entry and theme tokens
│   ├── html/         shared navbar and footer partials
│   └── js/
│       ├── pages/        one module per page
│       ├── components/   restaurant card, booking card, review card, navbar, footer
│       ├── services/     API client and one service per feature
│       ├── config/       API base URL and constants
│       └── utils/        i18n, validation, storage, helpers
├── docs/frontend-backend-integration.md
└── vite.config.js    every HTML page is a build entry
```

## Author

**Ahmed Elsayed** — Full-Stack Web Developer

- Portfolio: https://ahmed-portfolio-alpha-dusky.vercel.app
- GitHub: https://github.com/ahmedelsaidn10-art
