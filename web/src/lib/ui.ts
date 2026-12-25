const styles = {
  primary: "bg-brand px-5 text-on-brand hover:bg-brand-strong",
  outline: "border border-muted px-5 text-ink hover:bg-tint",
  quiet: "px-3 text-brand underline-offset-4 hover:underline",
  danger: "bg-bad px-5 text-canvas",
};

export type ButtonStyle = keyof typeof styles;

/** For links that look like buttons. */
export const buttonClass = (variant: ButtonStyle = "primary") =>
  `inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold transition-colors disabled:opacity-50 ${styles[variant]}`;

/** For links inside a page. */
export const linkClass = "font-semibold text-brand underline-offset-4 hover:underline";

export const boxClass = "min-h-11 w-full rounded-lg border border-muted bg-canvas px-3 aria-invalid:border-bad";

export interface FieldProps {
  /** The API's name for the field. */
  name: string;
  label: string;
  hint?: string;
  error?: string;
}
