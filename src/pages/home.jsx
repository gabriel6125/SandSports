// Importa a seção principal da página inicial.
import Hero from '../components/Hero/Hero'
// Importa a seção que apresenta as modalidades esportivas.
import Modalities from '../components/Modalities/Modalities'
// Importa os dados compartilhados das modalidades.
import { modalities } from '../data/modalities.js'

// Componente que monta a página inicial.
export default function Home() {
  return (
    <>
      {/* Exibe o banner principal. */}
      <Hero />
      {/* Exibe os cards com os dados das modalidades. */}
      <Modalities modalities={modalities} />
    </>
  )
}
