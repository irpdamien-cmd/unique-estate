# Unique Estate backend

The current site runs on Claude's artifact platform. Its backend is a hosted, real-time document database with access rules, file storage for photos, and an AI model, which the page reaches through `claude.use("db")`, `claude.use("assets")`, `claude.use("user")` and `claude.use("sample")`. `capabilities.json` is the exact declaration in force.

The same design moves to a standalone server (for example Node.js with PostgreSQL or Firebase) when uniqueestate.rw is launched publicly: each collection below becomes a table, and each rule becomes an API permission.

## Collections

| Collection | One document per | Readable by | Writable by | Main fields |
|---|---|---|---|---|
| `listings` | apartment | everyone | editors (admin) | title, mode (sale/rent), status, district, sector, type, beds, baths, size, furnished, payment, price (RWF), badge, checked, progress, lat, lng, images[], videos[] (url, kind, title), desc, featured, published, demoPhotos, social |
| `partners` | partner company | everyone | editors (admin) | name, logo, order, createdAt |
| `staff` | team member | everyone | contributors | title, name, role (admin/manager/agent), email, uid, takesRequests, active, open, lastAssigned |
| `requests` | client request (ticket, no personal data) | contributors | contributors | kind (meeting/order/contact/shortlist/chat), title, meetingType, slot, slotText, meetLink, listingId, clientUid, status, assignee, assignedAt, firstResponseAt, outcome, notified |
| `clients/{uid}` | client | that client and editors | that client and editors | name, email, phone, country, messages[] (chat), requests[] (full request details) |
| `visits/{uid}` | visitor | that visitor and editors | that visitor and editors | days{date: pages{}, listings{}, events{}} |
| `settings/main` | – | everyone | editors | rates{USD,EUR,GBP,CAD}, ratesDate, notifyEmail, siteUrl, bufferMode, maxOpen |
| `locks/allocate` | – | contributors | contributors | short lease used while assigning a request |

Personal details (name, email, phone, message) never go in `requests`; staff see them by joining `requests.clientUid` to `clients`.

## Request flow

1. A visitor books, orders, sends the contact form, asks for a shortlist or starts a chat.
2. Their details are saved privately in `clients/{uid}`.
3. `allocate()` takes the allocation lease, picks the active member with `takesRequests` and the fewest `open` requests below `maxOpen` (5), and increments their count.
4. A ticket is written to `requests` with `status: assigned` (or `queued` when everyone is full) and `notified: false`.
5. The staff portal lists every ticket with `notified: false` under **Email notifications**, addressed to `notifyEmail` and the assignee's email.
6. `reconcile()` (run by any open staff portal) recounts open requests from the tickets and assigns queued tickets as soon as someone has room.

Video calls and virtual tours get a meeting link of the form `https://meet.jit.si/UniqueEstate-<request id>`.

## Automatic email

Today the notification is prepared and sent with one click from the portal. To send it automatically, either connect a Gmail connector to the artifact (`mcp` capability), or, on a standalone server, call an email API (Gmail API, Brevo, Resend) when a ticket is created.

## AI assistant

`Ask the AI` sends the conversation to Claude with four tools that run in the page: `search_listings`, `convert_currency`, `affordability`, `price_guide`. It answers only from listing data and the reference rates, dates its figures, gives no legal or investment advice, and hands over to an agent.

## Seed data

`seed/listings.json` (9 featured and verified demo apartments), `seed/staff.json` (the five positions from the staffing plan), `seed/settings.json`.

## Listing videos and architectural animations

Each listing has `videos[]`. An uploaded file (MP4 or WebM, up to 32 MB, stored as an asset) plays inside the listing gallery; a YouTube or Vimeo link opens in a new tab. Kinds: Architectural animation, Walkthrough video, Drone film, Virtual 3D tour, Construction progress.

## Social media (Buffer)

The page reaches the viewer's Buffer connector through the `mcp` capability (`get_account`, `list_channels`, `create_post`, `create_idea`).

* When an editor saves a published apartment with "Post to our social media through Buffer" ticked (on by default for new apartments), the page posts to every channel linked in Buffer.
* Text networks (Facebook, X, LinkedIn, Threads, Bluesky, Google Business) get the post with a link card to the listing, right away or into the Buffer queue (Settings → "When Buffer posts a new apartment").
* Networks that need a photo or video (Instagram, YouTube, TikTok, Pinterest) get a Buffer idea with the text, to finish in Buffer with the media, because listing media stored on the site is not publicly downloadable.
* The result per channel is saved on the listing as `social {at, by, results[]}`, and every listing's Share button can post again.
* The Share panel also keeps manual one-click sharing to Facebook, X, LinkedIn and WhatsApp.
