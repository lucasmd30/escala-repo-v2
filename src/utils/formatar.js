const diasDaSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

export function formatarData(dataIso) {
  const [ano, mes, dia] = dataIso.split('-').map(Number)
  const data = new Date(ano, mes - 1, dia)
  const diaMes = `${String(dia).padStart(2, '0')}/${String(mes).padStart(2, '0')}`
  return `${diasDaSemana[data.getDay()]}, ${diaMes}`
}

export function formatarValor(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  })
}

export function formatarDistancia(km) {
  return `${km.toLocaleString('pt-BR')} km`
}
