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
      period: 'Current',
      role: 'Core Protocol Contributor',
      company: 'geanlabs',
      location: 'Remote',
      summary: 'Core contributor to gean, a lean Ethereum consensus client written in Go.',
      highlights: [
        'Contributing to lean Ethereum consensus infrastructure designed for lightweight node operation.',
        'Working on consensus specifications, post-quantum cryptography primitives, and Go systems performance.'
      ]
    },
    {
      period: 'Current',
      role: 'Software & Web3 Engineer',
      company: 'Blockfuse Labs',
      location: 'Jos, Nigeria',
      summary: 'Building Web3 products, smart contracts, and developer infrastructure.',
      highlights: [
        'Shipping production smart contracts, backend services, and developer tooling across EVM and multi-chain ecosystems.',
        'Collaborating on open-source blockchain protocols and mentoring builders across the local Web3 engineering community.'
      ]
    },
    {
      period: '6+ Years',
      role: 'Full-Stack & Open Source Engineer',
      company: 'Independent & Open Source',
      location: 'Nigeria',
      summary: 'Shipping production backend systems, indexers, DeFi protocols, and CLI tools.',
      highlights: [
        'Built open-source systems tools and indexers in Rust and Go including Spectra, portwatch, and libp2p_chat.',
        'Developed decentralized applications and payment infrastructure across Ethereum, Solana, Stellar, and Starknet.'
      ]
    }
  ] as ExperienceItem[],

  skills: [
    { label: 'Languages', value: 'Go, Rust, Solidity, TypeScript, PHP, Python' },
    { label: 'Protocol', value: 'Ethereum, Solana, Stellar, Starknet, Foundry, Hardhat, libp2p' },
    { label: 'Web & API', value: 'Node.js, NestJS, React, Next.js, Astro' },
    { label: 'Infra', value: 'PostgreSQL, MongoDB, Docker, Linux, Git' }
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
    { label: 'X', handle: '@0xkingkc', url: 'https://x.com/0xkingkc' },
    { label: 'geanlabs', handle: 'github.com/geanlabs', url: 'https://github.com/geanlabs' },
    { label: 'Blockfuse Labs', handle: 'github.com/blockfuselabs', url: 'https://github.com/blockfuselabs' }
  ]
};
