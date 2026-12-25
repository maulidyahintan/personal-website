/**
 * Card look shared by project and experience cards. Hover lifts the card with an accent glow
 * (pointer devices only) instead of dimming its neighbours, so every card stays readable.
 */
export const INTERACTIVE_CARD_CLASS_NAME =
  "group rounded-xl border border-border bg-surface/40 p-4 transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out sm:p-5 md:p-6 can-hover:hover:-translate-y-1 can-hover:hover:border-accent/70 can-hover:hover:bg-surface can-hover:hover:shadow-[0_12px_40px_-12px_rgba(14,165,233,0.35)] focus-within:border-accent/70";

/** Small pill badge, e.g. "Featured" or "Freelance". */
export const BADGE_CLASS_NAME =
  "rounded-full border border-accent/40 px-2 py-0.5 text-[0.65rem] uppercase tracking-wider text-accent";

/** Small caps label above a tech list. */
export const TECH_STACK_LABEL_CLASS_NAME = "mono mb-2 text-[0.7rem] uppercase tracking-widest text-muted";

/** How many leading technologies are highlighted as the core stack on a card. */
export const CARD_CORE_TECH_COUNT = 3;
