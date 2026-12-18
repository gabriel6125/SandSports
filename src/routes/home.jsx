import Hero from '../components/Hero/Hero'
import Modalities from '../components/Modalities/Modalities'
import { modalities } from '../data/modalities.js'

export default function Home() {
  return (
    <>
      <Hero />
      <Modalities modalities={modalities} />
    </>
  )
}
