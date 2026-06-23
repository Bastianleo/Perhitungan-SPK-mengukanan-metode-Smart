export interface StepInfo {
  id: string;
  label: string;
  done: boolean;
}

interface StepperProps {
  steps: StepInfo[];
}

export default function Stepper({ steps }: StepperProps) {
  const lastDoneIndex = steps.reduce(
    (acc, s, i) => (s.done ? i : acc),
    -1
  );

  const handleClick = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <nav className="stepper" aria-label="Alur metode SMART">
      {steps.map((step, i) => {
        const isCurrent = i === lastDoneIndex + 1;
        const stateClass = step.done
          ? "is-done"
          : isCurrent
          ? "is-current"
          : "";

        return (
          <div className={`stepper-item ${stateClass}`} key={step.id}>
            <button
              type="button"
              className="stepper-node"
              onClick={() => handleClick(step.id)}
            >
              <span className="stepper-circle">
                {step.done ? "✓" : i + 1}
              </span>
              <span className="stepper-label">{step.label}</span>
            </button>
            <span className="stepper-line" />
          </div>
        );
      })}
    </nav>
  );
}
