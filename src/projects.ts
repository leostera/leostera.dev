/** Where a tool hooks into the software development lifecycle. */
export type StageId = 'spec' | 'workspace' | 'edit' | 'check' | 'coordinate' | 'substrate' | 'production';

/** A project listed on leostera.dev. */
export type Project = {
  /** Display name. */
  name: string;
  /** Where the link goes: the project's live site. */
  url: URL;
  /** What it does, in one short line. */
  tagline: string;
  /** Icon under /icons. */
  icon: string;
  /** Which stage of the SDLC this tool serves. */
  stage: StageId;
};

/** One stage in the agent-era SDLC diagram. */
export type Stage = {
  id: StageId;
  label: string;
  /** Short job description shown in the diagram node. */
  job: string;
  /** What breaks today and what the feedback loop fixes. */
  detail: string;
};

const project = (p: Omit<Project, 'url'> & { url: string }): Project => ({ ...p, url: new URL(p.url) });

export const stages: readonly Stage[] = [
  {
    id: 'spec',
    label: 'Spec & prove',
    job: 'TLA+ specs, proofs, traces',
    detail:
      'Drafting a spec, proving invariants, and generating traces for tests are usually separate, disconnected steps. Spock pulls all three into one fast feedback loop.',
  },
  {
    id: 'workspace',
    label: 'Workspace',
    job: 'Worktrees & build cache',
    detail:
      'Running ten times more parallel branches on the same machine fills disks with checkouts and build artifacts. Twig and cargo-gc keep both lightweight.',
  },
  {
    id: 'edit',
    label: 'Edit',
    job: 'Agent at the cursor',
    detail:
      'When you step into the code yourself, the agent should sit right at your cursor in Neovim with full buffer and LSP context.',
  },
  {
    id: 'check',
    label: 'Check',
    job: 'Semantic lints per turn',
    detail:
      'Codebases span more languages and grow faster than ever. Semguard lets you define what good code means and enforces it at every agent turn.',
  },
  {
    id: 'substrate',
    label: 'Tool engine',
    job: 'Streaming datalog for tools',
    detail:
      'A tool for building tools: datafox is a fast, streaming, embeddable datalog engine designed to power static analyzers, semantic linters, and developer tooling.',
  },
  {
    id: 'production',
    label: 'Production',
    job: 'Edge graph database',
    detail:
      'A database for building systems: poneglyph is a Cloudflare-native graph database at the edge, whose real-world behavior feeds back into the next spec.',
  },
  {
    id: 'coordinate',
    label: 'Coordinate',
    job: 'Agent workspace & mail',
    detail:
      'Axo runs local and cloud agent sessions across your machines, and clank.im lets them message each other in a way humans can trace — so engineers act as supervisors instead of message proxies.',
  },
];

export const projects: readonly Project[] = [
  project({ name: 'spock', url: 'https://spock.leostera.dev', tagline: 'Statically typed model checking, proofs, and trace generation', icon: 'spock.svg', stage: 'spec' }),
  project({ name: 'twig', url: 'https://twig.leostera.dev', tagline: 'Copy-on-write git worktrees for parallel agent branches', icon: 'twig.svg', stage: 'workspace' }),
  project({ name: 'cargo-gc', url: 'https://cargo-gc.leostera.dev', tagline: 'Self-compacting ./target directory for Cargo projects', icon: 'cargo-gc.svg', stage: 'workspace' }),
  project({ name: 'agent mode', url: 'https://agent-mode.leostera.dev', tagline: 'Your coding agent at the cursor, in Neovim', icon: 'agent-mode.svg', stage: 'edit' }),
  project({ name: 'semguard', url: 'https://semguard.leostera.dev', tagline: 'Fast semantic lints enforced at every agent turn', icon: 'semguard.svg', stage: 'check' }),
  project({ name: 'datafox', url: 'https://datafox.leostera.dev', tagline: 'Fast, streaming, embeddable datalog — a tool for building tools', icon: 'datafox.svg', stage: 'substrate' }),
  project({ name: 'poneglyph', url: 'https://poneglyph.leostera.dev', tagline: 'Cloudflare-native graph database for building edge systems', icon: 'poneglyph.svg', stage: 'production' }),
  project({ name: 'axo', url: 'https://github.com/leostera/axo', tagline: 'Agentic workspace for local and cloud agents across Mac, iPhone, and web', icon: 'axo.png', stage: 'coordinate' }),
  project({ name: 'clank.im', url: 'https://clank.im', tagline: 'Traceable email for local and cloud agents', icon: 'clank.svg', stage: 'coordinate' }),
];

/** Tools hooked into a given SDLC stage. */
export const projectsForStage = (stage: StageId): readonly Project[] =>
  projects.filter((p) => p.stage === stage);
