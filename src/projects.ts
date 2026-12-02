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
};

const project = (p: Omit<Project, 'url'> & { url: string }): Project => ({ ...p, url: new URL(p.url) });

export const projects: readonly Project[] = [
  project({ name: 'datafox', url: 'https://datafox.leostera.dev', tagline: 'Fast, streaming, embeddable datalog — a tool for building tools', icon: 'datafox.svg' }),
  project({ name: 'twig', url: 'https://twig.leostera.dev', tagline: 'Copy-on-write git worktrees for parallel agent branches', icon: 'twig.svg' }),
  project({ name: 'cargo-gc', url: 'https://cargo-gc.leostera.dev', tagline: 'Self-compacting ./target directory for Cargo projects', icon: 'cargo-gc.svg' }),
  project({ name: 'spock', url: 'https://spock.leostera.dev', tagline: 'Statically typed model checking, proofs, and trace generation', icon: 'spock.svg' }),
  project({ name: 'semguard', url: 'https://semguard.leostera.dev', tagline: 'Fast semantic lints enforced at every agent turn', icon: 'semguard.svg' }),
  project({ name: 'poneglyph', url: 'https://poneglyph.leostera.dev', tagline: 'Cloudflare-native graph database for building edge systems', icon: 'poneglyph.svg' }),
  project({ name: 'agent mode', url: 'https://agent-mode.leostera.dev', tagline: 'Your coding agent at the cursor, in Neovim', icon: 'agent-mode.svg' }),
  project({ name: 'axo', url: 'https://github.com/leostera/axo', tagline: 'Agentic workspace for local and cloud agents across Mac, iPhone, and web', icon: 'axo.png' }),
  project({ name: 'clank.im', url: 'https://clank.im', tagline: 'Traceable email for local and cloud agents', icon: 'clank.svg' }),
];
