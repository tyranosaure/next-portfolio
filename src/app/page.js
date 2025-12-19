import { client } from "../services/sanity"
import Home from "./Home"

export default async function HomePage() {
  const { hero, projects, experiences, navigation, screens, skills } =
    await GetSanityData()
  return (
    <Home
      hero={hero}
      projects={projects}
      experiences={experiences}
      navigation={navigation}
      screens={screens}
      skills={skills}
    />
  )
}

async function GetSanityData() {
  const hero = await client.fetch(`*[_type == "hero"]`)
  const navigation = await client.fetch(`*[_type == "navigation"]`)
  const projects = await client.fetch(`*[_type == "project"]`)
  const experiences = await client.fetch(`*[_type == "experience"]`)
  const screens = await client.fetch(`*[_type == "screens"]`)
  const skills = await client.fetch(`*[_type == "skills"]`)

  return {
    hero,
    projects,
    experiences,
    navigation,
    screens,
    skills,
  }
}
