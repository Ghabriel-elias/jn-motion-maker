import type { ReactNode } from "react";

import { styles } from "./style";

type FieldLabelProps = {
  number: number;
  optional?: boolean;
  children: ReactNode;
};

export function FieldLabel({ number, optional, children }: FieldLabelProps) {
  return (
    <span className={styles.label}>
      <span className={styles.number}>{number}</span>
      <span className={styles.text}>{children}</span>
      {optional && <span className={styles.optional}>opcional</span>}
    </span>
  );
}
