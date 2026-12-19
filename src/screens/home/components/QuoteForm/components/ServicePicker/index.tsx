import { Check, Clapperboard, Ellipsis, Images, Scissors, Smartphone } from "lucide-react";

import { SERVICE_OPTIONS } from "@/constants";
import { cn } from "@/utils/classNames";
import { styles } from "./style";

const SERVICE_ICONS = [Smartphone, Clapperboard, Scissors, Images, Ellipsis];

type ServicePickerProps = {
  value?: string;
  onChange?: (value: string) => void;
};

export function ServicePicker({ value, onChange }: ServicePickerProps) {
  return (
    <div role="radiogroup" aria-label="Serviço" className={styles.group}>
      {SERVICE_OPTIONS.map((option, index) => {
        const Icon = SERVICE_ICONS[index] ?? Ellipsis;
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            title={option.value}
            onClick={() => onChange?.(option.value)}
            className={cn(styles.option, active ? styles.optionActive : styles.optionIdle)}
          >
            <span
              className={cn(styles.iconBox, active ? styles.iconBoxActive : styles.iconBoxIdle)}
            >
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span className={cn(styles.label, active ? styles.labelActive : styles.labelIdle)}>
              {option.label}
            </span>
            {active && (
              <span className={styles.check}>
                <Check className="size-2.5" strokeWidth={3} aria-hidden="true" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
