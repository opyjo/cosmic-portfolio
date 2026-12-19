"use client";

import { useState } from "react";
import { ThumbsDown, ThumbsUp } from "lucide-react";

export default function Feedback() {
  const [feedback, setFeedback] = useState<"positive" | "negative" | null>(
    null
  );

  return (
    <div className="mt-1 flex items-center gap-1.5 pl-1">
      <span className="text-[11px] text-muted-foreground">Helpful?</span>
      <button
        type="button"
        onClick={() => setFeedback("positive")}
        aria-label="Mark response helpful"
        className={`rounded-full p-1 transition-colors ${
          feedback === "positive"
            ? "bg-primary/15 text-primary"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        }`}
      >
        <ThumbsUp className="h-3 w-3" />
      </button>
      <button
        type="button"
        onClick={() => setFeedback("negative")}
        aria-label="Mark response not helpful"
        className={`rounded-full p-1 transition-colors ${
          feedback === "negative"
            ? "bg-destructive/15 text-destructive"
            : "text-muted-foreground hover:bg-muted hover:text-foreground"
        }`}
      >
        <ThumbsDown className="h-3 w-3" />
      </button>
    </div>
  );
}
