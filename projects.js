// The first six projects appear on the home page. URLs live in links.js.
// Each entry contains an ID, name, area, context, technologies, summary and project notes.
const projects = [
  [
    'sptc', 'SPTC Report Platform', 'Backend & cloud', 'Graduate research',
    'Django, PostgreSQL, Google Cloud, Redis, Celery, Azure OpenAI, PyMuPDF, Docker',
    'Replaced email-based report reviews with a cloud platform for submissions, compliance checks and signatures.',
    'At the Southern Plains Transportation Center, I built the workflow from file upload through final approval. Authors upload directly to Cloud Storage using signed URLs. Background workers summarize each report and highlight potential compliance issues in the PDF for a human reviewer.',
    'I added sequential sign-offs, file fingerprints and an audit trail so the team can trace each approval to a specific document. Failed processing jobs can be retried without restarting the submission.'
  ],
  [
    'compiler', 'Typed Python Compiler', 'Systems', 'Personal project',
    'Python, C++17, GCC, Static analysis, Compiler design',
    'Built a compiler that turns a typed subset of Python into native programs that run without a Python installation.',
    'I wrote a type checker, an intermediate representation and a C++17 code generator. The compiler reports errors at the source line and simplifies constant expressions and unreachable branches while preserving arithmetic overflow checks.',
    'Across 12 local trials of recursive Fibonacci(30), the compiled program took a median 48.7 ms versus 343.8 ms for CPython 3.11. Both numbers include startup and output on the same Windows laptop. Compilation was timed separately.'
  ],
  [
    'face-lab', 'Face Lab', 'AI & data', 'Research prototype',
    'OpenCV, FastAPI, React, Python, TypeScript, SQLite, PyAV, WebSockets',
    'Built a local face recognition tool that lets reviewers jump from a match to the exact moment it appears in a video.',
    'I used OpenCV to compare faces with an enrolled gallery and PyAV to preserve original video timestamps. Background jobs save results as they arrive. Reviewers can correct suggested groups of unknown faces, and the live camera path processes frames without recording them.',
    'On a single 512 × 512 test image, CPU inference took a median 38 ms over five warm runs. The project includes 76 backend checks and 12 client lifecycle tests.'
  ],
  [
    'research-desk', 'Research Desk', 'AI & data', 'Research prototype',
    'Python, FastAPI, PostgreSQL, Supabase, JavaScript',
    'Built a stock and ETF research tool that explains why candidates pass or fail screening and tracks what happened next.',
    'I separated numerical screening from optional AI review. Two reviewers independently assess the same evidence before comparing risk findings. The system records missing evidence, rejected ideas and the original assumptions behind each accepted position.',
    'The journal keeps closed and losing positions in its scorecards and flags stale valuations. The application supports research and manual records only. It has no brokerage connection.'
  ],
  [
    'pr-workspace', 'PR Workspace', 'Applications', 'Local prototype',
    'Node.js, SQLite, JavaScript, Role-based access control',
    'Designed a workspace where PR teams can plan campaigns, route drafts for approval and keep case evidence separate.',
    'I tied approval to the exact revision a client reviewed. Editing an attachment creates a new revision and resets the decision. Evidence files stay outside the client library, and each download request triggers another access check.',
    'The local build has 112 recorded passing checks across permissions, recovery, file handling and interface rendering. It simulates user roles and keeps external publishing disconnected.'
  ],
  [
    'business-atlas', 'Business Atlas', 'AI & data', 'Personal project',
    'JavaScript, Cloudflare Workers, TF-IDF, RSS, Latent semantic indexing',
    'Connected business news, documents and notes in a research workspace where readers can trace claims back to the source.',
    'I combined keyword search, related business terms and latent semantic indexing to retrieve passages without an AI API key. Each result explains its match, and researchers can attach the original text to a claim.',
    'Relationship maps and timelines connect people, companies and events. A dated market directory covers 500 companies and 503 listed securities from the November 2026 S&P 500 snapshot.'
  ],
  [
    'rag-chatbot', 'Conversation-Aware RAG Chatbot', 'AI & data', 'Internship',
    'Python, PostgreSQL, BM25, Embeddings, Reciprocal rank fusion',
    'Built retrieval for a customer support chatbot so follow-up questions can refer to details from earlier messages.',
    'I combined keyword and embedding results using reciprocal rank fusion. A sliding window weights recent and semantically related messages to resolve ambiguous follow-ups. I also worked on masking personal information and evaluating retrieval and answer quality separately.'
  ],
  [
    'turtlebot', 'TurtleBot 4 Navigation', 'Systems', 'Team coursework',
    'Python, ROS 2, Gazebo, LiDAR, Odometry',
    'Developed a controller that uses laser scans to steer a simulated TurtleBot through corridors and around obstacles.',
    'Our team worked in a custom Gazebo environment. I iterated on steering and turning decisions and debugged coordinate frames, message bridges and startup order so the controller could respond directly to sensor readings without a global route planner.'
  ],
  [
    'videoqa', 'Long-Context VideoQA', 'AI & data', 'Research prototype',
    'Python, PySceneDetect, PyAV, Pillow, Multiprocessing',
    'Built a pipeline that indexes selected video frames by timestamp for research on answering questions about long videos.',
    'The indexer detects shot boundaries, subdivides long scenes and extracts frames in parallel. A similarity check removes near-duplicates while retaining links to the original timestamps. In a six-second test, the pipeline kept seven of 15 sampled frames. This implementation covers indexing. Answer generation and learned frame selection remain future work.'
  ],
  [
    'collabo', 'Collabo', 'Systems', 'Personal project',
    'React, Yjs, WebRTC, TypeScript, IndexedDB, WebSockets, Redis, Cloud Run, Pyodide',
    'Built a collaborative office suite that keeps edits on device and merges changes when teammates reconnect.',
    'Yjs resolves concurrent document and slide edits while IndexedDB persists local work. I connected WebSocket sessions through Redis Pub/Sub and added a shared whiteboard, WebRTC calls, screen sharing and in-browser code execution.'
  ],
  [
    'queue-simulation', 'Distributed Queue Simulation', 'Systems', 'Coursework',
    'Python, Graph algorithms, Event-driven simulation',
    'Studied message queues on graph workloads with roughly 875,000 nodes and 5.1 million edges.',
    'I built an event-driven simulator and collected queue statistics over windows of 10, 100 and 1,000 events. Comparing those windows let me examine how the sampling interval changes the behavior visible in a performance trace.'
  ],
  [
    'semantic-search', 'Hybrid Semantic Search', 'AI & data', 'Professional work',
    'FastAPI, FAISS, PyTorch, Python, Transformers, BM25, SQLite',
    'Combined exact-term and vector search to find relevant passages even when a query uses different wording from the source.',
    'I split documents into overlapping token windows, merged BM25 and FAISS rankings with reciprocal rank fusion and reranked candidates using a cross-encoder. Content hashes let the indexer skip unchanged documents on subsequent imports.'
  ],
  [
    'code-review', 'Private LLM Code Review', 'Backend & cloud', 'Personal project',
    'FastAPI, RunPod, GitHub API, Python, SQLAlchemy, Qwen2.5-Coder',
    'Connected a self-hosted code model to GitHub so reviewers can inspect automated findings alongside a pull request.',
    'A FastAPI service receives webhook events, extracts changes from the diff and sends them to Qwen2.5-Coder-32B on a GPU worker. The service can post contextual comments back to GitHub for a developer to review.'
  ],
  [
    'lumina', 'Lumina', 'AI & data', 'Personal project',
    'Python, faster-whisper, OpenCV, SQLite, PyAudio, pywin32, Claude',
    'Created a Windows voice assistant that can inspect the screen and carry out desktop or editor tasks by voice.',
    'I connected wake-word detection to local transcription, then routed requests to a language model or a specific action. SQLite retains conversation context so a user can ask follow-up questions about the same task.'
  ],
  [
    'moja', 'Moja Voice Concierge', 'Applications', 'Team hackathon · AI-assisted development',
    'TypeScript, Next.js, Twilio, Prisma, SQLite',
    'Designed a voice concierge that guides callers through identity checks, scheduling and booking requests.',
    'Our team modeled the call as a sequence of explicit states for verification, intent discovery, action and handoff. The design uses a PIN before personalized actions and persists conversation state across steps.'
  ],
  [
    'reelforge', 'ReelForge', 'Applications', 'Personal project · AI-assisted development',
    'Next.js, TypeScript, RunPod, Supabase, Tailwind CSS, ElevenLabs',
    'Designed a video studio that breaks a long script into episodes, scenes and individual shots for rendering.',
    'I connected language-model storyboarding to queued GPU jobs with camera controls. A browser player assembles the clips and synchronizes narration so viewers can follow the story across shots and episodes.'
  ],
  [
    'pulse', 'Pulse Event Discovery', 'Backend & cloud', 'Personal project',
    'PostGIS, NestJS, Meilisearch, Next.js, PostgreSQL, Redis',
    'Built location-aware event search with filters for nearby activities, map boundaries and keywords.',
    'PostGIS runs radius and bounding-box queries while Meilisearch handles text matching. I added Redis caching for repeated searches and an organizer dashboard for managing the events that appear in local feeds.'
  ],
  [
    'codeinterview', 'CodeInterview', 'Systems', 'Personal project',
    'Node.js, WebRTC, Docker, Express, WebSockets, JavaScript',
    'Built a technical interview workspace with a shared editor, live calls and isolated code execution.',
    'Operational transformation keeps code edits synchronized while remote cursors show where each participant is working. I ran submissions in short-lived containers with networking disabled and added evaluation rubrics and AI-assisted feedback reports.'
  ],
  [
    'crawler', 'Distributed Web Scraping Service', 'Backend & cloud', 'Professional work',
    'Python, aiohttp, FastAPI, Beautiful Soup, SQLite',
    'Built an asynchronous crawler that collects and deduplicates web content for downstream search indexes.',
    'I separated site-specific parsing from concurrent work queues so new sources could reuse the same scheduling logic. The crawler tracks discovered links, observes robots.txt rules and applies rate limits and backoff per domain.'
  ],
  [
    'nexus', 'Nexus Search Dashboard', 'Applications', 'Professional work',
    'JavaScript, REST APIs, HTML, CSS',
    'Gave operators one place to trace a document from crawl and ingestion through indexing and search.',
    'I connected job status, live worker logs and crawler controls to the same interface as relevance diagnostics. An operator can investigate a missing result by checking the import and index before changing retrieval settings.'
  ],
  [
    'swazi-uber', 'Swazi-Uber', 'Applications', 'Personal project',
    'React, Firebase, Leaflet, Next.js, TypeScript, Zustand',
    'Modeled ride dispatch from a passenger request through driver assignment, route selection and trip progress.',
    'I synchronized driver availability and trip state with Firebase and plotted vehicle positions and suggested routes in Leaflet. A driver view and tiered fare estimates complete the dispatch simulation.'
  ],
  [
    'splitfare', 'SplitFare', 'Backend & cloud', 'Personal project',
    'Django REST Framework, PostgreSQL, Android, Python, SQLite',
    'Built a shared expense ledger that simplifies who pays whom after a group makes several purchases.',
    'I represented outstanding balances as a graph and simplified the debts to reduce repayments. Transactional ledger updates keep balances consistent as the Android client submits purchases through the REST API.'
  ],
  [
    'trackr', 'Trackr', 'Applications', 'Personal project',
    'Flask, SQLAlchemy, PostgreSQL, Python, SQLite, JWT',
    'Built a job search tracker that turns application records into a Kanban board and a breakdown of hiring stages.',
    'A token-authenticated API supports application updates and multi-criteria filters. I configured the data layer to use PostgreSQL for hosted setups and SQLite for lightweight local use.'
  ],
  [
    'hair-try-on', 'Hair Color Try-On', 'Applications', 'Image processing prototype',
    'TypeScript, OpenCV, FastAPI, Python',
    'Created a split-view editor for comparing eight hair shades, highlights and ombré on a synthetic portrait.',
    'I estimated the hair region from face position and brightness, then adjusted pixel colors while preserving shadows and highlights. The editor exports a full preview. The mask is tuned to one synthetic sample and does not accept personal uploads.'
  ],
  [
    'age-study', 'Age Study', 'AI & data', 'Private evaluation prototype',
    'Python, FastAPI, OpenCV, Docker',
    'Built a password-protected portrait preparation workflow for evaluating an age-editing model.',
    'The service checks for one face, aligns the portrait and processes uploads in memory. I wrote an HRFAE adapter and tested the workflow with a substitute model. Real age generation remains unverified, and the evaluation is private.'
  ],
  [
    'birthday-broadcast', 'The Birthday Broadcast', 'Applications', 'Creative development',
    'JavaScript, Canvas, Web Audio, HTML, CSS',
    'Created an interactive broadcast that moves from a race to a news bulletin, a live call and a highlight reel.',
    'I coordinated audio cues, video playback and animated overlays with a browser-based player. The viewer can interact with individual segments, and the transitions respect reduced-motion preferences.'
  ],
  [
    'weather', 'Global Weather Dashboard', 'Applications', 'Personal project',
    'JavaScript, Open-Meteo, CSS, HTML, LocalStorage',
    'Combined hourly and weekly forecasts with air quality and UV readings for any saved city.',
    'I connected city autocomplete and optional browser geolocation to Open-Meteo. The dashboard stores favorite places locally, supports unit switching and puts particulate matter and ozone readings alongside the forecast.'
  ],
  [
    'novacalc', 'NovaCalc Pro', 'Applications', 'Personal project',
    'Python, Tkinter, Math library',
    'Built a desktop calculator with scientific functions, memory controls and a browsable calculation history.',
    'I added keyboard and numpad shortcuts, clipboard support and adaptive text sizing so users can reuse previous answers and work through long expressions without switching input methods.'
  ],
  [
    'online-shop', 'Online Shop', 'Applications', 'Storefront prototype',
    'JavaScript, HTML, CSS, LocalStorage',
    'Built an apparel and accessories storefront with product search, variant selection and a persistent shopping cart.',
    'I added debounced search, category filters and price sorting to the catalog. The cart remembers selections across visits, displays shipping progress and generates a receipt after checkout validation.'
  ]
].map(([id, title, area, context, stack, summary, ...notes]) =>
  ({ id, title, area, context, stack: stack.split(', '), summary, notes }));
