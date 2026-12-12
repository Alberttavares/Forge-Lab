"use client";

import type { ReactNode } from "react";
import type { ValidationErrors } from "@/infrastructure/http";
import {
  FeedbackContainer,
  FeedbackDescription,
  FeedbackTitle,
  ValidationList,
  type FeedbackTone,
} from "./FeedbackState.styles";

export interface FeedbackStateProps {
  tone?: FeedbackTone;
  title: string;
  description?: string;
  validationErrors?: ValidationErrors;
  action?: ReactNode;
}

export function FeedbackState({
  tone = "neutral",
  title,
  description,
  validationErrors,
  action,
}: FeedbackStateProps) {
  const role = tone === "error" ? "alert" : "status";

  return (
    <FeedbackContainer $tone={tone} role={role}>
      <FeedbackTitle>{title}</FeedbackTitle>
      {description ? <FeedbackDescription>{description}</FeedbackDescription> : null}
      {validationErrors ? (
        <ValidationList>
          {Object.entries(validationErrors).flatMap(([field, messages]) =>
            messages.map((msg, idx) => (
              <li key={`${field}-${idx}`}>
                <strong>{field}:</strong> {msg}
              </li>
            ))
          )}
        </ValidationList>
      ) : null}
      {action ? <div style={{ marginTop: "0.75rem" }}>{action}</div> : null}
    </FeedbackContainer>
  );
}
