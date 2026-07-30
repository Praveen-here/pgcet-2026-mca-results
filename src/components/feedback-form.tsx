"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Rating = "accurate" | "inaccurate" | "not_sure";

const RATING_OPTIONS: { value: Rating; label: string }[] = [
  { value: "accurate", label: "Accurate" },
  { value: "inaccurate", label: "Not accurate" },
  { value: "not_sure", label: "Not sure" },
];

export function FeedbackForm({ registerNumber }: { registerNumber: string }) {
  const [rating, setRating] = useState<Rating | null>(null);
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");

  async function submit() {
    if (!rating) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registerNumber, rating, comment, website: "" }),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <p className="text-sm text-muted-foreground text-center py-2">
        Thanks for letting us know.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium">Was this result accurate?</p>
      <div className="flex gap-2">
        {RATING_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setRating(opt.value)}
            className={cn(
              "flex-1 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
              rating === opt.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-input bg-background hover:bg-accent",
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {rating && (
        <>
          <Textarea
            placeholder="Anything else you'd like to add? (optional)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={500}
            className="text-sm min-h-16"
          />
          <Button
            size="sm"
            className="w-full"
            onClick={submit}
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Submitting..." : "Submit feedback"}
          </Button>
          {status === "error" && (
            <p className="text-xs text-destructive">
              Something went wrong — please try again.
            </p>
          )}
        </>
      )}
    </div>
  );
}
