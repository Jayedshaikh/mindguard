"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import PageContainer from "@/components/layout/PageContainer";
import AssessmentIntro from "@/components/assessment/AssessmentIntro";
import QuestionStepper from "@/components/assessment/QuestionStepper";
import AssessmentResult from "@/components/assessment/AssessmentResult";
import FadeIn from "@/components/animations/FadeIn";
import api from "@/lib/api";
import {
  ASSESSMENT_OPTIONS,
  PHQ9_QUESTIONS,
  GAD7_QUESTIONS,
  getPHQSeverity,
  getGADSeverity,
  calculateWellnessScore,
} from "@/lib/assessment-data";

type Stage = "intro" | "phq" | "gad" | "result";

export default function AssessmentPage() {
  const router = useRouter();

  const [stage, setStage] = useState<Stage>("intro");
  const [phqIndex, setPhqIndex] = useState(0);
  const [gadIndex, setGadIndex] = useState(0);
  const [phqAnswers, setPhqAnswers] = useState<number[]>(Array(PHQ9_QUESTIONS.length).fill(-1));
  const [gadAnswers, setGadAnswers] = useState<number[]>(Array(GAD7_QUESTIONS.length).fill(-1));
  const [submitting, setSubmitting] = useState(false);

  const phqScore = useMemo(
    () => phqAnswers.filter((a) => a >= 0).reduce((sum, value) => sum + value, 0),
    [phqAnswers]
  );

  const gadScore = useMemo(
    () => gadAnswers.filter((a) => a >= 0).reduce((sum, value) => sum + value, 0),
    [gadAnswers]
  );

  const phqSeverity = getPHQSeverity(phqScore);
  const gadSeverity = getGADSeverity(gadScore);
  const wellnessScore = calculateWellnessScore(phqScore, gadScore);

  const handleSelectPHQ = (value: number) => {
    const updated = [...phqAnswers];
    updated[phqIndex] = value;
    setPhqAnswers(updated);
  };

  const handleSelectGAD = (value: number) => {
    const updated = [...gadAnswers];
    updated[gadIndex] = value;
    setGadAnswers(updated);
  };

  const submitAssessments = async () => {
    try {
      setSubmitting(true);

      await api.post("/assessment/submit", {
        type: "PHQ9",
        answers: phqAnswers.map((answer, index) => ({
          questionIndex: index,
          answer,
        })),
      });

      await api.post("/assessment/submit", {
        type: "GAD7",
        answers: gadAnswers.map((answer, index) => ({
          questionIndex: index,
          answer,
        })),
      });

      setStage("result");
    } catch (error) {
      console.error("Assessment submit error:", error);
      alert("Failed to save assessment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="py-14 md:py-20">
        <PageContainer>
          <FadeIn delay={0.05}>
            {stage === "intro" && <AssessmentIntro onStart={() => setStage("phq")} />}

            {stage === "phq" && (
              <QuestionStepper
                title="Emotional check-in • Part 1"
                description="Over the last 2 weeks, how often have you been bothered by the following?"
                question={PHQ9_QUESTIONS[phqIndex]}
                currentStep={phqIndex + 1}
                totalSteps={PHQ9_QUESTIONS.length}
                options={ASSESSMENT_OPTIONS}
                selectedValue={phqAnswers[phqIndex] >= 0 ? phqAnswers[phqIndex] : null}
                onSelect={handleSelectPHQ}
                onBack={() => {
                  if (phqIndex === 0) setStage("intro");
                  else setPhqIndex((prev) => prev - 1);
                }}
                onNext={() => {
                  if (phqIndex === PHQ9_QUESTIONS.length - 1) {
                    setStage("gad");
                  } else {
                    setPhqIndex((prev) => prev + 1);
                  }
                }}
              />
            )}

            {stage === "gad" && (
              <QuestionStepper
                title="Emotional check-in • Part 2"
                description="Now, over the last 2 weeks, how often have the following feelings been present?"
                question={GAD7_QUESTIONS[gadIndex]}
                currentStep={gadIndex + 1}
                totalSteps={GAD7_QUESTIONS.length}
                options={ASSESSMENT_OPTIONS}
                selectedValue={gadAnswers[gadIndex] >= 0 ? gadAnswers[gadIndex] : null}
                onSelect={handleSelectGAD}
                onBack={() => {
                  if (gadIndex === 0) setStage("phq");
                  else setGadIndex((prev) => prev - 1);
                }}
                onNext={() => {
                  if (gadIndex === GAD7_QUESTIONS.length - 1) {
                    submitAssessments();
                  } else {
                    setGadIndex((prev) => prev + 1);
                  }
                }}
              />
            )}

            {stage === "result" && (
              <AssessmentResult
                phqScore={phqScore}
                gadScore={gadScore}
                phqSeverity={phqSeverity.label}
                gadSeverity={gadSeverity.label}
                wellnessScore={wellnessScore}
              />
            )}
          </FadeIn>

          {submitting && (
            <div className="mt-6 text-center text-sm text-muted-foreground">
              Saving your assessment...
            </div>
          )}
        </PageContainer>
      </section>
    </main>
  );
}