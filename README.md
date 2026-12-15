# Unique Estate

The verified apartment marketplace for Rwanda.
**Unique Estate, powered by Ecogenius Consultants Ltd** · Kigali, Rwanda · +250 791 391 088 · ecogeniusconsultants@gmail.com

Public website: https://irpdamien-cmd.github.io/unique-estate/ (GitHub Pages, published by `.github/workflows/pages.yml`)
Team site with staff portal (private, on Claude): https://claude.ai/artifact/B6XDYpq9HP7Qp69NnfLF1D

The public site shows the apartments in `frontend/listings.json`; its forms send requests by WhatsApp or email. Bookings, live chat, the AI assistant's full answers, automatic allocation and the staff portal run on the team site.

## What is in this repository

| Folder | What it holds |
|---|---|
| `frontend/` | The website itself: `index.html` (layout and styles), `app.js` (all pages, booking, orders, chat, AI assistant, staff portal), `img/` (logo and photos), `media/` (home-page film), `tiles/` (GeoWeb orthophoto, built by the workflow) |
| `backend/` | The data layer: collections, access rules, request allocation, email notifications, analytics, and the seed data (listings, team positions, settings). See `backend/README.md` |
| `ui/` | Brand and interface guide: logo files, colours, typography, components and screenshots. See `ui/README.md` |
| `scripts/` | `fetch_orthophoto.py`, which builds the satellite orthophoto of Kigali from Copernicus Sentinel-2 |
| `.github/workflows/` | `orthophoto.yml` (fresh satellite tiles every three months) and `pages.yml` (publishes `frontend/` as the public website on every change) |

## Pages

Home (drone film, search, featured apartments) · About Us · For Sale · For Rent · Services · GeoWeb Map · Ask the AI · Contact Us · Book a meeting · Chat with an agent · Listing pages (Location, Book a Meeting, Ask the AI tabs) · Staff portal.

## Staff portal

* Requests are given automatically to the active team member with the fewest open requests, never more than 5 each; extra requests wait in a queue.
* Every request produces a notification email for ecogeniusconsultants@gmail.com and the person in charge.
* Admins post and edit apartments with photos; changes go live at once.
* Analytics: visitors, page views, most viewed apartments, requests, meetings, orders, and results per team member.

## Updating the listings

All apartments, including the featured and verified demo ones, are records in the `listings` collection. Edit them in **Staff portal → Listings → Edit**: change any detail, replace the demo photos, change the badge, or untick "Featured". `backend/seed/listings.json` holds the starting set.
