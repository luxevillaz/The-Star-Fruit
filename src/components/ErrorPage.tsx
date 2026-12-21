"use client";

import { AlertTriangle, RefreshCw } from "lucide-react";

export default function ErrorPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900 flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
            Error 503 · Temporarily Unavailable
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
            We&apos;ll Be Back Soon
          </h1>
          <p className="text-base text-gray-600 leading-relaxed pt-1">
            Our website is currently undergoing scheduled updates and maintenance.
            We apologize for the inconvenience and appreciate your patience.
          </p>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh Page
          </button>
        </div>
      </div>
    </main>
  );
}
