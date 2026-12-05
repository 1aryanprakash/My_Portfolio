import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "pulsesync",
    name: "PulseSync",
    category: "Real-time full stack",
    summary:
      "A real-time synchronized music streaming platform where users create listening rooms, listen in sync, manage shared queues, and interact with other participants.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Cloudinary",
      "JWT",
      "Vite",
    ],
    highlights: [
      "Synchronized playback",
      "Real-time rooms",
      "Shared music queues",
    ],
    status: "Team Project",
    role: "Full Stack Developer — Music Library, Audio Streaming, and Application Shell",
    artwork: "audio",
    repository: "https://github.com/IndSumit07/BTech_ICP_IA_06",
    demo: "https://pulse-sync-mu.vercel.app/",
    cover: {
      src: "/images/projects/pulsesync-artwork.webp",
      alt: "Illustration of a lavender vinyl disc with concentric sound waves",
    },
    about: {
      problem:
        "Listeners in the same room need to hear the same track in sync while sharing a queue and interacting across devices.",
      solution:
        "The team built listening rooms with server-managed playback state, shared queues, and real-time chat and reactions.",
      architecture: {
        entry: "React application",
        service: "Express + Socket.IO",
        stores: ["MongoDB catalogue", "Cloudinary audio"],
      },
      schema: [
        "MongoDB stores track metadata and references to audio stored in Cloudinary.",
        "Room settings, shared queues, and playback state are persisted in MongoDB.",
      ],
      api: [
        "REST endpoints support room management, music catalogue access, and audio streaming.",
        "Socket.IO events carry playback and queue updates as well as messages and reactions.",
      ],
      apiImplemented: true,
      choices:
        "React and Vite provide the application shell. Express handles HTTP requests, Socket.IO handles real-time events, MongoDB stores records, and Cloudinary stores audio.",
      challenges:
        "Variable network latency can move local playback away from the room timeline. The team uses clock offset estimates and client-side drift correction.",
      tradeoffs:
        "Streaming audio through Express lets the server check access and handle byte-range requests. It also puts the server in the audio delivery path.",
      security:
        "JWT supports authenticated sessions. Room roles control playback actions, and short-lived tickets authorize audio streaming.",
      scaling:
        "Live connections and playback timers run inside the server process. A multi-instance design would need to coordinate room events and timers across processes.",
      contributions: [
        "Music catalogue and audio playback integration.",
        "Cloudinary-based audio storage integration.",
        "React application shell and user experience.",
        "Music metadata and backend API integration.",
      ],
      implemented: [
        "Listening rooms with synchronized audio and shared music queues.",
        "Participant chat and live reactions.",
        "Searchable music catalogue and Cloudinary-backed audio streaming.",
      ],
      limitations: [],
      next: [],
    },
  },
  {
    slug: "event-booking-system",
    name: "Event Booking System",
    category: "Backend engineering",
    summary:
      "A backend design for event registration and ticket reservations, with a PostgreSQL schema that models users, events, capacity, price snapshots, and payments.",
    stack: [
      "JavaScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "REST API design",
      "Git",
      "GitHub",
    ],
    highlights: [
      "User, event, booking, and payment relationships",
      "Unique emails and one payment record per booking",
      "Decimal ticket prices and reservation expiry fields",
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
        "Prisma schema and PostgreSQL datasource configuration, with Express declared as a backend dependency.",
        "User and Event one-to-many relationships with Booking, and an optional one-to-one Booking–Payment relationship.",
        "UUID keys, unique email and payment booking identifiers, decimal pricing, and timezone-aware booking expiry.",
      ],
      limitations: [
        "The public repository contains the schema and package setup. The proposed REST routes, database migrations, request validation, and transactional overbooking prevention remain unimplemented in that source.",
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
];
