import { coffees } from "../lib/coffees"
import RoastFilter from "../ui/RoastFilter"
import HomeButton from "../ui/HomeButton"

export default function CoffeesPage() {
  return (
    <main>
      <h1>Our Coffees</h1>
        <RoastFilter coffees={coffees} />
      <HomeButton />
    </main>
  )
}
