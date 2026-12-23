export type Text = { es: string; en: string };
export type Side = 'top' | 'right' | 'bottom' | 'left';

/** `step` is the default box. `core` is the piece the diagram is about. `ghost` is not built yet. */
export type NodeKind = 'step' | 'actor' | 'core' | 'store' | 'good' | 'bad' | 'warn' | 'ghost';

export interface DiagramNode {
  id: string;
  x: number; y: number; w: number; h: number;
  /** Use `\n` to break a line: SVG text does not wrap. */
  title: Text;
  sub?: Text;
  kind?: NodeKind;
}

export interface DiagramEdge {
  from: string; to: string;
  label?: Text;
  dashed?: boolean;
  /** Sides are chosen from the relative position of the nodes unless given. */
  fromSide?: Side; toSide?: Side;
  /** Moves the anchor along its side, in canvas units from the middle. */
  fromShift?: number; toShift?: number;
}

export interface DiagramGroup {
  /** With an id, edges can start or end at the group's frame. */
  id?: string;
  x: number; y: number; w: number; h: number;
  label: Text;
}

export interface DiagramSpec {
  width: number; height: number;
  /** Read by assistive technology in place of the drawing. */
  description: Text;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  groups?: DiagramGroup[];
}

const t = (es: string, en: string): Text => ({ es, en });
export { t };
