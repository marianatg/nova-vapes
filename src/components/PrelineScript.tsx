"use client";

import { useEffect } from "react";

export default function PrelineScript() {
  useEffect(() => {
    const init = async () => {
      const { HSStaticMethods } = await import("preline");
      HSStaticMethods?.autoInit();
    };
    init();
  }, []);

  return null;
}
