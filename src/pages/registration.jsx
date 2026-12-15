import Registration from '../components/Registration/Registration'
import { modalities } from '../data/modalities.js'

export default function RegistrationPage() {
  return <Registration modalities={modalities} />
}
