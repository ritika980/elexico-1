import slide1 from "@/assets/slide-1.jpg";
import slide2 from "@/assets/slide-2.jpg";
import slide3 from "@/assets/slide-3.jpg";
import slide4 from "@/assets/slide-4.jpg";
import slide5 from "@/assets/slide-5.jpg";
import slide6 from "@/assets/slide-6.jpg";
import slide7 from "@/assets/slide-7.jpg";
import slide8 from "@/assets/slide-8.jpg";

export interface Slide {
  id: number;
  title: string;
  subtitle: string;
  points: string[];
  image: string;
  imageAlt: string;
  modalTitle: string;
  modalDescription: string;
  modalPoints: string[];
}

export const slides: Slide[] = [
  {
    id: 1,
    title: "Introduction to Backend & Node.js",
    subtitle: "Understanding Server-Side Development",
    points: [
      "Backend handles data processing, storage, and business logic",
      "Node.js enables JavaScript on the server side",
      "Built on Chrome's V8 JavaScript engine",
      "Event-driven, non-blocking I/O model",
    ],
    image: slide1,
    imageAlt: "Backend and Node.js introduction",
    modalTitle: "Deep Dive: Backend & Node.js",
    modalDescription: "Backend development is the backbone of any web application. It handles everything that users don't see directly.",
    modalPoints: [
      "The backend is responsible for server-side logic, database interactions, authentication, and API management",
      "Node.js was created by Ryan Dahl in 2009 to bring JavaScript to server-side development",
      "Unlike traditional server languages, Node.js uses a single-threaded event loop for handling concurrent operations",
      "npm (Node Package Manager) provides access to over 1 million packages for rapid development",
      "Popular frameworks include Express.js, Fastify, and NestJS for building robust APIs",
    ],
  },
  {
    id: 2,
    title: "What is Backend + Server",
    subtitle: "The Foundation of Web Applications",
    points: [
      "A server is a computer that provides services to other computers",
      "Backend code runs on the server, not in the browser",
      "Handles HTTP requests and sends responses",
      "Manages databases, files, and external services",
    ],
    image: slide2,
    imageAlt: "Backend server architecture",
    modalTitle: "Understanding Servers & Backend",
    modalDescription: "Servers are the workhorses of the internet, processing millions of requests every second.",
    modalPoints: [
      "Web servers like Nginx and Apache handle incoming HTTP/HTTPS requests and route them to your application",
      "Application servers run your backend code (Node.js, Python, Java) and process business logic",
      "Database servers (PostgreSQL, MongoDB) store and manage persistent data",
      "The client-server model is the foundation of all web communication using the request-response cycle",
      "Load balancers distribute traffic across multiple servers for scalability and reliability",
    ],
  },
  {
    id: 3,
    title: "Frontend vs Backend",
    subtitle: "Two Sides of Web Development",
    points: [
      "Frontend: What users see and interact with (UI/UX)",
      "Backend: Server logic, databases, and APIs",
      "Frontend uses HTML, CSS, JavaScript frameworks",
      "Backend uses Node.js, Python, Java, databases",
    ],
    image: slide3,
    imageAlt: "Frontend vs Backend comparison",
    modalTitle: "Frontend vs Backend: Complete Comparison",
    modalDescription: "Understanding the distinction between frontend and backend is crucial for any web developer.",
    modalPoints: [
      "Frontend (client-side) runs in the browser and includes React, Vue, Angular for building interactive user interfaces",
      "Backend (server-side) processes data, authenticates users, and communicates with databases and third-party services",
      "Full-stack developers work across both frontend and backend, bridging the gap between user experience and server logic",
      "APIs (REST, GraphQL) serve as the communication bridge between frontend and backend systems",
      "Modern architectures like JAMstack and serverless are blurring the traditional frontend-backend boundaries",
    ],
  },
  {
    id: 4,
    title: "Node.js + V8 Engine",
    subtitle: "The Runtime Environment",
    points: [
      "V8 is Google's open-source JavaScript engine written in C++",
      "Compiles JavaScript directly to native machine code",
      "Node.js wraps V8 with additional APIs for server tasks",
      "Provides file system, networking, and OS access",
    ],
    image: slide4,
    imageAlt: "Node.js V8 Engine architecture",
    modalTitle: "Node.js & V8 Engine Deep Dive",
    modalDescription: "The V8 engine is what makes Node.js incredibly fast and efficient for server-side operations.",
    modalPoints: [
      "V8 uses Just-In-Time (JIT) compilation to convert JavaScript to optimized machine code at runtime",
      "The event loop is the core of Node.js - it handles asynchronous operations without blocking the main thread",
      "libuv library provides Node.js with cross-platform asynchronous I/O capabilities including file system and networking",
      "Node.js includes built-in modules: fs (file system), http (web server), path, crypto, and stream",
      "The non-blocking I/O model makes Node.js ideal for I/O-intensive applications like real-time chat and streaming",
    ],
  },
  {
    id: 5,
    title: "What is API",
    subtitle: "Application Programming Interface",
    points: [
      "API is a set of rules for software communication",
      "REST APIs use HTTP methods: GET, POST, PUT, DELETE",
      "JSON is the standard data format for modern APIs",
      "APIs enable integration between different services",
    ],
    image: slide5,
    imageAlt: "API concept illustration",
    modalTitle: "APIs: The Complete Guide",
    modalDescription: "APIs are the backbone of modern software, enabling different applications to communicate seamlessly.",
    modalPoints: [
      "REST (Representational State Transfer) APIs follow a stateless architecture using standard HTTP methods for CRUD operations",
      "GraphQL provides a query language allowing clients to request exactly the data they need, reducing over-fetching",
      "API endpoints are specific URLs that accept requests - e.g., GET /api/users returns a list of all users",
      "Authentication methods include API keys, OAuth 2.0, and JWT tokens to secure API access",
      "API documentation tools like Swagger/OpenAPI make it easy to understand and test available endpoints",
    ],
  },
  {
    id: 6,
    title: "Practical Setup",
    subtitle: "Setting Up Your Development Environment",
    points: [
      "Install Node.js and npm from nodejs.org",
      "Use VS Code as your code editor with extensions",
      "Initialize projects with npm init command",
      "Install packages like Express.js for web servers",
    ],
    image: slide6,
    imageAlt: "Development environment setup",
    modalTitle: "Step-by-Step Development Setup",
    modalDescription: "Setting up a proper development environment is the first step to becoming a productive backend developer.",
    modalPoints: [
      "Download and install Node.js LTS version from nodejs.org - this includes npm automatically",
      "Set up VS Code with essential extensions: ESLint, Prettier, Thunder Client for API testing",
      "Create your first project: mkdir my-app && cd my-app && npm init -y && npm install express",
      "Create index.js with a basic Express server and run with node index.js",
      "Use nodemon for auto-restarting during development: npm install -g nodemon",
    ],
  },
  {
    id: 7,
    title: "Thinking Q1",
    subtitle: "Why document.getElementById Doesn't Work?",
    points: [
      "document.getElementById is a Browser API, not Node.js",
      "Node.js has no DOM - it runs outside the browser",
      "Server-side JavaScript has different global objects",
      "Node.js uses modules like fs, http instead of DOM",
    ],
    image: slide7,
    imageAlt: "Browser vs Node.js DOM question",
    modalTitle: "Why document.getElementById Fails in Node.js",
    modalDescription: "This is a fundamental concept that trips up many beginners transitioning from frontend to backend JavaScript.",
    modalPoints: [
      "The document object is part of the Browser's DOM API - it represents the HTML page loaded in the browser window",
      "Node.js runs JavaScript outside the browser in a server environment where no HTML document exists",
      "In Node.js, global objects include process, __dirname, __filename, Buffer, and require",
      "To manipulate HTML on the server, you need template engines like EJS, Pug, or SSR frameworks",
      "Libraries like jsdom can simulate a DOM in Node.js for testing purposes only",
    ],
  },
  {
    id: 8,
    title: "Thinking Q2 & Q3",
    subtitle: "Node.js Multi-User & Browser vs Node",
    points: [
      "Node.js handles multiple users via event loop",
      "Non-blocking I/O allows concurrent connections",
      "Browser runs client-side, Node runs server-side",
      "Different APIs: DOM vs File System and Network",
    ],
    image: slide8,
    imageAlt: "Node.js handling multiple users",
    modalTitle: "Multi-User Handling & Browser vs Node",
    modalDescription: "Understanding how Node.js handles concurrency and how it differs from browser JavaScript is essential.",
    modalPoints: [
      "Node.js uses a single-threaded event loop but handles thousands of concurrent connections through non-blocking I/O",
      "When a request involves I/O (database, file read), Node delegates it to the kernel and continues processing",
      "Browser JavaScript is designed for UI manipulation with DOM, fetch, localStorage, and Web Workers",
      "Node.js JavaScript is designed for server tasks with fs, http, net, crypto, and child_process",
      "Browser uses the window global object while Node.js uses the global object with process.env access",
    ],
  },
];
