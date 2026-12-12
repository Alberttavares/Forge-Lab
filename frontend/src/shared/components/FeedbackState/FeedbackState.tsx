"use client";

import type { ReactNode } from "react";
import type { ValidationErrors } from "@/infrastructure/http";
import {
  ActionSlot,
  FeedbackBody,
  FeedbackContainer,
  FeedbackDescription,
  FeedbackHeader,
  FeedbackTitle,
  IconSlot,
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

function ToneIcon({ tone }: { tone: FeedbackTone }) {
  switch (tone) {
    case "success":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      );
    case "error":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
    case "warning":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      );
  }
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
      <FeedbackHeader>
        <IconSlot aria-hidden="true">
          <ToneIcon tone={tone} />
        </IconSlot>
        <FeedbackBody>
          <FeedbackTitle>{title}</FeedbackTitle>
          {description ? (
            <FeedbackDescription>{description}</FeedbackDescription>
          ) : null}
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
          {action ? <ActionSlot>{action}</ActionSlot> : null}
        </FeedbackBody>
      </FeedbackHeader>
    </FeedbackContainer>
  );
}
