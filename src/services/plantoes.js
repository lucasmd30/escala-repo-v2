import { plantoes } from '../mocks/plantoes'

export async function listarPlantoes() {
  return plantoes
}

export async function buscarPlantao(id) {
  return plantoes.find((plantao) => plantao.id === Number(id)) ?? null
}
