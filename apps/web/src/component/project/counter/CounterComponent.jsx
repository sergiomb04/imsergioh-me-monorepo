"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Plus, Minus, RotateCcw } from "lucide-react";

const COUNT_FORMATTER = new Intl.NumberFormat("es-ES");

export default function CounterComponent() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const stepOptions = [1, 5, 10, 100];

  const increaseCount = useCallback(() => {
    setCount((prev) => {
      if (prev >= Number.MAX_SAFE_INTEGER - step) return prev;
      return prev + step;
    });
  }, [step]);

  const decreaseCount = useCallback(() => {
    setCount((prev) => {
      if (prev <= Number.MIN_SAFE_INTEGER + step) return prev;
      return prev - step;
    });
  }, [step]);

  const resetCount = useCallback(() => {
    setCount(0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (["INPUT", "TEXTAREA"].includes(e.target?.tagName)) return;
      if (e.key === "ArrowUp" || e.key === " ") {
        e.preventDefault();
        increaseCount();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        decreaseCount();
      } else if (e.key.toLowerCase() === "r") {
        e.preventDefault();
        resetCount();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [increaseCount, decreaseCount, resetCount]);

  const formattedCount = COUNT_FORMATTER.format(count);

  const getFontSizeClass = (textLength) => {
    if (textLength <= 6) return "text-5xl sm:text-6xl font-semibold";
    if (textLength <= 10) return "text-4xl sm:text-5xl font-semibold";
    if (textLength <= 14) return "text-3xl sm:text-4xl font-semibold";
    if (textLength <= 18) return "text-2xl sm:text-3xl font-semibold";
    return "text-xl sm:text-2xl font-semibold break-all";
  };

  return (
    <div className="w-full max-w-md flex flex-col gap-4">
      <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-6 flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-semibold tracking-tight text-white">
            Contador Infinito
          </h1>
          <span className="text-xs font-mono text-zinc-500">
            Paso: &plusmn;{step}
          </span>
        </div>

        {/* Display */}
        <div className="flex items-center justify-center min-h-[110px] sm:min-h-[130px] px-4 py-3 rounded-lg border border-zinc-800/80 bg-zinc-950/80 text-center">
          <p
            className={`${getFontSizeClass(
              formattedCount.length
            )} font-mono text-white tracking-tight transition-all`}
          >
            {formattedCount}
          </p>
        </div>

        {/* Step Selector */}
        <div className="flex items-center justify-between gap-1.5 p-1 rounded-lg bg-zinc-950/70 border border-zinc-800/80">
          {stepOptions.map((val) => {
            const isActive = step === val;
            return (
              <button
                key={val}
                type="button"
                onClick={() => setStep(val)}
                className={`flex-1 py-1.5 rounded-md text-xs font-mono transition-colors ${
                  isActive
                    ? "bg-zinc-800 text-white font-medium"
                    : "text-zinc-500 hover:text-zinc-200"
                }`}
              >
                +{val}
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={increaseCount}
            className="flex items-center justify-center gap-2 rounded-lg bg-white py-3 px-4 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
          >
            <Plus className="w-4 h-4" />
            <span>Sumar</span>
          </button>

          <button
            type="button"
            onClick={decreaseCount}
            className="flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 py-3 px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800 hover:text-white"
          >
            <Minus className="w-4 h-4" />
            <span>Restar</span>
          </button>

          <button
            type="button"
            onClick={resetCount}
            className="col-span-2 flex items-center justify-center gap-2 rounded-lg border border-zinc-800/70 bg-transparent py-2 px-4 text-xs font-medium text-zinc-400 transition-colors hover:border-zinc-700 hover:bg-zinc-900/60 hover:text-zinc-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Restablecer</span>
          </button>
        </div>
      </div>
    </div>
  );
}
