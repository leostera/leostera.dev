/** Where a tool hooks into the software development lifecycle. */
export type StageId = 'spec' | 'workspace' | 'edit' | 'check' | 'coordinate' | 'runtime';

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
      'When you do step into the code yourself, the agent should sit right at your cursor in Neovim with full buffer and LSP context.',
  },
  {
    id: 'check',
    label: 'Check',
    job: 'Semantic lints per turn',
    detail:
      'Codebases span more languages and grow faster than ever. Semguard lets you define what good code means and enforces it at every agent turn.',
  },
  {
    id: 'coordinate',
    label: 'Coordinate',
    job: 'Agent workspace & mail',
    detail:
      'Axo runs local and cloud agent sessions across your machines, and clank.im lets them message each other in a way humans can trace — so engineers act as supervisors instead of message proxies.',
  },
  {
    id: 'runtime',
    label: 'Run & query',
    job: 'Actors, datalog, graphs',
    detail:
      'The systems underneath: serverless Erlang/Elixir/Gleam actors on Cloudflare, a fast streaming datalog engine, and a graph database for the edge.',
  },
];

export const projects: readonly Project[] = [
  project({ name: 'spock', url: 'https://spock.leostera.dev', tagline: 'Statically typed model checking, proofs, and trace generation', icon: 'spock.svg', stage: 'spec' }),
  project({ name: 'twig', url: 'https://twig.leostera.dev', tagline: 'Copy-on-write git worktrees for parallel agent branches', icon: 'twig.svg', stage: 'workspace' }),
  project({ name: 'cargo-gc', url: 'https://cargo-gc.leostera.dev', tagline: 'Self-compacting ./target directory for Cargo projects', icon: 'cargo-gc.svg', stage: 'workspace' }),
  project({ name: 'agent mode', url: 'https://agent-mode.leostera.dev', tagline: 'Your coding agent at the cursor, in Neovim', icon: 'agent-mode.svg', stage: 'edit' }),
  project({ name: 'semguard', url: 'https://semguard.leostera.dev', tagline: 'Fast semantic lints enforced at every agent turn', icon: 'semguard.svg', stage: 'check' }),
  project({ name: 'axo', url: 'https://github.com/leostera/axo', tagline: 'Agentic workspace for local and cloud agents across Mac, iPhone, and web', icon: 'axo.png', stage: 'coordinate' }),
  project({ name: 'clank.im', url: 'https://clank.im', tagline: 'Traceable email for local and cloud agents', icon: 'clank.svg', stage: 'coordinate' }),
  project({ name: 'midgard', url: 'https://midgard.leostera.dev', tagline: 'Serverless Elixir, Erlang, and Gleam', icon: 'midgard.svg', stage: 'runtime' }),
  project({ name: 'datafox', url: 'https://datafox.leostera.dev', tagline: 'Fast, streaming, embeddable datalog engine', icon: 'datafox.svg', stage: 'runtime' }),
  project({ name: 'poneglyph', url: 'https://poneglyph.leostera.dev', tagline: 'The graph database for the edge', icon: 'poneglyph.svg', stage: 'runtime' }),
];

/** Tools hooked into a given SDLC stage. */
export const projectsForStage = (stage: StageId): readonly Project[] =>
  projects.filter((p) => p.stage === stage);
