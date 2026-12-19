"use client"

import { useEffect } from "react"

export function ScrollReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll(".animate-on-scroll")
    if (typeof IntersectionObserver === "undefined") {
      elements.forEach((element) => element.classList.add("animate-in"))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return null
}
