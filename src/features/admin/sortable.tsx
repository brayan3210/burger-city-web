"use client";

import { useRef, useState, type ReactNode } from "react";
import { MotionConfig, Reorder, useDragControls } from "motion/react";
import { ChevronDown, ChevronUp, GripVertical } from "lucide-react";
import { iconButton } from "./ui";

/** Lista que se ordena arrastrando el asa o con las flechas (teclado y lectores de pantalla). */
export function Sortable<T extends { id: string; name: string }>({
  items,
  onSort,
  render,
}: {
  items: T[];
  onSort: (ids: string[]) => void;
  render: (item: T) => ReactNode;
}) {
  const [draft, setDraft] = useState<string[] | null>(null);
  const latest = useRef<string[] | null>(null);
  const ids = items.map((i) => i.id);
  const order = draft?.length === ids.length && draft.every((id) => ids.includes(id)) ? draft : ids;
  const byId = new Map(items.map((i) => [i.id, i]));

  const change = (next: string[]) => {
    latest.current = next;
    setDraft(next);
  };
  const commit = () => {
    if (latest.current && latest.current.join() !== ids.join()) onSort(latest.current);
    latest.current = null;
  };
  const move = (index: number, by: number) => {
    const next = [...order];
    [next[index], next[index + by]] = [next[index + by], next[index]];
    change(next);
    commit();
  };

  return (
    <MotionConfig reducedMotion="user">
      <Reorder.Group axis="y" values={order} onReorder={change} className="space-y-2">
        {order.map((id, i) => {
          const item = byId.get(id)!;
          return (
            <Row key={id} id={id} name={item.name} first={i === 0} last={i === order.length - 1} onMove={(by) => move(i, by)} onDrop={commit}>
              {render(item)}
            </Row>
          );
        })}
      </Reorder.Group>
    </MotionConfig>
  );
}

function Row({ id, name, first, last, onMove, onDrop, children }: { id: string; name: string; first: boolean; last: boolean; onMove: (by: number) => void; onDrop: () => void; children: ReactNode }) {
  const controls = useDragControls();
  return (
    <Reorder.Item value={id} dragListener={false} dragControls={controls} onDragEnd={onDrop} className="flex items-stretch rounded-2xl border border-line bg-char">
      <div className="flex flex-col items-center justify-center border-r border-line/60">
        <button type="button" disabled={first} onClick={() => onMove(-1)} aria-label={`Subir ${name}`} className={iconButton}>
          <ChevronUp className="h-4 w-4" aria-hidden />
        </button>
        <span onPointerDown={(e) => controls.start(e)} aria-hidden title="Arrastra para ordenar" className="hidden cursor-grab touch-none py-1 text-smoke hover:text-gold active:cursor-grabbing sm:block">
          <GripVertical className="h-5 w-5" />
        </span>
        <button type="button" disabled={last} onClick={() => onMove(1)} aria-label={`Bajar ${name}`} className={iconButton}>
          <ChevronDown className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </Reorder.Item>
  );
}
