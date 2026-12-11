"use client";

import { useState, useEffect } from "react";

export function useNativeUsd() {
  const [price, setPrice] = useState<number | null>(null);

  useEffect(() => {
    // Fetch from /api/native-usd or oracle
    setPrice(null);
  }, []);

  return price;
}
