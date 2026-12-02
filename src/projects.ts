/** A project listed on leostera.dev. */
export type Project = {
  /** Display name. */
  name: string;
  /** Where the card links: the project's live site. */
  url: URL;
  /** What it does, in one short line. */
  tagline: string;
  /** Icon under /icons. */
  icon: string;
  /** Tile tint behind the icon. */
  tint: string;
  /** The icon's hover animation, a class in site.css. */
  motion: 'sway' | 'hop' | 'wiggle' | 'pulse' | 'spin' | 'blink' | 'shake' | 'float' | 'nod';
};

const project = (p: Omit<Project, 'url'> & { url: string }): Project => ({ ...p, url: new URL(p.url) });

export const projects: readonly Project[] = [
  project({ name: 'datafox', url: 'https://datafox.leostera.dev', tagline: 'Fast, streaming, embeddable datalog engine', icon: 'datafox.svg', tint: '#fde4d3', motion: 'wiggle' }),
  project({ name: 'twig', url: 'https://twig.leostera.dev', tagline: 'Lightweight git worktrees for agents', icon: 'twig.svg', tint: '#e5eed6', motion: 'sway' }),
  project({ name: 'cargo-gc', url: 'https://cargo-gc.leostera.dev', tagline: 'A self-compacting ./target for Cargo', icon: 'cargo-gc.svg', tint: '#f6e8cf', motion: 'hop' }),
  project({ name: 'spock', url: 'https://spock.leostera.dev', tagline: 'Statically typed model checking and proofs', icon: 'spock.svg', tint: '#dbe7f7', motion: 'nod' }),
  project({ name: 'semguard', url: 'https://semguard.leostera.dev', tagline: 'Semantic lints at every agent turn', icon: 'semguard.svg', tint: '#fbdcd2', motion: 'pulse' }),
  project({ name: 'poneglyph', url: 'https://poneglyph.leostera.dev', tagline: 'The graph database for the edge', icon: 'poneglyph.svg', tint: '#e2e6ea', motion: 'float' }),
  project({ name: 'midgard', url: 'https://midgard.leostera.dev', tagline: 'Serverless Elixir, Erlang and Gleam', icon: 'midgard.svg', tint: '#e8def8', motion: 'spin' }),
  project({ name: 'agent mode', url: 'https://agent-mode.leostera.dev', tagline: 'Your coding agent at the cursor, in Neovim', icon: 'agent-mode.svg', tint: '#e0e0ea', motion: 'blink' }),
  project({ name: 'clank.im', url: 'https://clank.im', tagline: 'Email for agents', icon: 'clank.svg', tint: '#e6e6e6', motion: 'shake' }),
];
