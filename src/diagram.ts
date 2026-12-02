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
  /** Compact horizontal substrate bar layout. */
  wide?: boolean;
};

const nodes: readonly NodeLayout[] = [
  { id: 'coordinate', x: 330, y: 28, w: 320, h: 68, step: 'SUPERVISION' },
  { id: 'spec', x: 38, y: 176, w: 146, h: 74, step: '01' },
  { id: 'workspace', x: 210, y: 176, w: 146, h: 74, step: '02' },
  { id: 'edit', x: 382, y: 176, w: 146, h: 74, step: '03' },
  { id: 'check', x: 554, y: 176, w: 146, h: 74, step: '04' },
  { id: 'substrate', x: 38, y: 344, w: 662, h: 42, step: 'TOOL ENGINE', wide: true },
  { id: 'production', x: 762, y: 176, w: 180, h: 74, step: '05' },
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
    d: 'M 222 61 L 326 61',
    stages: ['coordinate'],
    label: { x: 274, y: 52, text: 'supervise' },
  },
  {
    d: 'M 650 61 L 754 61',
    stages: ['coordinate'],
    label: { x: 702, y: 52, text: 'messages' },
  },
  // Supervision tree dropping into both environments
  {
    d: 'M 490 96 L 490 116 L 370 116 L 370 132',
    stages: ['coordinate', 'spec', 'workspace', 'edit', 'check'],
    feedback: true,
  },
  {
    d: 'M 490 96 L 490 116 L 852 116 L 852 132',
    stages: ['coordinate', 'production'],
    feedback: true,
  },
  // Classic left-to-right SDLC flow
  { d: 'M 184 213 L 206 213', stages: ['spec', 'workspace'] },
  { d: 'M 356 213 L 378 213', stages: ['workspace', 'edit'] },
  { d: 'M 528 213 L 550 213', stages: ['edit', 'check'] },
  {
    d: 'M 700 213 L 758 213',
    stages: ['check', 'production'],
    label: { x: 730, y: 203, text: 'deploy' },
  },
  // Nested feedback loops inside Dev Machine
  {
    d: 'M 604 250 C 604 276, 478 276, 478 254',
    stages: ['check', 'edit'],
    feedback: true,
    label: { x: 541, y: 284, text: 'lint feedback' },
  },
  {
    d: 'M 128 250 C 128 324, 636 324, 636 254',
    stages: ['spec', 'check'],
    feedback: true,
    label: { x: 382, y: 320, text: 'traces → tests' },
  },
  // Tool engine powering the dev tools
  { d: 'M 627 344 L 627 254', stages: ['substrate', 'check'], feedback: true },
  { d: 'M 111 344 L 111 254', stages: ['substrate', 'spec'], feedback: true },
  // Outer production feedback loop back to Spec
  {
    d: 'M 852 250 L 852 414 C 852 424, 844 424, 834 424 L 22 424 C 12 424, 10 416, 10 406 L 10 223 C 10 215, 14 213, 22 213 L 34 213',
    stages: ['production', 'spec'],
    feedback: true,
    label: { x: 470, y: 441, text: 'production behavior & faults → spec' },
  },
];

const stageById = new Map(stages.map((s) => [s.id, s]));

function renderNode(n: NodeLayout): string {
  const stage = stageById.get(n.id)!;
  const toolNames = projectsForStage(n.id).map((p) => p.name);
  const cx = n.x + n.w / 2;

  if (n.wide) {
    return `
      <g class="dg-node" data-stage="${n.id}" tabindex="0" role="button" aria-label="${esc(stage.label)}: ${esc(toolNames.join(', '))}">
        <rect class="dg-box" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10" />
        <text class="dg-step" x="${n.x + 16}" y="${n.y + 25}" text-anchor="start">${esc(n.step)}</text>
        <text class="dg-title" x="${cx}" y="${n.y + 26}" text-anchor="middle">${esc(toolNames.join(' · '))} — a tool for building tools</text>
        <text class="dg-tools" x="${n.x + n.w - 16}" y="${n.y + 25}" text-anchor="end">streaming datalog</text>
      </g>`;
  }

  return `
      <g class="dg-node" data-stage="${n.id}" tabindex="0" role="button" aria-label="${esc(stage.label)}: ${esc(toolNames.join(', '))}">
        <rect class="dg-box" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="10" />
        <text class="dg-step" x="${cx}" y="${n.y + 18}" text-anchor="middle">${esc(n.step)}</text>
        <text class="dg-title" x="${cx}" y="${n.y + 39}" text-anchor="middle">${esc(stage.label)}</text>
        <text class="dg-tools" x="${cx}" y="${n.y + 58}" text-anchor="middle">${esc(toolNames.join(' · '))}</text>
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

/** Interactive monochrome SVG of the dev-to-production SDLC and its supervision plane. */
export const sdlcDiagram = `
  <section class="diagram-section" id="lifecycle" aria-labelledby="sdlc-heading">
    <div class="diagram-head">
      <div>
        <p class="fig-label">FIG. 01 — THE SUPERVISED LIFECYCLE</p>
        <h2 id="sdlc-heading">From dev machine to production</h2>
        <p class="diagram-sub">Where each tool hooks into the lifecycle and its feedback loops. Select a stage to trace it.</p>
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
      <div class="dg-scroll"><svg class="dg-svg" viewBox="0 0 980 456" role="img" aria-label="Left-to-right software development lifecycle from dev machine to production, with a supervision plane above, datafox powering the tools, and feedback loops below">
        <defs>
          <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="currentColor" />
          </marker>
        </defs>

        <rect class="dg-plane" x="20" y="14" width="940" height="94" rx="14" />
        <text class="dg-zone-label" x="34" y="29">SUPERVISION PLANE</text>

        <rect class="dg-zone" x="20" y="136" width="700" height="266" rx="14" />
        <text class="dg-zone-label" x="36" y="158">DEV MACHINE</text>

        <rect class="dg-zone" x="746" y="136" width="214" height="266" rx="14" />
        <text class="dg-zone-label" x="762" y="158">PRODUCTION · EDGE</text>

        <g class="dg-actor">
          <rect x="44" y="40" width="176" height="42" rx="21" />
          <text x="132" y="65" text-anchor="middle">Human supervisor</text>
        </g>
        <g class="dg-actor">
          <rect x="760" y="40" width="176" height="42" rx="21" />
          <text x="848" y="65" text-anchor="middle">Local &amp; cloud agents</text>
        </g>

        <g class="dg-edges">${edges.map(renderEdge).join('')}
        </g>
        <g class="dg-nodes">${nodes.map(renderNode).join('')}
        </g>
      </svg></div>

      <div class="diagram-detail" aria-live="polite">
        <div class="detail-panel is-active" data-panel="all">
          <p class="detail-text"><strong>Dev machine to production, supervised.</strong> Work moves left to right — spec, workspace, edit, check, deploy — built on datafox for tools and poneglyph for edge systems, under one supervision plane.</p>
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
