"use client";

import React, { Suspense } from "react";
import Spline from "@splinetool/react-spline";

export default function MobileSplineHero() {
  return (
    <div style={{
      position: "absolute",
      width: "140%",
      height: "140%",
      left: "-20%",
      top: "-20%",
      zIndex: 1,
      opacity: 1,
      pointerEvents: "auto",
      transform: "scale(0.65)",
      transformOrigin: "center center",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <Suspense fallback={null}>
        <Spline
          scene="https://prod.spline.design/l7hjAaTs1I5p48LJ/scene.splinecode"
        />
      </Suspense>
    </div>
  );
}
