"use client";

import { useEffect, useRef, useState } from "react";

type LikesResponse = {
  likes: number;
  liked: boolean;
};

export function LikeButton() {
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pulse, setPulse] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pulseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadLikes() {
      try {
        const response = await fetch("/api/likes", {
          cache: "no-store",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Unable to load likes");
        const data = (await response.json()) as LikesResponse;
        setLikes(Math.max(0, data.likes));
        setLiked(data.liked);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          console.error("Unable to load likes", error);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    let footerVisible = false;
    let interval: number | null = null;

    function stopLiveRefresh() {
      if (interval !== null) window.clearInterval(interval);
      interval = null;
    }

    function startLiveRefresh() {
      stopLiveRefresh();
      if (!footerVisible || document.visibilityState !== "visible") return;
      interval = window.setInterval(() => void loadLikes(), 30_000);
    }

    void loadLikes();

    const observer = new IntersectionObserver(([entry]) => {
      footerVisible = entry.isIntersecting;
      if (footerVisible) void loadLikes();
      startLiveRefresh();
    });

    if (containerRef.current) observer.observe(containerRef.current);
    document.addEventListener("visibilitychange", startLiveRefresh);

    return () => {
      controller.abort();
      observer.disconnect();
      stopLiveRefresh();
      document.removeEventListener("visibilitychange", startLiveRefresh);
      if (pulseTimerRef.current) window.clearTimeout(pulseTimerRef.current);
    };
  }, []);

  async function handleLike() {
    if (liked || saving || loading) return;

    const previousLikes = likes;
    setLikes((current) => current + 1);
    setLiked(true);
    setSaving(true);
    setPulse(true);
    pulseTimerRef.current = window.setTimeout(() => setPulse(false), 600);

    try {
      const response = await fetch("/api/likes", { method: "POST" });
      if (!response.ok) throw new Error("Unable to save like");
      const data = (await response.json()) as LikesResponse;
      setLikes(Math.max(0, data.likes));
      setLiked(data.liked);
    } catch (error) {
      console.error("Unable to save like", error);
      setLikes(previousLikes);
      setLiked(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div ref={containerRef} className="flex h-10 items-center">
      <button
        type="button"
        onClick={handleLike}
        disabled={loading || saving || liked}
        aria-label={liked ? `You liked this website. ${likes} likes` : `Like this website. ${likes} likes`}
        className={`group relative flex h-10 w-40 transform items-center justify-center rounded-full border-2 p-3 transition-all duration-300 ease-in-out ${
          liked
            ? "cursor-default border-[var(--sec)]"
            : "border-[var(--white-icon)] hover:scale-105 hover:border-[var(--white)]"
        } ${pulse ? "animate-heart-pulse" : ""}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className={`h-6 w-6 transition-all duration-300 ease-in-out ${
            liked
              ? "scale-110 text-[var(--sec)]"
              : "text-[var(--white-icon)] group-hover:scale-105 group-hover:text-[var(--white)]"
          }`}
        >
          <path d="M16.5 3C19.5376 3 22 5.5 22 9C22 16 14.5 20 12 21.5C9.5 20 2 16 2 9C2 5.5 4.5 3 7.5 3C9.35997 3 11 4 12 5C13 4 14.64 3 16.5 3ZM12.9339 18.6038C13.8155 18.0485 14.61 17.4955 15.3549 16.9029C18.3337 14.533 20 11.9435 20 9C20 6.64076 18.463 5 16.5 5C15.4241 5 14.2593 5.56911 13.4142 6.41421L12 7.82843L10.5858 6.41421C9.74068 5.56911 8.5759 5 7.5 5C5.55906 5 4 6.6565 4 9C4 11.9435 5.66627 14.533 8.64514 16.9029C9.39 17.4955 10.1845 18.0485 11.0661 18.6038C11.3646 18.7919 11.6611 18.9729 12 19.1752C12.3389 18.9729 12.6354 18.7919 12.9339 18.6038Z" />
        </svg>
        <span className="pl-3 text-sm font-medium text-[var(--white)]">
          {likes} Likes
        </span>
      </button>
    </div>
  );
}
