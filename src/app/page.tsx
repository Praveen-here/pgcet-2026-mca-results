"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FeedbackForm } from "@/components/feedback-form";
import { ResultCard, type ResultData } from "@/components/result-card";

type Status = "idle" | "loading" | "found" | "not_found" | "error";

export default function Home() {
  const [registerNumber, setRegisterNumber] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState<ResultData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  async function lookup(trimmed: string) {
    if (!/^\d{9}$/.test(trimmed)) {
      setStatus("error");
      setErrorMessage("Enter a valid 9-digit register number.");
      return;
    }

    setStatus("loading");
    setResult(null);
    try {
      const res = await fetch(`/api/result?registerNumber=${trimmed}`);
      const data = await res.json();
      if (res.status === 404) {
        setStatus("not_found");
        return;
      }
      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong.");
        return;
      }
      setResult(data);
      setStatus("found");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong. Please try again.");
    }
  }

  // Deep-link support: a shared/copied link carries ?rn=<registerNumber>,
  // so opening it looks the result up automatically.
  useEffect(() => {
    const rn = new URLSearchParams(window.location.search).get("rn");
    if (rn) {
      setRegisterNumber(rn);
      lookup(rn);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    lookup(registerNumber.trim());
  }

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-16 sm:py-24">
      <div className="w-full max-w-lg space-y-6">
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight">
            PGCET 2026 MCA Result
          </h1>
          <p className="text-sm text-muted-foreground">
            Unofficial result &amp; rank checker — pending KEA&apos;s official
            publication.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Check your result</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="registerNumber">Register number</Label>
                <Input
                  id="registerNumber"
                  inputMode="numeric"
                  placeholder="e.g. 201171001"
                  value={registerNumber}
                  onChange={(e) => setRegisterNumber(e.target.value)}
                  maxLength={9}
                />
              </div>
              <Button type="submit" className="w-full" disabled={status === "loading"}>
                {status === "loading" ? "Checking..." : "Check result"}
              </Button>
            </form>

            {status === "not_found" && (
              <p className="mt-3 text-sm text-muted-foreground text-center">
                No result found for this register number.
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 text-sm text-destructive text-center">{errorMessage}</p>
            )}
          </CardContent>
        </Card>

        {status === "found" && result && (
          <>
            <ResultCard result={result} />

            <Card>
              <CardContent className="pt-6">
                <FeedbackForm registerNumber={result.registerNumber} />
              </CardContent>
            </Card>
          </>
        )}

        <p className="text-center text-xs text-muted-foreground">
          Developed by{" "}
          <a
            href="https://praveen-in.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-foreground"
          >
            your friend
          </a>
        </p>
      </div>
    </main>
  );
}
