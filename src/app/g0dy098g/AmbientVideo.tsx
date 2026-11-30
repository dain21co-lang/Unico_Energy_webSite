"use client";

import { useState } from "react";
import type { ComponentPropsWithRef } from "react";

type AmbientVideoProps = ComponentPropsWithRef<"video">;

export default function AmbientVideo({
  className,
  poster,
  style,
  onPlaying,
  onPause,
  onTimeUpdate,
  ...props
}: AmbientVideoProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <>
      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className={`pointer-events-none absolute inset-0 ${className ?? ""}`}
          style={style}
        />
      )}
      <video
        {...props}
        className={`gi-ambient-video ${className ?? ""}`}
        style={style}
        controls={false}
        disablePictureInPicture
        data-playing={playing}
        onPlaying={(event) => {
          setPlaying(true);
          onPlaying?.(event);
        }}
        onPause={(event) => {
          setPlaying(false);
          onPause?.(event);
        }}
        onTimeUpdate={(event) => {
          if (!event.currentTarget.paused) setPlaying(true);
          onTimeUpdate?.(event);
        }}
      />
    </>
  );
}
