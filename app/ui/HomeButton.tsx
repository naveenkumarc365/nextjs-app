"use client"
import { useRouter } from "next/navigation";
import styles from "../coffees/coffeeStyles.module.css"
// 1. Add the "use client" directive at the top - useRouter is a browser hook.
// 2. Import useRouter from "next/navigation" and call it inside the component.
// 3. On the button's onClick, navigate to "/" with router.push.

export default function HomeButton() {
    const router = useRouter();
  return (
    <button className={styles.homeButton} type="button" onClick={() => router.push("/")}>
      Back to Roastery
    </button>
  )
}
