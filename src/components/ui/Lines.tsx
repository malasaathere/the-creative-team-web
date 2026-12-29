import { Fragment } from "react";

type Props = {
  /** "\n" is a line break. */
  text: string;
  /** Sets the last line in grey. */
  grey?: boolean;
  /** Joins the lines with a space instead of breaking them. */
  inline?: boolean;
};

/** Text from the studio with its line breaks. */
export function Lines({ text, grey, inline }: Props) {
  const lines = text.split("\n");
  return lines.map((line, i) => (
    <Fragment key={i}>
      {i > 0 ? inline ? " " : <br /> : null}
      {grey && i > 0 && i === lines.length - 1 ? <span className="text-[#858C9A]">{line}</span> : line}
    </Fragment>
  ));
}
