// Importa o hook usado para armazenar os dados digitados no formulário.
import { useState } from 'react'
// Importa os ícones usados nas mensagens de erro e sucesso.
import { AlertCircle, CheckCircle } from 'lucide-react'
// Importa os estilos exclusivos do formulário de cadastro.
import './Registration.css'

// Recebe o texto digitado e cria uma versão formatada como telefone.
function formatPhoneNumber(value) {
  // Remove caracteres não numéricos e limita o telefone a 11 dígitos.
  const digits = value.replace(/\D/g, '').slice(0, 11)
  // Separa os dois primeiros dígitos como código de área.
  const areaCode = digits.slice(0, 2)
  // Guarda o restante dos dígitos do telefone.
  const phoneNumber = digits.slice(2)

  // Retorna vazio quando o usuário apagou todo o conteúdo.
  if (!digits) {
    return ''
  }

  // Trata parcialmente o telefone enquanto ele ainda possui poucos dígitos.
  if (digits.length <= 2) {
    return digits.length === 2 ? `(${digits})` : `(${digits}`
  }

  // Define a posição do hífen conforme o formato de celular ou telefone fixo.
  const separatorPosition = digits.length > 10 ? 5 : 4
  // Separa o telefone em dois grupos e adiciona o hífen.
  const formattedPhoneNumber = phoneNumber.replace(
    new RegExp(`^(\\d{${separatorPosition}})(\\d+)`),
    '$1-$2',
  )

  // Monta o formato final com código de área e número.
  return `(${areaCode}) ${formattedPhoneNumber}`
}

// Normaliza o nome completo digitado pelo usuário.
function formatFullName(value) {
  return value
    // Permite somente letras, espaços, apóstrofos e hífens.
    .replace(/[^\p{L}\s'-]/gu, '')
    // Substitui sequências de espaços por um único espaço.
    .replace(/\s{2,}/g, ' ')
}

// Componente do formulário que recebe as modalidades disponíveis.
export default function Registration({ modalities }) {
  // Guarda os valores atuais de todos os campos do formulário.
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    modalidade: '',
  })
  // Guarda o estado visual exibido em mensagens de sucesso ou erro.
  const [status, setStatus] = useState({ type: null, message: '' })

  // Atualiza o estado sempre que o usuário altera um campo.
  function handleChange(event) {
    // Obtém o nome e o valor do campo que sofreu a alteração.
    const { name, value } = event.target
    // Aplica a formatação correspondente ao campo informado.
    const formattedValue = name === 'telefone'
      ? formatPhoneNumber(value)
      : name === 'nome'
        ? formatFullName(value)
        : name === 'email'
          ? value.replace(/\s/g, '').toLowerCase()
          : value

    // Atualiza somente a propriedade modificada, preservando os demais dados.
    setFormData((previous) => ({ ...previous, [name]: formattedValue }))
  }

  // Valida e processa o envio do formulário.
  function handleSubmit(event) {
    // Impede o recarregamento da página causado pelo envio HTML.
    event.preventDefault()
    // Localiza o campo de e-mail para consultar a validação nativa.
    const emailInput = event.currentTarget.elements.namedItem('email')
    // Divide o nome em partes e remove valores vazios.
    const nameParts = formData.nome.trim().split(/\s+/).filter(Boolean)
    // Remove caracteres não numéricos do telefone.
    const phoneDigits = formData.telefone.replace(/\D/g, '')

    // Verifica se faltam dados ou se o telefone tem quantidade inválida.
    if (
      nameParts.length < 2
      || !formData.email
      || !formData.modalidade
      || ![10, 11].includes(phoneDigits.length)
    ) {
      setStatus({ type: 'error', message: 'Por favor, preencha todos os campos obrigatórios.' })
      return
    }

    // Confirma que o e-mail é válido e pertence ao domínio Gmail.
    if (!emailInput.validity.valid || !formData.email.endsWith('@gmail.com')) {
      setStatus({ type: 'error', message: 'Por favor, informe um e-mail válido do Gmail (@gmail.com).' })
      return
    }

    // Exibe o estado de sucesso após a validação completa.
    setStatus({
      type: 'success',
      message: 'Cadastro realizado com sucesso! Em breve entraremos em contato.',
    })
  }

  function handleSimulate(type) {
    if (type === 'success') {
      setStatus({ type: 'success', message: 'Simulação: Cadastro enviado com sucesso!' })
    } else if (type === 'error') {
      setStatus({ type: 'error', message: 'Simulação: Erro ao processar o formulário.' })
    } else {
      setStatus({ type: null, message: '' })
    }
  }

  return (
    <section id="cadastro" className="registration-section">
      <div className="registration-card">
        <div className="registration-card__decoration" />
        <div className="registration-card__heading">
          <span>Faça Parte</span>
          <h2>Cadastro de Cliente</h2>
          <p>
            Preencha seus dados para receber novidades, horários e realizar
            pré-agendamento.
          </p>
        </div>

        {status.type && (
          <div className={`registration-alert registration-alert--${status.type}`} role="status">
            {status.type === 'success'
              ? <CheckCircle aria-hidden="true" />
              : <AlertCircle aria-hidden="true" />}
            <span>{status.message}</span>
          </div>
        )}

        <form className="registration-form" onSubmit={handleSubmit} noValidate>
          <div className="registration-field">
            <label htmlFor="nome">Nome Completo *</label>
            <input
              id="nome"
              type="text"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              placeholder="ex: João da Silva"
              autoComplete="name"
              required
            />
          </div>

          <div className="registration-form__row">
            <div className="registration-field">
              <label htmlFor="email">E-mail *</label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu@gmail.com"
                autoComplete="email"
                required
              />
            </div>

            <div className="registration-field">
              <label htmlFor="telefone">Telefone / WhatsApp *</label>
              <input
                id="telefone"
                type="tel"
                name="telefone"
                value={formData.telefone}
                onChange={handleChange}
                placeholder="(11) 99999-9999"
                autoComplete="tel"
                inputMode="tel"
                maxLength={15}
                required
              />
            </div>
          </div>

          <div className="registration-field">
            <label htmlFor="modalidade">Modalidade de Interesse *</label>
            <select
              id="modalidade"
              name="modalidade"
              value={formData.modalidade}
              onChange={handleChange}
              required
            >
              <option value="">Selecione uma modalidade...</option>
              {modalities.map(({ value, name }) => (
                <option key={value} value={value}>{name}</option>
              ))}
            </select>
          </div>

          <button className="registration-form__submit" type="submit">
            Cadastrar Cliente
          </button>
        </form>

        <div className="registration-simulation">
          <span>Teste Visual dos Alertas (Simulação de Estado)</span>
          <div>
            <button type="button" onClick={() => handleSimulate('success')}>Simular Sucesso</button>
            <button type="button" onClick={() => handleSimulate('error')}>Simular Erro</button>
            <button type="button" onClick={() => handleSimulate('clear')}>Limpar Alertas</button>
          </div>
        </div>
      </div>
    </section>
  )
}
