import { translateDS } from "../../localization";
import React from "react";
import { Stepper } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

export interface Step { title: string; description?: string; }
export interface StepsProps { steps: Step[]; current: number; onChange?: (i: number) => void; allowNextStepsSelect?: boolean; size?: "xs" | "sm" | "md" | "lg" | "xl"; className?: string; }

export function Steps({ steps, current, onChange, allowNextStepsSelect = false, size = "md", className }: StepsProps) {
  const isMobile = useMediaQuery("(max-width: 640px)");

  if (isMobile) {
    return (
      <ol className={`sys-steps-mobile ${className ?? ""}`} aria-label={translateDS("خطوات النموذج")}>
        {steps.map((step, index) => {
          const isActive = index === current;
          const isDone = index < current;
          const canSelect = Boolean(onChange) && (allowNextStepsSelect || index <= current);
          return (
            <li
              key={step.title}
              className={`sys-steps-mobile-item${isActive ? " is-active" : ""}${isDone ? " is-done" : ""}`}
            >
              <button
                type="button"
                className="sys-steps-mobile-btn"
                aria-current={isActive ? "step" : undefined}
                disabled={!canSelect}
                onClick={() => onChange?.(index)}
              >
                <span className="sys-steps-mobile-num">{isDone ? "✓" : index + 1}</span>
                <span className="sys-steps-mobile-label">{step.title}</span>
              </button>
              {index < steps.length - 1 && <span className="sys-steps-mobile-line" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    );
  }

  return (
    <Stepper
      active={current}
      onStepClick={onChange ? (stepIndex) => onChange(stepIndex) : undefined}
      className={className}
      allowNextStepsSelect={allowNextStepsSelect}
      size={size}
      wrap
    >
      {steps.map((s, i) => (
        <Stepper.Step key={i} label={s.title} description={s.description} />
      ))}
    </Stepper>
  );
}
