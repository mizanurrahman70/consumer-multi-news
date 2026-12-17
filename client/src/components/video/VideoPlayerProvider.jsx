"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

import { VideoModal } from "@/components/video/VideoModal";

const VideoPlayerContext = createContext(null);

/** Hosts the single site-wide video modal and exposes `openVideo`. */
export function VideoPlayerProvider({ children }) {
  const [activeVideo, setActiveVideo] = useState(null);

  const openVideo = useCallback((video) => setActiveVideo(video), []);
  const closeVideo = useCallback(() => setActiveVideo(null), []);
  const value = useMemo(() => ({ openVideo }), [openVideo]);

  return (
    <VideoPlayerContext.Provider value={value}>
      {children}
      <VideoModal video={activeVideo} onClose={closeVideo} />
    </VideoPlayerContext.Provider>
  );
}

export function useVideoPlayer() {
  const context = useContext(VideoPlayerContext);
  if (!context) throw new Error("useVideoPlayer must be used inside <VideoPlayerProvider>");
  return context;
}
