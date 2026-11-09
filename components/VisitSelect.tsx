"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./VisitSelect.module.css";

type Option = { value: string; label: string };

type VisitSelectProps = {
  id: string;
  label: string;
  placeholder: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  icon: ReactNode;
  invalid?: boolean;
};

/**
 * A listbox-style dropdown in the site's lavender palette. Native <select>
 * menus are drawn by the operating system (blue highlight on Windows), so this
 * replaces them with an accessible button + listbox: arrow keys, Home/End,
 * Enter/Space to choose, Escape to close.
 */
export default function VisitSelect({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  icon,
  invalid,
}: VisitSelectProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const labelId = useId();
  const listId = `${id}-list`;
  const selected = options.find((option) => option.value === value);

  const openList = (index = Math.max(0, options.findIndex((option) => option.value === value))) => {
    setActive(index);
    setOpen(true);
  };
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  };
  const choose = (index: number) => {
    onChange(options[index].value);
    close();
  };

  // Focus the list when it opens; close it on any click outside.
  useEffect(() => {
    if (!open) return;
    listRef.current?.focus();
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the active option in view.
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onButtonKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      openList(event.key === "ArrowUp" && !selected ? options.length - 1 : undefined);
    }
  };

  const onListKey = (event: KeyboardEvent<HTMLUListElement>) => {
    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
      Home: 0,
      End: last,
    };
    if (event.key in moves) {
      event.preventDefault();
      setActive(moves[event.key]);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(active);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "Tab") {
      close(false);
    }
  };

  return (
    <div className={styles.visitField}>
      <span className={styles.visitFieldLabel} id={labelId}>
        {label}
      </span>
      <div className={styles.visitSelect} ref={rootRef} data-open={open || undefined} data-invalid={invalid || undefined}>
        {icon}
        <button
          ref={buttonRef}
          id={id}
          type="button"
          className={styles.visitSelectButton}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={`${labelId} ${id}`}
          aria-invalid={invalid || undefined}
          onClick={() => (open ? close() : openList())}
          onKeyDown={onButtonKey}
        >
          <span className={selected ? undefined : styles.visitSelectPlaceholder}>{selected ? selected.label : placeholder}</span>
        </button>
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={open ? `${id}-option-${active}` : undefined}
          className={styles.visitSelectList}
          hidden={!open}
          onKeyDown={onListKey}
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={option.value === value}
              data-active={index === active || undefined}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(index)}
            >
              {option.label}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
