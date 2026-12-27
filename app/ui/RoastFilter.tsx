"use client"

import { useState } from "react"
import FavoriteButton from "./FavoriteButton"
import { type Coffee } from "../lib/coffees"
import styles from "../coffees/coffeeStyles.module.css"

const ROASTS = ["All", "Light", "Medium", "Dark"]

export default function RoastFilter({ coffees }: { coffees: Coffee[] }) {
  const [roast, setRoast] = useState("All")

  const shown = coffees.filter(
    (coffee) => roast === "All" || coffee.roast === roast,
  )

  return (
    <>
      <div className={styles.filters}>
        {ROASTS.map((option) => (
          <button
            key={option}
            className={styles.filter}
            aria-pressed={roast === option}
            onClick={() => setRoast(option)}
          >
            {option}
          </button>
        ))}
      </div>
      <ul className={styles.coffees}>
        {shown.map((coffee) => (
          <li key={coffee.slug}>
            <div className={styles.coffeeHead}>
              <h2>{coffee.name}</h2>
              <span className={styles.price}>${coffee.price}</span>
            </div>
            <p className={styles.roast}>
              {coffee.roast} roast from {coffee.origin}
            </p>
            <p className={styles.notes}>{coffee.notes}</p>
            <FavoriteButton name={coffee.name} />
          </li>
        ))}
      </ul>
    </>
  )
}
