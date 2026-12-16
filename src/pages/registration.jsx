// Importa o formulário de cadastro.
import Registration from '../components/Registration/Registration'
// Importa a lista de modalidades utilizada pelo formulário.
import { modalities } from '../data/modalities.js'

// Componente que representa a página de cadastro.
export default function RegistrationPage() {
  // Renderiza o formulário e envia a lista de modalidades como propriedade.
  return <Registration modalities={modalities} />
}
