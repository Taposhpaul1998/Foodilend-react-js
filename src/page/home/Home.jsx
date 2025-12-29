import Subscribe from "../../components/subscribe/Subscribe"
import Categorys from "./categorys/Categorys"
import Hero from "./hero/Hero"
import "./home.css"
import Instagram from "./Instagram/Instagram"
import LearnMore from "./learnMore/LearnMore"
import MoreRecipes from "./moreRecipes/MoreRecipes"
import Recipes from "./recipes/Recipes"

export default function Home() {
  return (
    <>
      <Hero />
      <Categorys />
      <Recipes />
      <LearnMore />
      <Instagram />
      <MoreRecipes />
      <Subscribe />
    </>
  )
}
