import type { ReactNode } from "react";

export type Facility = {
  title: string;
  /** Sentence shown in the interactive facilities card. */
  description: string;
  /** Line icon paths, drawn in a 24×24 viewBox. */
  icon: ReactNode;
};

/** What every room includes, in display order, for the interactive facilities wheel. */
export const facilities: Facility[] = [
  {
    title: "Bed & mattress",
    description: "Comfortable bed and mattress provided in every room.",
    icon: (
      <>
        <path d="M3 18V8M21 18v-5a3 3 0 0 0-3-3H8v6" />
        <path d="M3 16h18M3 13h5" />
        <circle cx="5.5" cy="10.5" r="1.5" />
      </>
    ),
  },
  {
    title: "Attached western washroom",
    description: "Every room includes an attached western washroom.",
    icon: <path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11Z" />,
  },
  {
    title: "Study table & chair",
    description: "A study corner of your own, with a table and chair, in single and two sharing rooms.",
    icon: (
      <>
        <path d="M3 9h18M5 9v11M19 9v11M5 14h14" />
        <path d="M8 9V5h8v4" />
      </>
    ),
  },
  {
    title: "Semi-furnished",
    description: "Rooms are semi-furnished. Contact us for current rent and availability.",
    icon: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M6 9.5V20h12V9.5M10 20v-5h4v5" />
      </>
    ),
  },
];
