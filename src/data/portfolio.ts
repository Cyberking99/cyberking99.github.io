export interface CaseSection {
  heading: string;
  body: string[];
}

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
  /** Who the work was for: an employer, a lab, or the event it was built at. */
  attribution?: string;
  role?: string;
  timeline?: string;
  team?: string;
  /** Screenshot under public/work/. Projects without a UI fall back to a text card. */
  image?: string;
  sections?: CaseSection[];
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
      attribution: 'Gean Labs',
      role: 'Core protocol contributor',
      timeline: '2025 — now',
      team: 'Core contributor, team of 12',
      summary: 'Lean Ethereum consensus client for node operators, written in Go with post-quantum signatures.',
      stack: 'Go, Rust FFI, Ethereum Consensus, Post-Quantum',
      details: [
        'Core contributor to gean at @geanlabs, a lean consensus client built for Ethereum node operators.',
        'Implemented XMSS post-quantum signing and the Rust FFI layer, ENR and Discovery v5 peer discovery, and the project’s observability and CI.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Lean Ethereum replaces BLS with hash-based post-quantum signatures, and the reference implementation of those primitives is written in Rust. gean is written in Go. That puts an FFI boundary directly on the hottest correctness path a consensus client has: deciding whether a signed message is real.',
            'The client is still in development and has no runnable node yet, so the work is about getting the primitives, the peer layer and the build right before there is anything to run.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'XMSS post-quantum signature verification, signing, and validator key management, including the leanSig Rust FFI bindings and their Go wrapper. C headers are generated with cbindgen, so the boundary is a build artifact rather than something to keep in sync by hand.',
            'ENR and Discovery v5, which gave the client real peer discovery, and the fix for the peering and finalization regression that followed the ENR integration.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'A forkchoice fix removing a premature state write that happened before signature verification had passed. Verification is only a safety property if nothing durable happens before it returns.',
            'The devnet observability stack — leanmetrics plus a Grafana dashboard — along with a multi-stage Docker build so the Rust toolchain stays out of the final image while CGo can still link against it.',
            'The build, lint, spec-test and security-audit CI workflows, and the hive test-driver fixture decoding once it drifted from the devnet5 schema.'
          ]
        }
      ],
      sourceUrl: 'https://github.com/geanlabs/gean'
    },
    {
      id: 'tokkenly',
      featured: true,
      title: 'Tokkenly',
      year: '2026',
      attribution: 'Blockfuse Labs',
      role: 'Lead backend engineer',
      timeline: 'Aug 2026 — now',
      team: 'Backend lead on a product team',
      image: '/work/tokkenly.webp',
      summary: 'Stablecoin banking app on Base — receive, send, spend, save, and invest from one digital dollar account.',
      stack: 'TypeScript, NestJS, Drizzle, PostgreSQL, Base',
      details: [
        'Lead backend engineer at @blockfuselabs, owning the Tokkenly API end to end.',
        'NestJS over Fastify with Drizzle and PostgreSQL, integrating Base through viem, with JWT auth, a Swagger-documented API, and Sentry in production.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Where you live and how you get paid still decides what you can do with your money. Someone earning in dollars from abroad waits on transfers and loses margin converting; someone earning locally has no straightforward route into dollar savings or global markets.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'I lead the backend. Tokkenly gives people a digital dollar account built on Base, USDC and Aave: receive international payments, hold and save in dollars, convert to local currency, spend, and invest from the same balance.',
            'My side of it is the API the apps run on — schema, services, authentication, and the integrations with the chain and with payment rails — owned from first migration through production.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'NestJS on the Fastify platform, with Drizzle ORM over PostgreSQL and schema changes managed as migrations. Chain reads and writes go through viem.',
            'JWT authentication, a Swagger-documented API surface so the mobile and web clients work against one contract, Sentry for error tracking, and deployment through Render.'
          ]
        }
      ],
      liveUrl: 'https://tokkenly.com'
    },
    {
      id: 'tenor',
      featured: true,
      title: 'Tenor',
      year: '2026',
      attribution: 'Stellar Hacks: Full Orbit',
      role: 'Solo build',
      timeline: 'Dec 2026',
      team: 'Solo',
      summary: 'Passkey RWA neobank on Stellar — spend against tokenized Treasuries without selling them.',
      stack: 'Rust, Soroban, Stellar Protocol 30, Blend v2, Passkeys',
      details: [
        'A passkey neobank on Stellar Protocol 30 backed by a guarded SEP-40 NAV oracle and a Blend v2 credit line.',
        'Built for Stellar Hacks: Full Orbit, with the nav-oracle contract deployed to mainnet against live RedStone and Reflector feeds.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Stellar holds billions in tokenized real-world assets, but its Blend RWA lending pools hold a tiny fraction of that. The blocker is pricing: T-bill funds publish a net asset value once per business day, so the number sits stale overnight and across weekends.',
            'Lending pools need continuous, manipulation-resistant prices. Feed them a daily NAV and you either liquidate borrowers on a weekend print or leave the pool exposed to a bad one.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'A SEP-40 NAV oracle that accrues yield smoothly between daily updates, cross-checks external feeds while normalising their mixed decimals, and clamps abnormal jumps. It exposes a guard report, so new borrows tighten or pause on staleness or divergence while the liquidation price stays safe.',
            'On top of that, a credit router over Blend v2: atomic borrow-to-pay in one transaction, atomic deleverage, and repayments that are always open. The front end is a passkey neobank — seedless onboarding with smart accounts, labelled virtual deposit addresses, and a delegated policy that lets a keeper deleverage before liquidation.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'Five Soroban contracts in Rust: nav-oracle, credit-router, protect-policy, and two testnet stand-ins for institutional T-bill funds, which are mainnet-only and allowlisted.',
            'The stand-ins are marked as mocks in the repo rather than dressed up — they mirror the compliance properties of the real thing. The same nav-oracle WASM runs on Stellar mainnet reading live RedStone and Reflector feeds.'
          ]
        }
      ],
      sourceUrl: 'https://github.com/Cyberking99/tenor'
    },
    {
      id: 'avax-guard',
      featured: true,
      title: 'avax-guard',
      year: '2026',
      attribution: 'Open source',
      role: 'Author',
      timeline: 'Nov 2026',
      team: 'Solo',
      image: '/work/avax-guard.webp',
      summary: 'Avalanche-native static security analyzer: Slither detectors for vulnerabilities the general-purpose rules miss.',
      stack: 'Python, Slither, Static Analysis, Avalanche',
      details: [
        'A Slither detector suite built for Avalanche-specific contract vulnerabilities.',
        'MIT licensed, with CI and published documentation, so it drops into an existing Slither pipeline.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Slither is the default static analyzer for Solidity, but its detectors are written for general EVM patterns. Avalanche contracts have their own failure modes — cross-chain messaging, warp signatures, validator management — and the stock rules say nothing about them.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'A detector suite covering ICM and Teleporter, Avalanche Warp Messaging, Interchain Token Transfer, ACP-99 validator managers, Subnet-EVM stateful precompiles, and the Granite precompiles.',
            'It installs as a Slither plugin, so teams already running Slither in CI get the Avalanche rules without changing how they work.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'Python, MIT licensed, with continuous integration and documentation published from the repository so each detector has a page explaining what it catches and why it matters.'
          ]
        }
      ],
      liveUrl: 'https://kingkc.dev/avax-guard/',
      sourceUrl: 'https://github.com/Cyberking99/avax-guard'
    },
    {
      id: 'yardstick',
      featured: false,
      title: 'Yardstick',
      year: '2026',
      attribution: 'Atrium UHI11',
      role: 'Solo build on the Uniswap v4 template',
      timeline: 'Nov — Dec 2026',
      team: 'Solo',
      image: '/work/yardstick.webp',
      summary: 'Uniswap v4 hook where curators are paid only for beating a passive benchmark, and have to prove it onchain.',
      stack: 'Solidity, Uniswap v4, Foundry, Chainlink Automation',
      details: [
        'A Uniswap v4 hook for curated liquidity, built for the Atrium Academy Uniswap Hook Incubator (UHI11).',
        'Live on Unichain Sepolia with verified contracts and a settled epoch of real track record.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'LP vault managers are usually paid a cut of trading fees whether or not their active management added anything. A curator who rebalances badly and locks in impermanent loss still gets paid, and depositors have no way to tell skill from luck.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'Each vault is a concentrated-liquidity position held by the hook and run by a curator, with depositors holding ERC-6909 shares. At creation the hook fixes a passive reference position — the same range, held without changes — and a permanent dust position keeps that range’s fee accounting honest.',
            'Curators earn a performance fee only on returns above that benchmark, with a high-water mark, settled once per period at time-averaged prices. A Curator League ranks vaults on the same pool by measured alpha and routes new deposits toward the curators who actually beat the benchmark.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'Foundry, with a per-pool time-weighted tick accumulator written in beforeSwap, and epoch settlement driven by a Chainlink Automation upkeep.',
            'The deployment on Unichain Sepolia has real history rather than a fresh state: a curator narrowed one vault to ±120 ticks, 200 swaps generated fees, and the epoch settled. The narrow vault returned 1.80% against the benchmark’s 0.43%, so only that curator was paid — which is the whole point of the hook.'
          ]
        }
      ],
      liveUrl: 'https://yardstick-lime.vercel.app',
      sourceUrl: 'https://github.com/Cyberking99/Yardstick'
    },
    {
      id: 'qseal-402',
      featured: false,
      title: 'QSeal 402',
      year: '2026',
      attribution: 'QDay × DoraHacks',
      role: 'Solo build',
      timeline: 'Nov 2026',
      team: 'Solo',
      summary: 'Post-quantum HTTP 402 payment gateway issuing verifiable NIST FIPS 204 ML-DSA-65 receipts.',
      stack: 'TypeScript, Solidity, ML-DSA-65, x402',
      details: [
        'An x402 API gateway that signs every quote and receipt with post-quantum ML-DSA-65 keys.',
        'Built for the QDay × DoraHacks Aevum Builder Challenge.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Agents paying for APIs per call over HTTP 402 have two cryptographic gaps. Before sending funds, an agent needs to prove the quote really came from the intended provider. After paying, the receipt — a market quote, a compliance check — needs to stay provably authentic for years.',
            'Both are signature problems, and both outlive the window in which classical ECDSA signatures can be trusted against an adversary who harvests now and forges later.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'A gateway that returns a canonical invoice signed with ML-DSA-65 on an unpaid request. The agent verifies that signature locally and checks the provider’s registered key hash on chain before paying, so confirmation of payee happens before any funds move.',
            'Payment settles non-custodially from payer to payee, with the contract rejecting a mismatched key hash, an expired invoice, or a replay. On retry the gateway runs the endpoint, signs a canonical receipt, and anchors the receipt, response and signature hashes on chain. Anyone can paste a receipt into the verifier, or mutate a field in the tamper lab and watch verification fail.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'Solidity on QDay Aevum for key registration, settlement and anchoring, with unit and fuzz tests in Foundry. ML-DSA-65 signing and verification run through @noble/post-quantum in both Node and the browser.',
            'Full lattice verification does not fit in EVM gas limits before QDay’s native post-quantum precompiles land, so signatures are verified off-chain and client-side while hashes are anchored on-chain. That boundary is stated plainly in the repo rather than papered over.'
          ]
        }
      ],
      sourceUrl: 'https://github.com/Cyberking99/qseal-402'
    },
    {
      id: 'recoil',
      featured: false,
      title: 'Recoil',
      year: '2026',
      attribution: 'Reactive Omni Buildathon',
      role: 'Solo build',
      timeline: 'Dec 2026',
      team: 'Solo',
      image: '/work/recoil.webp',
      summary: 'Cross-chain intents where solver repayment is settled by a Reactive contract — no relayer, no optimistic oracle.',
      stack: 'Solidity, Foundry, Reactive Network, TypeScript',
      details: [
        'Two-way intent settlement between Unichain Sepolia and Base Sepolia, resolved by one reactive contract.',
        'Built for the Reactive Omni Buildathon, with a solver bot and a live dashboard.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Cross-chain intents need someone to tell the origin chain that the fill actually happened on the destination chain. That is normally a trusted relayer, or an optimistic oracle with a challenge window — a party to trust, or a delay to wait out.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'A user locks funds in an escrow on the origin chain. A solver fills on the destination chain, which emits an event. A reactive contract subscribed to that event requests a callback to the origin chain, and the escrow verifies the callback and releases funds to the solver — seconds after the fill, with no relayer in the path.',
            'Every chain hosts both an escrow and a settler, so intents run in both directions. Deadlines use timestamps rather than block counts, because Base Sepolia produces 200ms blocks.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'Foundry contracts with unit tests and an integration test covering the full open → fill → react → settle path, plus idempotent deploy scripts that reuse existing contracts.',
            'A TypeScript solver bot on viem watches for opened intents, checks the escrow, settler, pair, deadline and price before filling, then tracks the reactive settlement back. A Cloudflare Worker with a Durable Object indexer serves the dashboard and its per-hop latency timelines.'
          ]
        }
      ],
      liveUrl: 'https://recoil.recoil-worker.workers.dev',
      sourceUrl: 'https://github.com/Cyberking99/recoil'
    },
    {
      id: 'arcstocks',
      featured: false,
      title: 'arcstocks',
      year: '2026',
      attribution: 'Side project',
      role: 'Solo build',
      timeline: 'Oct 2026',
      team: 'Solo',
      summary: 'Synthetic, USDC-settled US equity exposure on Arc, with on-chain solvency accounting.',
      stack: 'Solidity, Foundry, Arc, USDC',
      details: [
        'Buy and sell synthetic USDC-settled price exposure to US equities on Arc, with no brokerage account.',
        'Foundry contracts, a keeper pushing oracle prices, and a web interface.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Buying US stocks from a market like Nigeria is slow, expensive, or simply unavailable. The friction is the account and the rails, not the price.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'A market contract that takes USDC and mints a token per ticker at the oracle price minus a fee, and burns it back for USDC from the reserve. Trades settle on Arc in a single block and gas is paid in USDC, so a user holds one asset throughout.',
            'Solvency is on chain and checkable: a liabilities function values every outstanding token at the current price, a collateral ratio exposes the reserve, and the owner can only withdraw what sits above liabilities — so user backing cannot be pulled out underneath them.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'Slippage limits, an oracle staleness check, a per-trade cap on buys with sells left uncapped so holders can always exit, a per-stock open-interest cap, a pause switch and reentrancy guards.',
            'Prices come from a keeper-pushed oracle behind an interface, so a Chainlink or Pyth equity adapter can replace it once those feeds reach Arc. Eleven Foundry tests, including a 1,000-run fuzz proving no value leaks at a constant price.'
          ]
        }
      ],
      sourceUrl: 'https://github.com/Cyberking99/arcstocks'
    },
    {
      id: 'elemental-clash',
      featured: false,
      title: 'Elemental Clash',
      year: '2026',
      attribution: 'Side project',
      role: 'Solo build',
      timeline: 'Dec 2026',
      team: 'Solo',
      image: '/work/elemental-clash.webp',
      summary: 'Browser 2.5D fighting game with authoritative 60 Hz online matches on Cloudflare Durable Objects.',
      stack: 'TypeScript, Phaser 3, Cloudflare Workers, Durable Objects',
      details: [
        'A 1v1 fighting game with online, solo and local modes, in a pnpm workspace.',
        'Online play runs on authoritative 60 Hz rooms backed by SQLite Durable Objects.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'A fighting game is only fair if both players see the same fight. Run the simulation in the browser and the client can lie; run it centrally and latency has to be absorbed somewhere.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'Three modes over one engine: online 1v1 through quick match or a four-letter room code, a solo tower against adaptive CPU tiers, and local two-player on a shared keyboard. The two offline modes work with no network at all.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'The game logic lives in a deterministic, framework-independent package shared by the browser client and the Worker server, so both run the same simulation and the server stays authoritative.',
            'Online matches run on Cloudflare Durable Objects — a matchmaker and a per-room object, both SQLite-backed, using hibernation WebSockets so idle rooms cost nothing. A React shell wraps the Phaser 3 client, with Vitest suites across the core, shared and web packages.'
          ]
        }
      ],
      liveUrl: 'https://elemental-clash-amber.vercel.app',
      sourceUrl: 'https://github.com/Cyberking99/elemental-clash'
    },
    {
      id: 'portwatch',
      featured: false,
      title: 'portwatch',
      year: '2026',
      attribution: 'Side project',
      role: 'Solo build',
      timeline: 'Jun 2026',
      team: 'Solo',
      summary: 'Small Go CLI that lists what is listening on your local ports, on Linux, macOS and Windows.',
      stack: 'Go, CLI, Systems',
      details: [
        'Prints every listening local port with its protocol, state, PID and process name in one table.',
        'Cross-platform, with no flags to remember.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Finding out what is holding port 3000 means reaching for netstat or lsof and the particular combination of flags that platform wants. It is a question you ask constantly and answer slowly.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'One command that prints a sorted, de-duplicated table: port, protocol, state, PID and process name. No flags, no arguments.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'Separate scanners for Unix and Windows behind one interface, with the results de-duplicated and sorted before they reach a tabwriter. A single static Go binary, so it runs anywhere without a runtime.'
          ]
        }
      ],
      sourceUrl: 'https://github.com/Cyberking99/portwatch'
    },
    {
      id: 'libp2p-chat',
      featured: false,
      title: 'libp2p_chat',
      year: '2025',
      attribution: 'Side project',
      role: 'Solo build',
      timeline: 'Mar 2025',
      team: 'Solo',
      summary: 'Peer-to-peer terminal chat in Rust: mDNS discovery, GossipSub messaging, no server anywhere.',
      stack: 'Rust, libp2p, GossipSub, mDNS',
      details: [
        'Peers find each other on the local network over mDNS and exchange messages through GossipSub.',
        'Runs over both TCP and QUIC, with a terminal interface.'
      ],
      sections: [
        {
          heading: 'The problem',
          body: [
            'Taking the central server out of a chat app immediately surfaces the hard parts of distributed systems: who a peer is, how two of them find each other, and how a message reliably reaches everyone without a broker to fan it out.'
          ]
        },
        {
          heading: 'What I built',
          body: [
            'A terminal chat where peers running the binary on the same network discover each other automatically and broadcast to everyone connected. There is no server to run and nothing to configure.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'A libp2p swarm combining a GossipSub behaviour with mDNS discovery, on an async Tokio runtime. Discovered peers are added to the GossipSub mesh, stdin is published to the topic, and messages are identified by their content hash.',
            'The swarm listens over both TCP and QUIC, so transport selection is left to libp2p rather than hard-coded.'
          ]
        }
      ],
      sourceUrl: 'https://github.com/Cyberking99/libp2p_chat'
    },
    {
      id: 'microgigs',
      featured: false,
      title: 'MicroGigs',
      year: '2025',
      attribution: 'Side project',
      role: 'Solo build',
      timeline: 'Dec 2025',
      team: 'Solo',
      image: '/work/microgigs.webp',
      summary: 'Base Mini App for a micro-task marketplace — post a gig, pick it up, get paid onchain.',
      stack: 'TypeScript, Next.js, OnchainKit, wagmi, viem',
      details: [
        'A task marketplace built as a Base Mini App, with wallet-native identity and payment.',
        'Next.js and OnchainKit, with Redis-backed notifications.'
      ],
      sections: [
        {
          heading: 'What I built',
          body: [
            'A marketplace for small paid tasks that runs as a Base Mini App, so a user’s wallet is their account and payment happens in the same surface they browse in — no separate signup, no payout step afterwards.'
          ]
        },
        {
          heading: 'Under the hood',
          body: [
            'Next.js with Coinbase OnchainKit for the Mini App integration, wagmi and viem for chain interaction, TanStack Query for data, and Upstash Redis behind the notification client.'
          ]
        }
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
