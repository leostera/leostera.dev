import { projectsForStage, stages, type StageId } from './projects.ts';

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

type NodeLayout = {
  id: StageId;
  x: number;
  y: number;
  w: number;
  h: number;
  step: string;
};

const nodes: readonly NodeLayout[] = [
  { id: 'coordinate', x: 320, y: 26, w: 280, h: 66, step: 'SUPERVISION' },
  { id: 'spec', x: 36, y: 158, w: 206, h: 72, step: '01' },
  { id: 'workspace', x: 357, y: 158, w: 206, h: 72, step: '02' },
  { id: 'edit', x: 678, y: 158, w: 206, h: 72, step: '03' },
  { id: 'check', x: 524, y: 298, w: 224, h: 72, step: '04' },
  { id: 'runtime', x: 172, y: 298, w: 224, h: 72, step: '05' },
];

type Edge = {
  d: string;
  /** Stages that highlight this edge when selected. */
  stages: readonly StageId[];
  feedback?: boolean;
  label?: { x: number; y: number; text: string; anchor?: 'start' | 'middle' | 'end' };
};

const edges: readonly Edge[] = [
  // Supervision bus (top plane)
  {
    d: 'M 228 59 L 316 59',
    stages: ['coordinate'],
    label: { x: 272, y: 49, text: 'supervise' },
  },
  {
    d: 'M 604 59 L 692 59',
    stages: ['coordinate'],
    label: { x: 648, y: 49, text: 'messages' },
  },
  // Supervision tree branches down into the execution loop
  { d: 'M 460 92 L 460 154', stages: ['coordinate', 'workspace'], feedback: true },
  { d: 'M 460 120 C 310 120, 139 120, 139 154', stages: ['coordinate', 'spec'], feedback: true },
  { d: 'M 460 120 C 610 120, 781 120, 781 154', stages: ['coordinate', 'edit'], feedback: true },
  // Main clockwise SDLC loop
  {
    d: 'M 242 194 L 353 194',
    stages: ['spec', 'workspace'],
    label: { x: 298, y: 184, text: 'invariants' },
  },
  {
    d: 'M 563 194 L 674 194',
    stages: ['workspace', 'edit'],
    label: { x: 618, y: 184, text: 'worktrees' },
  },
  {
    d: 'M 786 230 C 786 296, 786 334, 752 334',
    stages: ['edit', 'check'],
    label: { x: 800, y: 288, text: 'every turn', anchor: 'start' },
  },
  {
    d: 'M 524 334 L 400 334',
    stages: ['check', 'runtime'],
    label: { x: 462, y: 354, text: 'verified code' },
  },
  {
    d: 'M 172 334 C 134 334, 134 296, 134 234',
    stages: ['runtime', 'spec'],
    label: { x: 120, y: 288, text: 'state & faults', anchor: 'end' },
  },
  // Inner feedback loops
  {
    d: 'M 206 230 C 284 268, 466 268, 566 296',
    stages: ['spec', 'check'],
    feedback: true,
    label: { x: 386, y: 256, text: 'traces → tests' },
  },
  {
    d: 'M 692 298 C 692 264, 710 254, 722 234',
    stages: ['check', 'edit'],
    feedback: true,
    label: { x: 682, y: 268, text: 'lint feedback', anchor: 'end' },
  },
];

const stageById = new Map(stages.map((s) => [s.id, s]));

function renderNode(n: NodeLayout): string {
  const stage = stageById.get(n.id)!;
  const tools = projectsForStage(n.id)
    .map((p) => p.name)
    .join(' · ');
  const cx = n.x + n.w / 2;
  return `
      <g class="dg-node" data-stage="${n.id}" tabindex="0" role="button" aria-label="${esc(stage.label)}: ${esc(tools)}">
        <rect class="dg-box" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10" />
        <text class="dg-step" x="${cx}" y="${n.y + 19}" text-anchor="middle">${esc(n.step)}</text>
        <text class="dg-title" x="${cx}" y="${n.y + 40}" text-anchor="middle">${esc(stage.label)}</text>
        <text class="dg-tools" x="${cx}" y="${n.y + 57}" text-anchor="middle">${esc(tools)}</text>
      </g>`;
}

function renderEdge(e: Edge): string {
  const cls = e.feedback ? 'dg-edge is-feedback' : 'dg-edge';
  const label = e.label
    ? `<text class="dg-label" x="${e.label.x}" y="${e.label.y}" text-anchor="${e.label.anchor ?? 'middle'}">${esc(e.label.text)}</text>`
    : '';
  return `
      <g class="${cls}" data-stages="${e.stages.join(' ')}">
        <path class="dg-path" d="${e.d}" marker-end="url(#dg-arrow)" />
        ${label}
      </g>`;
}

/** Interactive monochrome SVG of the agent-era SDLC and its supervision tree. */
export const sdlcDiagram = `
  <section class="diagram-section" aria-labelledby="sdlc-heading">
    <div class="diagram-head">
      <div>
        <h2 id="sdlc-heading">The lifecycle</h2>
        <p class="diagram-sub">Where each tool hooks into the feedback loops. Select a stage to trace it.</p>
      </div>
      <div class="t-tabs" role="tablist" aria-label="SDLC stage">
        <span class="t-tabs-pill" aria-hidden="true"></span>
        <button class="t-tab" role="tab" type="button" data-stage="all" aria-selected="true">All</button>${stages
          .map(
            (s) => `
        <button class="t-tab" role="tab" type="button" data-stage="${s.id}" aria-selected="false">${esc(s.label)}</button>`,
          )
          .join('')}
      </div>
    </div>

    <div class="diagram-stage" data-active="all">
      <div class="dg-scroll"><svg class="dg-svg" viewBox="0 0 920 396" role="img" aria-label="Agent-era software development lifecycle showing supervision tree and feedback loops">
        <defs>
          <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor" />
          </marker>
        </defs>

        <rect class="dg-plane" x="20" y="14" width="880" height="90" rx="14" />
        <g class="dg-actor">
          <rect x="44" y="37" width="184" height="44" rx="22" />
          <text x="136" y="63" text-anchor="middle">Human supervisor</text>
        </g>
        <g class="dg-actor">
          <rect x="692" y="37" width="184" height="44" rx="22" />
          <text x="784" y="63" text-anchor="middle">Local &amp; cloud agents</text>
        </g>

        <g class="dg-edges">${edges.map(renderEdge).join('')}
        </g>
        <g class="dg-nodes">${nodes.map(renderNode).join('')}
        </g>
      </svg></div>

      <div class="diagram-detail" aria-live="polite">
        <div class="detail-panel is-active" data-panel="all">
          <p class="detail-text"><strong>One supervised loop.</strong> Specs generate traces for tests, semantic lints guard every edit turn, copy-on-write workspaces keep parallel branches cheap, and axo + clank.im let you run and trace local and cloud agents as a supervisor instead of a message proxy.</p>
        </div>${stages
          .map((s) => {
            const tools = projectsForStage(s.id);
            return `
        <div class="detail-panel" data-panel="${s.id}" hidden>
          <p class="detail-text"><strong>${esc(s.label)}.</strong> ${esc(s.detail)}</p>
          <div class="detail-links">${tools
            .map(
              (p) =>
                `<a class="tool-pill" href="${esc(p.url.href)}"><img src="/icons/${esc(p.icon)}" alt="" width="16" height="16"><span>${esc(p.name)}</span><span class="pill-arrow" aria-hidden="true">↗</span></a>`,
            )
            .join('')}</div>
        </div>`;
          })
          .join('')}
      </div>
    </div>
  </section>`;
