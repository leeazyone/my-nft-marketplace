// src/hooks/useFavorites.ts
"use client";

import { useEffect, useState } from "react";

// tokenId를 string으로 저장 (bigint는 그대로 localStorage에 못 넣으니까)
const STORAGE_KEY = "favoriteNfts";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  // 처음 마운트 시 localStorage에서 불러오기
  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        setFavorites(parsed);
      }
    } catch (e) {
      console.error("Failed to parse favoriteNfts from localStorage", e);
    }
  }, []);

  // localStorage에 저장하는 함수
  const save = (next: string[]) => {
    setFavorites(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  };

  // 이 tokenId가 찜인지 여부
  const isFavorite = (tokenId: bigint) => {
    const id = tokenId.toString();
    return favorites.includes(id);
  };

  // 토글 (찜/해제)
  const toggleFavorite = (tokenId: bigint) => {
    const id = tokenId.toString();
    if (favorites.includes(id)) {
      // 해제
      const next = favorites.filter((f) => f !== id);
      save(next);
    } else {
      // 추가
      const next = [...favorites, id];
      save(next);
    }
  };

  return {
    favorites,
    isFavorite,
    toggleFavorite,
  };
}
