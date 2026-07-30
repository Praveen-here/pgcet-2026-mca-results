"use client";

import * as React from "react";
import { motion, useInView } from "framer-motion";
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  Gift,
  MinusCircle,
  Share2,
  Copy,
  Check,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimatedNumber } from "@/components/animated-number";
import { AVERAGE_MARKS, TOTAL_STUDENTS } from "@/lib/constants";

export interface ResultData {
  registerNumber: string;
  examCenter: string;
  version: string;
  marks: number;
  correct: number;
  grace: number;
  wrong: number;
  unanswered: number;
  rank: number;
}

export function ResultCard({ result }: { result: ResultData }) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });
  const [copied, setCopied] = React.useState(false);

  const breakdown = [
    { label: "Correct", value: result.correct, icon: CheckCircle2 },
    { label: "Wrong", value: result.wrong, icon: XCircle },
    { label: "Grace", value: result.grace, icon: Gift },
    { label: "Unanswered", value: result.unanswered, icon: MinusCircle },
  ];

  function shareUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set("rn", result.registerNumber);
    return url.toString();
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(shareUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function handleShare() {
    const url = shareUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title: "PGCET 2026 MCA Result", url });
      } catch {
        // user cancelled — no-op
      }
    } else {
      await handleCopy();
    }
  }

  return (
    <Card ref={cardRef} className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-base">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <GraduationCap className="w-4 h-4" />
            <span>{result.registerNumber}</span>
          </div>
          <span className="rounded-md border px-2 py-1 text-xs font-normal text-muted-foreground">
            Version {result.version}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Main metric section: marks + rank, mirrored styling */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <p className="text-4xl font-bold tracking-tight">
              <AnimatedNumber value={result.marks} />
              <span className="text-base font-normal text-muted-foreground">/100</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">Marks</p>
          </div>
          <div className="text-right">
            <p className="text-4xl font-bold tracking-tight text-emerald-500">
              <AnimatedNumber value={result.rank} />
              <span className="text-base font-normal text-muted-foreground">
                /{TOTAL_STUDENTS}
              </span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">Rank</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="relative h-2 rounded-full bg-muted">
            <motion.div
              className="absolute h-2 rounded-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: isInView ? `${Math.min(result.marks, 100)}%` : 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <motion.div
              className="absolute top-1/2 -translate-y-1/2"
              style={{
                left: `${AVERAGE_MARKS}%`,
                width: "1px",
                height: "16px",
                backgroundColor: "hsl(var(--foreground))",
              }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: isInView ? 1 : 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Cohort average</span>
            <span>{AVERAGE_MARKS}</span>
          </div>
        </div>

        {/* Answer breakdown */}
        <div className="space-y-3 mb-6">
          <h3 className="text-sm font-medium">Answer breakdown</h3>
          {breakdown.map(({ label, value, icon: Icon }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon className="w-4 h-4 text-muted-foreground" />
              <span className="flex-1 text-sm">{label}</span>
              <span className="text-sm font-medium">{value}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-muted-foreground text-center mb-4">
          Exam center {result.examCenter}
        </p>

        {/* Action buttons */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="w-full" onClick={handleShare}>
            <Share2 className="w-3 h-3 mr-2" />
            Share
          </Button>
          <Button variant="outline" size="sm" className="w-full" onClick={handleCopy}>
            {copied ? <Check className="w-3 h-3 mr-2" /> : <Copy className="w-3 h-3 mr-2" />}
            {copied ? "Copied" : "Copy link"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
