"use client";

import React from "react";

interface ProductGridSkeletonProps {
  cols?: 2 | 3 | 4;
}

export default function ProductGridSkeleton({ cols = 4 }: ProductGridSkeletonProps) {
  const gridCols =
    cols === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : cols === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`grid gap-x-8 gap-y-14 ${gridCols}`} aria-busy="true">
      {Array.from({ length: cols }).map((_, idx) => (
        <div key={idx} className="space-y-4 animate-pulse">
          <div className="aspect-[4/5] w-full bg-[#EAE8E3]/80 border border-black/[0.04]" />
          <div className="space-y-2">
            <div className="h-2.5 w-24 bg-[#EAE8E3]" />
            <div className="h-5 w-3/4 bg-[#EAE8E3]" />
            <div className="pt-2 border-t border-black/[0.04] flex items-center justify-between">
              <div className="h-4 w-20 bg-[#EAE8E3]" />
              <div className="h-3 w-12 bg-[#EAE8E3]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
