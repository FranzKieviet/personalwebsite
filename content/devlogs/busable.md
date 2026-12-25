---
title: Busable
summary: An app to find your nearest bus stops, what they serve, and where they can take you.
coverImage: /devlogs/busable/cover.png
github:
  - { label: API, url: https://github.com/FranzKieviet/busable }
  - { label: UI, url: https://github.com/FranzKieviet/busable-ui }
liveUrl: https://franzkieviet.com/busable
techStack: [Python, C# / .NET, React, MongoDB Atlas, AWS S3, Overture Maps]
---

## Goal

Whenever I push for more transit, one of the most common pushbacks I hear is "I can't get rid of my car, a bus can't replace every trip." In most of California, that's completely true. But that doesn't mean we shouldn't try to move some of our car trips to transit, walking, or biking. If we each shifted just a handful of trips away from driving, we could cut greenhouse gas emissions without spending any new money, build stronger communities, and grow transit ridership.

The problem is that unless you already ride the bus, you probably don't know:

1. Where your nearest bus stop is
2. What service that stop has
3. Where it can take you

So I set out to build an app that answers all three questions.

Beyond that, I had a few personal goals for the project:

1. Design my own end-to-end system, where I decide how it works, how to make it efficient, and how to keep costs low.
2. Learn more about different ways of storing and updating data in a database.
3. Build the framework and overall architecture myself, and leave duplicative work, tedious debugging, and rapid UI iteration to AI.
4. End up with something I can look at and say I built it with help from AI, not that AI built it.
5. Actually finish it, in a reasonable amount of time (3 months).

## Scoping

A side project will never get done unless I define the scope and exactly what it should look like. For Busable, that meant:

1. Search for nearby bus stops.
2. Return only the unique bus stops near an address. If the same bus stops at three stops near me, just show me one of them.
3. Cover all of California, and as many of its 200+ public transit agencies as possible.

Before writing any code, I sketched out what the app should look like and what each feature needed to show:

![Sketch of the landing page and main map layout](/devlogs/busable/sketch-layout.png "Landing page and map layout")
![Sketch of the three core features](/devlogs/busable/sketch-features.png "The three core features")
![A later iteration of the layout](/devlogs/busable/sketch-iteration.png "Iterating on the layout")

## Early Design

### System Architecture & Service Decomposition

I designed the platform as a lightweight, low-cost set of services split into three main modules:

1. **Data Ingestion Engine (Python / GTFS pipeline):** Python scripts that parse raw GTFS feeds, clean the data, and link stops to route information before storing it in the database.
2. **Read-Optimized API (.NET / C#):** A stateless, lightweight REST service that serves sub-second geospatial lookups against MongoDB without heavy application-level computation.
3. **Client Web Application (React / Node.js):** A fast React app that calls the API and shows the results to the user in a modern, fun way.

### Geospatial Indexing & Database Trade-offs

My first drafts used a graph database, with bus stops as vertices connected by edges so I could traverse paths. Benchmarking showed this added a lot of latency and complexity for what were really just simple radius and proximity queries. Switching to MongoDB's 2dsphere spatial indexes simplified the querying, since nearby-stop lookups could use native spherical geometry directly in the database.

### Infrastructure Cost Optimization

To get rid of fixed cloud database costs (like an AWS DocumentDB cluster), I moved the data layer to the MongoDB Atlas free tier.

### Places via Open Data (Overture Maps)

Instead of the Google Places API, I used Overture Maps Parquet datasets stored in S3. That let me process and filter public places across California locally and offline, and it was very cheap. The downside is that the data quality isn't great, but it's good enough.

## Key Technical Challenges & Pivots

1. **GTFS Data Ingestion & Normalization:** Raw GTFS static feeds from hundreds of California transit agencies turned out to be extremely inconsistent (varying schedules, missing stop attributes, and duplicate stop IDs). This meant I had to build solid parsing and validation pipelines before anything went into MongoDB.
2. **Spatial Query Optimization:** Replacing the planned graph-based pathing model with 2dsphere spatial indexes drastically reduced query latency and simplified the API logic, while still accurately serving radial stop searches.
3. **Deduplication Logic:** Consolidating stops that serve the same location or route took custom clustering heuristics, so users see a clean set of options instead of a pile of redundant stops.

## Cost Management & Scaling Lessons

1. **Avoiding Managed Database Overhead:** Moving from managed DocumentDB to the MongoDB Atlas free tier removed fixed infrastructure costs that an early-stage hobby project doesn't need.
2. **Leveraging Open Data Sources:** Swapping paid commercial Places APIs like Google Places for Overture Maps datasets in S3 cut operating costs significantly, with data that's good enough for what Busable needs.
3. **Pragmatic AI Acceleration:** Using AI specifically to bootstrap React UI components and automate boilerplate let me iterate quickly, while the core architecture decisions stayed human-led and intentional.

## The Result

Search an address and Busable shows every nearby stop, the routes that serve it, and the agency that runs it:

![Busable showing nearby stops around downtown Berkeley](/devlogs/busable/nearby-stops.png "Nearby stops around downtown Berkeley")

Pick a bus number and it shows interesting places along that route, with where to get on, where to get off, and how long the trip takes:

![Busable showing places along the 7 bus route](/devlogs/busable/places-along-route.png "Places along the 7")

## Reflections

Overall, this was super fun to build! Next time, I want to slow down more at the start and really think through how everything will work. I had a general idea going in, but once I started building, I realized parts of it would be too expensive and had to figure out new solutions along the way.

## Dev Log, 12/7/2026: Cleaning Up Environments

### Why

I originally copied a setup I'd seen where each branch got its own set of resources, labeled by letter. As I built Busable, I realized I'd only ever have one dev branch at a time, so that setup added complexity for nothing. A coworker who builds projects in his free time told me he separates environments by AWS region instead.

### What I Changed

1. **Environments split by region:** Dev now lives in us-east and production in us-west.
2. **Region-based naming in Terraform:** Resources are named by region instead of by stack letter, which cleaned up the code and will make it easier for me to keep AWS clean.

### Tradeoff

I can only have one dev environment, but this is ok!

### Result

Deployed both environments from the new config and confirmed the site and API still work in each.

### Next

Add the health check and alerts.


## Dev Log, 12/23/2026: Adding Swagger to the API

### Why

It has been a few months since I last worked on the API, and I was starting to forget which endpoints I had built. That made it harder to scope the work ahead and figure out which API calls an upcoming change would need.

### What I Changed

1. **Added Swagger UI to the C# API:** .NET was already generating an OpenAPI document; it just had nothing to display it. Swagger UI now reads that document and lists all 5 endpoints and 15 request and response objects.
2. **Documented every endpoint:** Had AI turn my old comment blocks into XML doc comments, which fill in each endpoint's summary and parameter descriptions, including the search distance defaults and limits.
3. **Fixed two wrong response types:** `places/nearest` and `bus-stops/downstream-stops-by-line` both declared that they return a `NearestBusStopsResponse`, which they don't. The code worked fine, but Swagger would have shown the wrong objects. I also replaced the anonymous error objects with a typed `ApiErrorResponse`, so 400s and 404s show their real shape.

### Tradeoff

I could have used Scalar for the docs. I went with Swagger because I'm more familiar with it, and I don't need Scalar's benefits (a nicer UI, slightly faster).

### Result

Looks great to me! Swagger runs only in development, so it's a local tool for me and isn't exposed in production.

### Next

Bug fixes!

## Dev Log, 12/24/2026: Autocomplete Is Really Slow

### Why

When I searched for Oori Rice Triangles (the steak plate is amazing), it took a few seconds before any options showed up. Searching an address like 2150 Webster Street came back pretty fast. So I measured each step: Geoapify's response time with different filters, and a headless Chrome script that types into the search box like a person and logs every request, response, and dropdown update.

### What I Changed

1. **Swapped the California boundary filter for a bounding box:** Filtering Geoapify results by California's actual outline averaged about 0.78s per request; a simple rectangle around the state averaged about 0.53s. The box also includes bits of Nevada, Oregon, and Mexico, but the app already drops anything that isn't in California.
2. **Cut the typing delay:** The search now waits 150ms after the last keystroke before calling Geoapify, down from 300ms.
3. **Added a loading spinner:** The code was already tracking loading but never showed it, so the box looked frozen while it waited.
4. **Stopped throwing away results:** This was the real bug. At normal typing speed, each keystroke sent a new request (13 for "2000 shattuck") before the previous one had come back, and the code only accepted the most recent one. So every response was thrown away, and nothing appeared until I stopped typing. Now any response newer than what's on screen gets shown, so suggestions update as I type. Once I stopped typing, results went from appearing about 700ms after the last key to about 50ms after.
5. **Searched smaller regions in parallel:** Business names were still slow. Searching all of California for "oori" took Geoapify 1.2 to 2.7s, while the same search in just the Bay Area took about 0.7s. Now text that starts with a number (an address) searches only the California box, which is already fast. Anything else searches California, the Bay Area, and Southern California at the same time and shows whichever answers first. Statewide results still go first when they arrive, so "fresno" shows the city and not just the streets named Fresno.

### Tradeoff

1. **3x the Geoapify requests for names:** A name search now makes three requests per keystroke instead of one, so I need to keep an eye on my Geoapify usage. The limit is generous, and since I don't think usage of this API will be high, I should be ok.
2. **The list jumps around a bit while typing:** The newest results replace what's on screen as soon as they arrive, even when there are fewer of them.
3. **Some searches are still slow:** A few addresses, like 800 N Alameda St, took about 2.4s no matter which filter I used, since that time is on Geoapify's side.
4. **Nearby out-of-state cities return nothing:** Searching "reno" only finds Reno, Nevada, which gets filtered out. Busable doesn't cover Nevada, so I'm ok with it.

### Result

Suggestions for "oori" now show up about 0.5s after I stop typing, down from 2 to 3 seconds, and names show results while I'm still typing.

### Next

Try to update UI to make it easier to use.

## Dev Log, 12/25/2026: Making the Map Easier to Use

### Why

Busable worked, but you had to already know how to use it. Stops showed coordinates instead of how far away they were, buses were just numbers with no hint of where they went, and picking one covered the map in hundreds of colored dots. With a panel on each side, there wasn't much map left to look at either.

So I drew some new mock-ups, used AI to iterate on the UI quickly, and kept giving it feedback until each piece made sense at a glance.

![Before: two panels, stops listed with coordinates, and a detailed gray map](/devlogs/busable/ui-search-before.png "Before: searching for an address")
![After: one panel, buses listed by destination, and a simpler map with a 500 m circle around the address](/devlogs/busable/ui-search-after.png "After: searching for an address")

### What I Changed

1. **One panel instead of two:** Stops and Places are now tabs in a single panel, and the search bar sits above it. The map centers itself in the space that's left, and slides over when you close the panel.
2. **Buses say where they're going:** "27" is now "27 to Emeryville Amtrak". The API didn't return destinations, so I added them there first. Each stop also shows its agency and how far away it is.
3. **A simpler map:** I removed the buildings, house numbers, and small paths, and made water blue and parks green. The buildings were a lot of detail that didn't help anyone find a bus.
4. **Routes look like routes:** Picking a bus draws a curved line in that bus's color, with the stops named along it. All the other stops are hidden until you go back.
5. **No more sea of dots:** Places close together become one bigger icon showing the most common type, with a small "+". Zoom in and it splits up, until each place is on its own with its name.
6. **Places follow the trip:** The list used to repeat the whole journey on every card. Now it's a timeline: where you get on, then each stop with the places near it. Clicking a place takes you to it on the map.
7. **A help button:** A "?" explains what the site is for and how to use it.

![Before: hundreds of colored dots and a separate card for every place](/devlogs/busable/ui-route-before.png "Before: places along the 27")
![After: the route drawn as a line with grouped place icons and a timeline of stops](/devlogs/busable/ui-route-after.png "After: places along the 27")

### The Zoom Bug

After grouping the places, zooming in felt slow, and I could see the icons pop in over the map in waves. Profiling it turned up a few causes:

1. **Everything was rebuilt at every step:** One zoom could add 795 icons to the page to show 230 places. Now only the icons that change are added or removed, and clicking a group redraws once instead of several times.
2. **Each icon was made of several elements:** Moving hundreds of them made the browser restyle every piece. Painting the symbol into the circle's background took the slowest restyle from about 400ms to 17ms.
3. **Stop names were measured on every frame:** They're now measured once, and their positions are calculated from there.

There's still a short hitch when all 230 places appear at once, but the waves are gone.

### Tradeoff

1. **Grouping hides the less common places:** Along the 27, most groups show a restaurant icon because that's what there is the most of. Zooming in or using the filter gets you to the rest.
2. **No total time on each place:** The old cards added up the ride and the walk. Now the ride time is next to the stop and the walk is next to the place, which is much shorter to read but leaves the adding to you.
3. **Phones still show one thing at a time:** The panel covers most of the map on a small screen, so you have to close it to see the route.

### Result

You can now search, see where each bus goes, and follow the route on the map without needing it explained. It's better on phones too, where the two panels used to land on top of each other:

![Before: the two panels overlapping on a phone](/devlogs/busable/ui-phone-before.png "Before: on a phone")
![After: one panel with tabs on a phone](/devlogs/busable/ui-phone-after.png "After: on a phone")

### Next

Hide buses at the stop where their trip ends, since there's nowhere left to ride them, and make it easier to see the route on phones.
