"use client";

// Split into its own chunk (loaded via next/dynamic from CvRequestForm) so the 600KB+
// animation JSON never ships in the initial page bundle — only on a successful send.
// lottie-react 3 uses a named export and takes the animation through `src`.
import { Lottie } from "lottie-react";
import animationData from "@/data/confetti.json";

export default function CvSuccessConfetti({ className }: { className?: string }) {
  return <Lottie src={animationData} autoplay loop={false} className={className} />;
}
