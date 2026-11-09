import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import RevealWatcher from "./RevealWatcher";
import styles from "./RevealHeading.module.css";

type ElementWithChildren = ReactElement<{ children?: ReactNode }>;

/** Plain-text equivalent of the heading, matching `innerText` (line breaks read as spaces). */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) {
    if (node.type === "br") return "\n";
    return textOf((node as ElementWithChildren).props.children);
  }
  return "";
}

/**
 * Wraps every word in `.text-word` and every letter in `.text-letter`, keeping
 * nested elements (<em>, <span>, <br>) in place. The letter index drives the
 * staggered reveal and is capped at 34, as in the original script.
 */
function splitLetters(node: ReactNode, counter: { index: number; key: number }): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child)
        .split(/(\s+)/)
        .map((word) => {
          if (!word.trim()) return word;
          return (
            <span className={styles.textWord} aria-hidden="true" key={counter.key++}>
              {Array.from(word).map((letter) => (
                <span
                  className={styles.textLetter}
                  style={{ "--letter": Math.min(counter.index++, 34) } as CSSProperties}
                  key={counter.key++}
                >
                  {letter}
                </span>
              ))}
            </span>
          );
        });
    }
    if (isValidElement(child)) {
      const element = child as ElementWithChildren;
      if (element.props.children == null) return element;
      return cloneElement(element, undefined, splitLetters(element.props.children, counter));
    }
    return child;
  });
}

type RevealHeadingProps = {
  as: "h1" | "h2" | "h3";
  id?: string;
  /** Adds the `data-reveal-text` hook used by the original markup. */
  marked?: boolean;
  children: ReactNode;
};

/**
 * A heading whose letters rise into view once it scrolls into the viewport.
 * It renders wherever it is used (server or client), so the letter split and
 * label are computed from the real elements on both sides; RevealWatcher adds
 * the scroll behaviour.
 */
export default function RevealHeading({ as: Tag, id, marked, children }: RevealHeadingProps) {
  return (
    <Tag
      id={id}
      data-reveal-text={marked ? "" : undefined}
      aria-label={textOf(children).replace(/\s+/g, " ").trim()}
      className={styles.textReveal}
    >
      {splitLetters(children, { index: 0, key: 0 })}
      <RevealWatcher />
    </Tag>
  );
}
