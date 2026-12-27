"use client"

import { useState } from "react"
import styles from "../coffees/coffeeStyles.module.css"

export default function FavoriteButton({ name }: { name: string }) {
  const [saved, setSaved] = useState(false)

  return (
    <button
      className={styles.fav}
      aria-pressed={saved}
      aria-label={`Save ${name} to favorites`}
      onClick={() => setSaved(!saved)}
    >
      {saved ? "♥ Saved" : "♡ Save"}
    </button>
  )
}
