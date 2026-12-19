"use client"

import { ImageIcon } from "@/components/ui/Icons"
import Image from "next/image"
import { useEffect, useState } from "react"

export interface SafeImageProps {
  src?: string | null
  alt: string
  className?: string
  fallbackLabel?: string
  priority?: boolean
  sizes?: string
  fill?: boolean
  width?: number
  height?: number
}

/**
 * Wraps `next/image` with a monochrome placeholder box whenever `src` is
 * missing, empty, or fails to load at runtime.
 */
export function SafeImage({
  src,
  alt,
  className = "",
  fallbackLabel,
  priority = false,
  sizes,
  fill = true,
  width,
  height,
}: SafeImageProps) {
  const trimmedSrc = typeof src === "string" ? src.trim() : ""
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    setHasError(false)
  }, [trimmedSrc])

  if (!trimmedSrc || hasError) {
    return (
      <div
        className={`safe-image-placeholder ${className}`.trim()}
        role="img"
        aria-label={alt}
      >
        <ImageIcon size={32} strokeWidth={1.25} aria-hidden="true" />
        {fallbackLabel && <span className="safe-image-label">{fallbackLabel}</span>}
      </div>
    )
  }

  if (fill) {
    return (
      <Image
        src={trimmedSrc}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
        onError={() => setHasError(true)}
      />
    )
  }

  return (
    <Image
      src={trimmedSrc}
      alt={alt}
      width={width ?? 800}
      height={height ?? 500}
      sizes={sizes}
      priority={priority}
      className={className}
      onError={() => setHasError(true)}
    />
  )
}
