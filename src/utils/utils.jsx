export function formatDate(date) {
  const dateObj = new Date(date)
  dateObj.setTime(dateObj.getTime() + dateObj.getTimezoneOffset() * 60 * 1000)
  return dateObj.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })
}

export function formatHorario(plantao) {
  return `${plantao.hora_inicio} às ${plantao.hora_fim}`
}

export function formatValor(valor) {
  return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function getMedicoLogado() {
  return JSON.parse(localStorage.getItem('medico'))
}

export function setMedicoLogado(medico) {
  localStorage.setItem('medico', JSON.stringify(medico))
}

export function sairMedico() {
  localStorage.removeItem('medico')
}

export function formatDistancia(distanciaKm) {
  return Number(distanciaKm).toLocaleString('pt-BR') + ' km de você'
}
