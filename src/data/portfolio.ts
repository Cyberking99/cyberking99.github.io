export interface Project {
  id: string;
  featured: boolean;
  title: string;
  year: string;
  summary: string;
  stack: string;
  details: string[];
  liveUrl?: string;
  sourceUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
  location: string;
}

export interface BlogPost {
  id: string;
  date: string;
  readTime: string;
  title: string;
  summary: string;
  body: string[];
}

export const PORTFOLIO = {
  profile: {
    name: 'Kefas Kingsley',
    role: 'Software & Protocol Engineer',
    location: 'Jos, Nigeria',
    email: 'kefasiceking@gmail.com',
    homeBio: [
      'I build consensus clients and production backends. I’m a core contributor to gean, a lean Ethereum consensus client in Go, where I work on post-quantum signatures, peer discovery, and the Rust FFI layer.',
      'At Blockfuse Labs I lead the backend for Tokkenly, a stablecoin banking app on Base. Outside that, mostly Rust and Solidity: a Uniswap v4 hook, an Avalanche security analyzer, cross-chain intent settlement.'
    ],
    aboutBio: [
      'I am a software and protocol engineer based in Jos, Nigeria, with over six years of experience shipping production systems and open-source developer tooling.',
      'I’m a core contributor to gean, a lean Ethereum consensus client written in Go at @geanlabs. My work there has been XMSS post-quantum signing and validator key management, ENR and Discovery v5 peer discovery, and the Rust FFI layer that bridges the signature library into Go.',
      'At @blockfuselabs I lead the backend for Tokkenly, a stablecoin banking app on Base — a NestJS and Postgres service behind an API that moves real money for real users.',
      'Most of what the job actually is tends to be unglamorous: reading the spec until the edge cases are obvious, keeping state machines small enough to audit, and shipping the CI, Docker builds, and metrics dashboards alongside the protocol code — because a client nobody can run or observe isn’t finished.'
    ],
    now: [
      'Core contributor to gean, a lean Ethereum consensus client at @geanlabs.',
      'Leading backend for Tokkenly, stablecoin banking on Base, at @blockfuselabs.',
      'Post-quantum signatures in consensus, Uniswap v4 hooks, and Avalanche security tooling.'
    ]
  },

  /**
   * Sidebar Classical Jazz Track
   * Replace `public/audio/classical-jazz.mp3` with any jazz MP3 you like.
   */
  jazzTrack: {
    title: 'Midnight in Dm9',
    artist: 'Classical Jazz Quartet',
    src: '/audio/classical-jazz.mp3'
  },

  projects: [
    {
      id: 'gean',
      featured: true,
      title: 'gean',
      year: '2026',
      summary: 'Lean Ethereum consensus client for node operators, written in Go with post-quantum signatures.',
      stack: 'Go, Rust FFI, Ethereum Consensus, Post-Quantum',
      details: [
        'Core contributor to gean at @geanlabs, a lean consensus client built for Ethereum node operators.',
        'Implemented XMSS post-quantum signature verification, signing, and validator key management, including the leanSig Rust FFI bindings and their Go wrapper with cbindgen-generated headers.',
        'Added ENR and Discovery v5 peer discovery, and fixed a forkchoice bug that wrote state before signature verification had passed.',
        'Built the devnet observability stack (leanmetrics plus a Grafana dashboard), the multi-stage Docker build for the Rust/CGo toolchain, and the build, lint, spec-test, and security-audit CI workflows.'
      ],
      sourceUrl: 'https://github.com/geanlabs/gean'
    },
    {
      id: 'tokkenly',
      featured: true,
      title: 'Tokkenly',
      year: '2026',
      summary: 'Stablecoin banking app on Base — receive, send, spend, save, and invest from one digital dollar account.',
      stack: 'TypeScript, NestJS, Drizzle, PostgreSQL, Base',
      details: [
        'Lead backend engineer at @blockfuselabs, owning the Tokkenly API end to end.',
        'Built on NestJS over Fastify with Drizzle ORM and PostgreSQL, integrating Base through viem, with JWT authentication, a Swagger-documented API surface, and Sentry instrumentation in production.',
        'Tokkenly lets people hold digital dollars, get paid internationally, convert to local currency, and invest — built on Base, USDC, and Aave.'
      ],
      liveUrl: 'https://tokkenly.com'
    },
    {
      id: 'tenor',
      featured: true,
      title: 'Tenor',
      year: '2026',
      summary: 'Passkey RWA neobank on Stellar powered by a guarded SEP-40 NAV Oracle and Blend v2 credit line.',
      stack: 'Rust, Stellar, Soroban, Passkeys',
      details: [
        'Combines passkey-based onboarding with real-world asset primitives on Stellar.',
        'Integrates a guarded SEP-40 NAV Oracle, Blend v2 credit lines, and Protocol 30 Bell virtual accounts.'
      ],
      sourceUrl: 'https://github.com/Cyberking99/tenor'
    },
    {
      id: 'avax-guard',
      featured: true,
      title: 'avax-guard',
      year: '2026',
      summary: 'Avalanche-native static security analyzer: Slither detectors for vulnerabilities the general-purpose rules miss.',
      stack: 'Python, Slither, Static Analysis, Avalanche',
      details: [
        'A Slither detector suite purpose-built for Avalanche smart contracts, covering ICM/Teleporter, Avalanche Warp Messaging, Interchain Token Transfer, ACP-99 validator managers, and Subnet-EVM stateful precompiles.',
        'MIT licensed, with CI and published documentation, so teams can drop it into an existing Slither pipeline.'
      ],
      liveUrl: 'https://cyberking99.github.io/avax-guard/',
      sourceUrl: 'https://github.com/Cyberking99/avax-guard'
    },
    {
      id: 'yardstick',
      featured: false,
      title: 'Yardstick',
      year: '2026',
      summary: 'Uniswap v4 hook where curators are paid only for beating a passive benchmark, and have to prove it onchain.',
      stack: 'Solidity, Uniswap v4, Foundry',
      details: [
        'LP vault curators are normally paid a cut of fees whether or not their management added value. Yardstick settles performance against a passive benchmark onchain, so depositors can tell skill from luck.',
        'Built for the Atrium Academy Uniswap Hook Incubator (UHI11), on the Active Management & Curation theme.'
      ],
      sourceUrl: 'https://github.com/Cyberking99/Yardstick'
    },
    {
      id: 'qseal-402',
      featured: false,
      title: 'QSeal 402',
      year: '2026',
      summary: 'Post-quantum HTTP 402 payment gateway issuing verifiable NIST FIPS 204 ML-DSA-65 receipts.',
      stack: 'TypeScript, Post-Quantum, ML-DSA-65, x402',
      details: [
        'Agents paying APIs per call over HTTP 402 need to confirm a quote really came from the intended provider, and need receipts that stay provably authentic for years.',
        'QSeal 402 closes both gaps with ML-DSA-65 signatures, so neither the quote nor the receipt is forgeable once classical signatures are.',
        'Built for the QDay × DoraHacks Aevum Builder Challenge.'
      ],
      sourceUrl: 'https://github.com/Cyberking99/qseal-402'
    },
    {
      id: 'recoil',
      featured: false,
      title: 'Recoil',
      year: '2026',
      summary: 'Cross-chain intents where solver repayment is settled by a Reactive contract — no relayer, no optimistic oracle.',
      stack: 'Solidity, Reactive Network, Cross-chain',
      details: [
        'Two-way intent settlement between Unichain Sepolia and Base Sepolia, resolved by a single reactive contract on Reactive Lasna seconds after the fill.',
        'Removes the trusted relayer and the challenge window that cross-chain intent systems usually depend on. Built for the Reactive Omni Buildathon.'
      ],
      liveUrl: 'https://recoil.recoil-worker.workers.dev',
      sourceUrl: 'https://github.com/Cyberking99/recoil'
    },
    {
      id: 'arcstocks',
      featured: false,
      title: 'arcstocks',
      year: '2026',
      summary: 'Synthetic, USDC-settled US equity exposure on Arc with Foundry contracts and an automated keeper.',
      stack: 'Solidity, Foundry, DeFi',
      details: [
        'Provides synthetic US equity exposure settled in USDC on Arc.',
        'Built end-to-end with Foundry smart contracts, an automated keeper service, and a web interface.'
      ],
      sourceUrl: 'https://github.com/Cyberking99/arcstocks'
    },
    {
      id: 'elemental-clash',
      featured: false,
      title: 'Elemental Clash',
      year: '2026',
      summary: 'Browser 2.5D fighting game with authoritative 60 Hz online matches on Cloudflare Durable Objects.',
      stack: 'TypeScript, Phaser 3, Cloudflare Workers, Durable Objects',
      details: [
        'Online versus runs on authoritative 60 Hz match rooms backed by SQLite Durable Objects with hibernation WebSockets, plus matchmaking by quick match or room code.',
        'Also ships an offline solo tower against adaptive CPU tiers and local two-player, in a pnpm workspace with a React shell around the Phaser client.'
      ],
      liveUrl: 'https://elemental-clash-amber.vercel.app',
      sourceUrl: 'https://github.com/Cyberking99/elemental-clash'
    },
    {
      id: 'portwatch',
      featured: false,
      title: 'portwatch',
      year: '2026',
      summary: 'Lightweight Go CLI utility for inspecting active local ports and terminating processes cleanly.',
      stack: 'Go, CLI, Systems',
      details: [
        'Fast terminal utility for viewing listening local ports and stopping stuck processes without remembering netstat/lsof flags.'
      ],
      sourceUrl: 'https://github.com/Cyberking99/portwatch'
    },
    {
      id: 'libp2p-chat',
      featured: false,
      title: 'libp2p_chat',
      year: '2025',
      summary: 'Peer-to-peer chat application built with Rust and libp2p for decentralized, censorship-resistant messaging.',
      stack: 'Rust, libp2p, P2P',
      details: [
        'Uses libp2p transport and peer discovery in Rust for direct, serverless messaging between peers.'
      ],
      sourceUrl: 'https://github.com/Cyberking99/libp2p_chat'
    },
    {
      id: 'microgigs',
      featured: false,
      title: 'MicroGigs',
      year: '2025',
      summary: 'Decentralized task marketplace enabling trustless micro-task creation, escrow, and on-chain fulfillment.',
      stack: 'Solidity, TypeScript, Web3',
      details: [
        'Smart-contract escrow and web interface allowing posters and contributors to settle micro-tasks on-chain without intermediaries.'
      ],
      liveUrl: 'https://micro-gigs.vercel.app',
      sourceUrl: 'https://github.com/Cyberking99/MicroGigs'
    }
  ] as Project[],

  experience: [
    {
      period: '2025 — Now',
      role: 'Core Protocol Contributor',
      company: 'Gean Labs',
      location: 'Remote',
      summary: 'Research and development of gean, a Lean Ethereum Consensus Client written in Go.',
      highlights: [
        'Implemented XMSS post-quantum signing, signature verification, and validator key management, including the leanSig Rust FFI bindings and Go wrapper.',
        'Added ENR and Discovery v5 peer discovery, and fixed a forkchoice bug that persisted state before signature verification.',
        'Built devnet observability with leanmetrics and Grafana, the multi-stage Docker build for the Rust/CGo toolchain, and the project’s CI workflows.'
      ]
    },
    {
      period: '2024 — Now',
      role: 'Software Engineer',
      company: 'Blockfuse Labs',
      location: 'Jos, Nigeria',
      summary: 'Leading backend engineering for Tokkenly and building Web3 developer tooling.',
      highlights: [
        'Lead backend engineer for Tokkenly, a stablecoin banking app on Base — owning the NestJS, Drizzle, and PostgreSQL API service from schema to production deployment.',
        'Architected and refactored multiple codebases—including new components in Rust—to improve scalability, maintainability, and performance across critical backend and decentralized systems.',
        'Developed and deployed RESTful APIs and blockchain-integrated applications using Node.js and Solidity for decentralized features and authentication flows.'
      ]
    },
    {
      period: '2024 — 2025',
      role: 'Backend Engineer',
      company: 'STIM APP',
      location: 'Remote',
      summary: 'Performance optimization, backend refactoring, and server telemetry.',
      highlights: [
        'Refactored the existing codebase to improve speed and efficiency, delivering measurable performance gains in production.',
        'Implemented server administration and maintenance protocols with continuous monitoring of CPU, memory, and network traffic metrics.'
      ]
    },
    {
      period: '2021 — 2024',
      role: 'Software Engineer / Server Administrator',
      company: 'Highlifeng Media',
      location: 'Abuja, Nigeria',
      summary: 'Server infrastructure management and large-scale web application development.',
      highlights: [
        'Managed and maintained server infrastructure, conducting health checks and diagnostics to resolve network and performance bottlenecks.',
        'Developed web applications and custom plugins interfacing with a large-scale WordPress platform to improve functionality and scalability.'
      ]
    },
    {
      period: '2021 — 2024',
      role: 'Software Engineer',
      company: 'Corestream Networks & Robotics',
      location: 'Jos, Nigeria',
      summary: 'Delivered scalable client applications with robust backend architectures.',
      highlights: [
        'Collaborated with engineering teams to design and ship scalable backend services and client applications.'
      ]
    },
    {
      period: '2020 — 2025',
      role: 'C.T.O & Software Engineer',
      company: 'Giffi Tech Ltd',
      location: 'Jos, Nigeria',
      summary: 'Technical leadership, architecture decisions, and quality assurance.',
      highlights: [
        'Oversaw technology strategy and product development, evaluating and adopting new tooling to improve reliability and usability.'
      ]
    },
    {
      period: '2017 — 2018',
      role: 'Web Developer',
      company: 'AHEAD-NG',
      location: 'Jos, Nigeria',
      summary: 'Frontend development and custom WordPress engineering.',
      highlights: [
        'Built web pages in HTML, CSS, and JavaScript and developed a custom WordPress theme and plugins for the organization.'
      ]
    }
  ] as ExperienceItem[],

  education: [
    {
      period: '2019 — 2025',
      degree: 'B.Sc. Computer Science',
      school: 'University of Jos',
      location: 'Jos, Nigeria'
    }
  ] as EducationItem[],

  skills: [
    { label: 'Systems & Backend', value: 'Rust, Go, Solidity, TypeScript, JavaScript, Python, PHP, Node.js, NestJS, Laravel' },
    { label: 'Blockchain & Protocols', value: 'Ethereum, Base, Avalanche, Stellar, Solana, Starknet, Uniswap v4, Foundry, Soroban, libp2p' },
    { label: 'Security & Tooling', value: 'Slither detectors, static analysis, post-quantum signatures (XMSS, ML-DSA), Rust↔Go FFI' },
    { label: 'Infrastructure', value: 'RESTful APIs, Linux (Ubuntu, CentOS, RockyLinux), Docker, Cloudflare Workers & Durable Objects, CI/CD' },
    { label: 'Databases', value: 'PostgreSQL, MySQL, MongoDB, Drizzle ORM' }
  ],

  writing: [
    {
      id: 'xmss-ffi-consensus',
      date: '2026',
      readTime: '5 min',
      title: 'Post-quantum signatures across a Rust↔Go FFI boundary',
      summary: 'Notes on wiring an XMSS signature library into a Go consensus client without losing your footing.',
      body: [
        'Lean Ethereum consensus replaces BLS with hash-based post-quantum signatures, and the reference implementation of those primitives lives in Rust. A client written in Go therefore has to cross an FFI boundary on the hottest correctness path it has: deciding whether a signed message is real.',
        'Hand-written C headers rot the moment the Rust side changes a struct. Generating them with cbindgen makes the boundary a build artifact rather than a thing to remember, and a multi-stage Docker build keeps the Rust toolchain out of the final image while still letting CGo link against it.',
        'The subtler lesson was about ordering, not bindings: verification is only a safety property if nothing durable happens before it returns. A forkchoice path that writes state and then checks the signature is still wrong even when the check is perfect.'
      ]
    },
    {
      id: 'optimistic-rollup-notes',
      date: '2025',
      readTime: '5 min',
      title: 'Architecture notes on Ethereum optimistic rollups',
      summary: 'Design trade-offs across state commitments, fraud proofs, and data availability on Layer 2.',
      body: [
        'Designing an optimistic rollup forces you to be explicit about where trust lives: execution happens off-chain, while settlement and data availability anchor back to Ethereum L1.',
        'The core loop—sequencer batching, deterministic state transition verification, and challenge-window fraud proofs—rewards minimal, auditable state machines over complex abstractions.',
        'Full architecture notes and design exploration are available on GitHub at Cyberking99/optimistic-rollup.'
      ]
    },
    {
      id: 'p2p-messaging-libp2p',
      date: '2025',
      readTime: '4 min',
      title: 'Peer-to-peer messaging with Rust and libp2p',
      summary: 'Notes on peer discovery, gossip protocols, and encrypted transport without a central broker.',
      body: [
        'Removing the central server from a chat application immediately surfaces the hard parts of distributed systems: peer identity, NAT traversal, and reliable pub/sub delivery.',
        'libp2p provides modular building blocks—Noise encryption, Yamux multiplexing, and Gossipsub—that let a small Rust binary form a resilient peer-to-peer mesh.'
      ]
    }
  ] as BlogPost[],

  socials: [
    { label: 'GitHub', handle: 'Cyberking99', url: 'https://github.com/Cyberking99' },
    { label: 'LinkedIn', handle: '/in/itzkingkc', url: 'https://linkedin.com/in/itzkingkc' },
    { label: 'X', handle: '@0xkingkc', url: 'https://x.com/0xkingkc' },
    { label: 'geanlabs', handle: 'github.com/geanlabs', url: 'https://github.com/geanlabs' },
    { label: 'Blockfuse Labs', handle: 'github.com/blockfuselabs', url: 'https://github.com/blockfuselabs' }
  ]
};
