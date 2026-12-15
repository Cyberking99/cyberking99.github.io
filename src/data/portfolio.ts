export interface Project {
  id: string;
  featured: boolean;
  title: string;
  year: string;
  summary: string;
  stack: string;
  details: string[];
  liveUrl?: string;
  sourceUrl: string;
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
      'I’m a Software & Protocol Engineer with 6+ years of experience building production systems, blockchain infrastructure, and decentralized applications.',
      'Currently contributing to lean Ethereum consensus (@geanlabs) and building Web3 developer infrastructure (@blockfuselabs) in Go, Rust, and Solidity.'
    ],
    aboutBio: [
      'I am a Software & Protocol Engineer based in Jos, Nigeria with over six years of experience shipping production systems, blockchain protocols, and open-source developer tooling.',
      'My core focus is systems programming in Go and Rust, consensus protocols, post-quantum cryptography, and high-performance blockchain indexers.',
      'I’m a core contributor to gean—a lean Ethereum consensus client at @geanlabs—and build Web3 products and developer infrastructure at @blockfuselabs.',
      'Across Ethereum, Solana, Stellar, and Starknet, I enjoy working close to the protocol layer: peer-to-peer networking with libp2p, smart contract architecture with Foundry, and lightweight CLI tools.'
    ],
    now: [
      'Core contributor to gean (lean Ethereum consensus client) at @geanlabs.',
      'Building Web3 products and developer infrastructure at @blockfuselabs.',
      'Exploring post-quantum cryptography, high-performance Rust indexers, and Stellar DeFi.'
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
      summary: 'Lean Ethereum consensus client for node operators, built in Go with post-quantum cryptography.',
      stack: 'Go, Ethereum, Consensus, Post-Quantum',
      details: [
        'Core contributor to gean at @geanlabs, building a lean consensus client tailored for Ethereum node operators.',
        'Focused on protocol correctness, clean Go systems architecture, and post-quantum Ethereum consensus infrastructure.'
      ],
      sourceUrl: 'https://github.com/geanlabs/gean'
    },
    {
      id: 'spectra',
      featured: true,
      title: 'Spectra',
      year: '2026',
      summary: 'High-performance open-source Ethereum indexer in Rust for extracting block, transaction, and event data.',
      stack: 'Rust, Ethereum, Indexer',
      details: [
        'Extracts block, transaction, and event log data safely and efficiently without requiring developers to run a full client.',
        'Built in Rust for developers, researchers, and small teams needing reliable, low-overhead on-chain data.'
      ],
      sourceUrl: 'https://github.com/Cyberking99/Spectra'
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
    },
    {
      id: 'dotpay',
      featured: false,
      title: 'DotPay',
      year: '2026',
      summary: 'Simple payments on Stellar — send, receive, and get paid via usernames or links.',
      stack: 'Stellar, Payments, Web3',
      details: [
        'Removes raw wallet address friction by letting Stellar users send and request payments through readable usernames and shareable links.'
      ],
      sourceUrl: 'https://github.com/Cyberking99/DotPay'
    },
    {
      id: 'stark-agent',
      featured: false,
      title: 'Stark Agent',
      year: '2025',
      summary: 'AI-powered interface for interacting with the Starknet blockchain and smart contracts.',
      stack: 'JavaScript, Starknet, AI',
      details: [
        'Natural-language interface for executing Starknet operations and inspecting smart contract state.'
      ],
      liveUrl: 'https://stark-agent.vercel.app',
      sourceUrl: 'https://github.com/Cyberking99/Stark-Agent'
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
        'Contributing to the research and development of gean — a Lean Ethereum Consensus Client written in Go.',
        'Working on lean Ethereum consensus specifications, post-quantum cryptography primitives, and Go systems performance.'
      ]
    },
    {
      period: '2024 — Now',
      role: 'Software Engineer',
      company: 'Blockfuse Labs',
      location: 'Jos, Nigeria',
      summary: 'Architecting backend systems, decentralized applications, and Web3 developer tooling.',
      highlights: [
        'Architected and refactored multiple codebases—including new components in Rust—to improve scalability, maintainability, and performance across critical backend and decentralized systems.',
        'Developed and deployed RESTful APIs and blockchain-integrated applications using Node.js and Solidity for decentralized features and authentication flows.',
        'Built full-stack decentralized applications and developer tooling across the Ethereum and Web3 ecosystem.'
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
    { label: 'Blockchain & Protocols', value: 'Ethereum, Solana, Stellar, Starknet, Foundry, Hardhat, libp2p, dApps' },
    { label: 'Infrastructure', value: 'RESTful APIs, Linux (Ubuntu, CentOS, RockyLinux), Docker, Performance & Scalability' },
    { label: 'Databases', value: 'PostgreSQL, MySQL, MongoDB' }
  ],

  writing: [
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
      id: 'rust-ethereum-indexing',
      date: '2026',
      readTime: '4 min',
      title: 'Building a lightweight Ethereum indexer in Rust',
      summary: 'Extracting blocks, transactions, and logs cleanly without running a full archive node.',
      body: [
        'Many teams only need reliable access to specific contract events and block metadata, yet end up operating heavy indexing stacks.',
        'With Spectra, the goal was a fast, open-source Rust pipeline that streams and decodes block, transaction, and event data with predictable memory usage and clear failure recovery.'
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
