"use client";

import { Button } from "@/components/ui/button";
import ProgressSoftBar from "./ProgressSoftBar";

type Option = {
  value: number;
  label: string;
};

type QuestionStepperProps = {
  title: string;
  description: string;
  question: string;
  currentStep: number;
  totalSteps: number;
  options: Option[];
  selectedValue: number | null;
  onSelect: (value: number) => void;
  onNext: () => void;
  onBack: () => void;
};

export default function QuestionStepper({
  title,
  description,
  question,
  currentStep,
  totalSteps,
  options,
  selectedValue,
  onSelect,
  onNext,
  onBack,
}: QuestionStepperProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="rounded-[2rem] border border-border/70 bg-white/85 p-8 soft-shadow md:p-10">
      <div className="mb-6 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-accent px-4 py-2 text-sm text-accent-foreground">
            {title}
          </span>
          <span className="text-sm text-muted-foreground">
            Question {currentStep} of {totalSteps}
          </span>
        </div>

        <ProgressSoftBar value={progress} />
      </div>

      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">{description}</p>
        <h2 className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
          {question}
        </h2>
      </div>

      <div className="mt-8 space-y-3">
        {options.map((option) => {
          const isSelected = selectedValue === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onSelect(option.value)}
              className={`w-full rounded-2xl border px-5 py-4 text-left transition ${
                isSelected
                  ? "border-primary bg-primary/10 ring-2 ring-primary/15"
                  : "border-border bg-white hover:bg-muted/40"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-foreground">
                  {option.label}
                </span>
                <div
                  className={`h-4 w-4 rounded-full border ${
                    isSelected
                      ? "border-primary bg-primary"
                      : "border-muted-foreground/30 bg-white"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="rounded-full px-6">
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={selectedValue === null}
          className="rounded-full px-6"
        >
          {currentStep === totalSteps ? "Finish" : "Next"}
        </Button>
      </div>
    </div>
  );
}