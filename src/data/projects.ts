import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "syncbeat",
    name: "SyncBeat",
    category: "Real-time full stack",
    summary:
      "A collaborative music streaming application built around a shared, synchronized listening experience.",
    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Cloudinary",
    ],
    highlights: [
      "Synchronized playback",
      "Real-time rooms",
      "Cloud media storage",
    ],
    status: "Team project",
    artwork: "audio",
    repository: "https://github.com/1aryanprakash/SyncBeat",
    cover: {
      src: "/images/projects/syncbeat-artwork.webp",
      alt: "Illustration of a lavender vinyl disc with concentric sound waves",
    },
    about: {
      problem:
        "Independent music players can drift apart when users join a listening session late or experience different network delays.",
      solution:
        "The server owns the room’s playback state. The React client estimates server time from Socket.IO samples and corrects its local audio position using versioned playback updates.",
      architecture: {
        entry: "React player",
        service: "Express + Socket.IO",
        stores: ["MongoDB catalogue", "Cloudinary media"],
      },
      schema: [
        "Tracks store catalogue metadata and a media reference.",
        "Rooms store settings and membership data alongside versioned playback and queue state.",
      ],
      api: [
        "GET /api/v1/tracks — read the searchable music catalogue.",
        "GET /api/v1/rooms/:code — retrieve the room’s authoritative snapshot.",
        "Socket.IO playback:command and playback:state — submit role-gated controls and broadcast the resulting state.",
      ],
      apiImplemented: true,
      choices:
        "Socket.IO supports ongoing event delivery to a room. MongoDB stores catalogue records, and Cloudinary handles media storage.",
      challenges:
        "Late joins, reconnects, and variable latency require a clear way to reconcile local playback with the room state.",
      tradeoffs:
        "Keeping room state in one service simplifies coordination. Running multiple instances requires a shared state and event-delivery strategy.",
      security:
        "The server gates playback controls by room role and issues expiring audio stream tickets. Media management credentials stay in the backend environment.",
      scaling:
        "Use room-scoped fan-out and consider a shared Socket.IO adapter when moving beyond one process.",
      contributions:
        "I documented the project’s end-to-end QA results in the public repository (commit 6505e9c). The listening room, synchronization, catalogue, and cloud media storage describe the team’s implementation.",
      implemented: [
        "Authenticated catalogue and room roles.",
        "Server-authoritative playback, client clock estimation, and drift correction.",
        "Versioned room snapshots and a shared queue.",
      ],
      limitations: [
        "Cross-network drift benchmarks and production concurrency measurements are awaiting confirmation.",
      ],
      next: [
        "Measure playback drift across network conditions.",
        "Test late joins and reconnection with multiple clients.",
      ],
    },
  },
  {
    slug: "event-booking-system",
    name: "Event Booking System",
    category: "Backend engineering",
    summary:
      "A PostgreSQL booking model for events, reservations, capacity, and payment records.",
    stack: ["Node.js", "Express.js", "PostgreSQL", "Prisma ORM"],
    highlights: [
      "Relational data modeling",
      "Event capacity modeling",
      "Booking transactions design",
    ],
    status: "Schema implemented",
    artwork: "booking",
    cover: {
      src: "/images/projects/event-booking-artwork.webp",
      alt: "Illustration of two frosted emerald event tickets",
    },
    repository: "https://github.com/1aryanprakash/Event-Booking-System",
    about: {
      problem:
        "Limited-capacity events need to handle competing requests safely and preserve the price attached to each reservation.",
      solution:
        "Model users, events, bookings, and payments in PostgreSQL. Use a transaction to reserve seats and create a pending booking as one operation.",
      architecture: {
        entry: "Booking client",
        service: "Express API + Prisma",
        stores: ["PostgreSQL"],
      },
      schema: [
        "User has a unique email and many Bookings.",
        "Event tracks capacity, booked count, ticket price, and status.",
        "Booking links a User and Event and stores quantity, unit price, status, and expiration.",
        "Payment references Booking through a unique booking ID.",
      ],
      api: [
        "GET /events — list bookable events.",
        "POST /events/:id/bookings — request a quantity and create a pending hold.",
        "GET /bookings/:id — return a booking to its owner.",
      ],
      choices:
        "PostgreSQL supports relational constraints and transactions, while Prisma declares the model and provides a typed data-access layer. Decimal fields preserve currency precision.",
      challenges:
        "A read-then-write capacity check can race under concurrent requests. A conditional update inside the booking transaction can enforce the capacity bound.",
      tradeoffs:
        "A stored booking count simplifies availability reads and adds a consistency requirement whenever seats are held, confirmed, or released.",
      security:
        "Validate quantities, enforce ownership, hash credentials before persistence, and derive the booking price from the current event record.",
      scaling:
        "Use bounded transactions and index based on query patterns. Popular events may need additional contention controls at the event row.",
      contributions:
        "The public repository documents the relational schema and dependency setup. The workflow and API sections describe proposed engineering work.",
      implemented: [
        "Prisma configuration for PostgreSQL.",
        "User, Event, Booking, and Payment models with foreign keys and uniqueness constraints where declared.",
        "Capacity, price, status, and expiry fields.",
      ],
      limitations: [
        "The public source currently contains schema and package setup. Routes, capacity enforcement, and transaction logic are pending.",
      ],
      next: [
        "Add reservation and expiration workflows with transactional capacity updates.",
        "Cover competing requests and invalid quantities with integration tests.",
      ],
    },
  },
  {
    slug: "optifreight-ai",
    name: "OptiFreight AI",
    category: "AI & logistics",
    summary:
      "A collaborative freight planning project that brings routing, decision rules, and transportation cost analysis together.",
    stack: [],
    highlights: [
      "Route optimization",
      "Machine learning integration",
      "Rule-based decisions",
    ],
    status: "Team project",
    artwork: "freight",
    about: {
      problem:
        "Freight planning involves comparing viable routes while balancing transportation costs and operational constraints.",
      solution:
        "Combine route candidates, rule-based constraints, and machine learning estimates to support trip planning and cost analysis.",
      architecture: {
        entry: "Trip request",
        service: "Planning and decision engine",
        stores: ["Route inputs", "ML cost estimates"],
      },
      schema: [
        "Trip requests can describe origins, destinations, and constraints.",
        "Plan candidates can record route segments and estimated cost.",
      ],
      api: [
        "Validate trip inputs before evaluation.",
        "Return route candidates with estimated costs and the constraints applied.",
      ],
      choices:
        "Use explicit rules to evaluate feasibility and learned estimates to help compare candidates.",
      challenges:
        "Estimates depend on the available inputs. A recommendation is easier to evaluate when its assumptions and constraints are visible.",
      tradeoffs:
        "A larger candidate set can improve coverage while increasing planning latency.",
      security:
        "Validate routing inputs and treat operational details as sensitive during logging and storage.",
      scaling:
        "Cache reusable route inputs and evaluate slow planning jobs asynchronously if measured latency calls for it.",
      contributions:
        "Collaborative project. Route optimization, ML integration, trip planning, and cost analysis describe the team’s scope. Individual ownership is awaiting confirmation.",
      limitations: [
        "The model, implementation stack, and evaluation results are awaiting confirmation.",
      ],
      next: [
        "Compare recommendations against a rule-only baseline.",
        "Test incomplete input and hard-constraint violations.",
      ],
    },
  },
  {
    slug: "url-shortener",
    name: "URL Shortener",
    category: "Full stack development",
    summary:
      "A full-stack link shortener with custom aliases, expiry, duplicate handling, and one-click copying.",
    stack: ["React", "Node.js", "Express.js", "MongoDB"],
    highlights: [
      "Custom aliases",
      "Expiration-aware redirects",
      "URL validation",
    ],
    status: "Live demo",
    artwork: "links",
    repository: "https://github.com/1aryanprakash/URL-Shortener-from-scratch",
    demo: "https://frontend-black-gamma-35.vercel.app/",
    screenshots: [
      {
        src: "/images/projects/url-shortener-home.webp",
        alt: "URL Shortener homepage with its destination input and Shorten URL button",
      },
    ],
    about: {
      problem:
        "Sharing long URLs is unwieldy. Named short links help with distribution, and expiry limits the intended lifetime of a link.",
      solution:
        "Create validated aliases through a REST API, store destinations in MongoDB, and resolve active aliases through a redirect route.",
      architecture: {
        entry: "React interface",
        service: "Express REST + redirects",
        stores: ["MongoDB links"],
      },
      schema: [
        "Link records store their short ID, original URL, expiry, clicks, and creation metadata.",
      ],
      api: [
        "POST /shorten — create a link from a validated URL and optional custom alias.",
        "GET /:shortId — redirect an active short link.",
        "GET /stats/:shortId — retrieve statistics for a short link.",
      ],
      apiImplemented: true,
      choices:
        "React supports link creation and copy-to-clipboard. Express handles creation and redirects, with MongoDB holding the link mapping.",
      challenges:
        "Alias collisions should be enforced at the storage layer, particularly when requests for the same alias arrive together.",
      tradeoffs:
        "Checking expiry during each redirect gives precise behavior. Background cleanup can separately reclaim storage.",
      security:
        "Allow HTTP and HTTPS destinations only, validate aliases, and consider abuse controls for a public deployment.",
      scaling:
        "Index alias lookups and define how cached redirect responses interact with link expiry.",
      contributions:
        "The public repository under my GitHub account contains the React interface and Express service for link creation, redirects, and statistics.",
      implemented: [
        "Custom aliases, duplicate handling, and HTTP(S) URL validation.",
        "Expiration-aware redirects and click counts.",
        "Frontend link creation and clipboard copying.",
      ],
      limitations: [
        "Production traffic and rate-limit behavior have not been measured for this case study.",
      ],
      next: [
        "Test duplicate aliases and expiration boundaries.",
        "Define rate limits and abuse reporting before wider use.",
      ],
    },
  },
  {
    slug: "salon-booking-platform",
    name: "Salon Booking Platform",
    category: "Full stack development",
    summary:
      "An appointment platform in development, with an emphasis on booking rules, authorization, and validated API inputs.",
    stack: ["Node.js", "Express.js", "PostgreSQL", "Prisma", "JWT", "Zod"],
    highlights: [
      "Appointment management",
      "Authorization design",
      "Input validation",
    ],
    status: "In development",
    artwork: "salon",
    about: {
      problem:
        "Customers need appointment availability, while salon staff need protections against overlapping bookings and unauthorized changes.",
      solution:
        "Design a relational appointment workflow with role-aware access and request validation at the API boundary.",
      architecture: {
        entry: "Booking client",
        service: "Express + Zod",
        stores: ["Prisma + PostgreSQL"],
      },
      schema: [
        "Customer, Staff, and Service can be referenced by appointments.",
        "Appointments can store start and end timestamps and a booking state.",
      ],
      api: [
        "Read availability for a service or member of staff.",
        "Create or cancel an appointment with authentication and ownership checks.",
      ],
      choices:
        "PostgreSQL models relationships and consistency rules. Prisma handles data access, while Zod defines input contracts and JWT supports identity checks.",
      challenges:
        "Availability can change between lookup and confirmation. The booking write needs a database-backed overlap check.",
      tradeoffs:
        "Fixed slots simplify collision checks. Variable-length appointments represent more services and require interval validation.",
      security:
        "Validate tokens, enforce permissions on the server, and check ownership on appointment reads and mutations.",
      scaling:
        "Limit availability queries by staff and time range, then index based on observed access patterns.",
      contributions:
        "Project in development. The case study records design goals and a proposed API and schema.",
      limitations: [
        "Implementation milestones and deployment details are awaiting confirmation.",
      ],
      next: [
        "Define the scheduling invariant and authorization matrix.",
        "Test duplicate and overlapping appointment requests.",
      ],
    },
  },
];
