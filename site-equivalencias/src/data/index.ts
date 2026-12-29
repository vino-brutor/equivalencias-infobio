import cursosDados from './cursos.ts'
import equivalenciasDados from './equivalencias.ts'
import matrizDados from './informatica-biomedica-2023.ts'
import biomedicinaDiurno from './grades-2027/biomedicina-diurno.ts'
import biomedicinaNoturno from './grades-2027/biomedicina-noturno.ts'
import enfermagem from './grades-2027/enfermagem.ts'
import farmacia from './grades-2027/farmacia.ts'
import fisicaMedica from './grades-2027/fisica-medica.ts'
import fisioterapia from './grades-2027/fisioterapia.ts'
import fonoaudiologia from './grades-2027/fonoaudiologia.ts'
import gastronomia from './grades-2027/gastronomia.ts'
import gestaoEmSaude from './grades-2027/gestao-em-saude.ts'
import informaticaBiomedica from './grades-2027/informatica-biomedica.ts'
import medicina from './grades-2027/medicina.ts'
import multicursosEOptativas from './grades-2027/multicursos-e-optativas.ts'
import nutricao from './grades-2027/nutricao.ts'
import psicologia from './grades-2027/psicologia.ts'
import quimicaMedicinal from './grades-2027/quimica-medicinal.ts'
import tecnologiaEmAlimentos from './grades-2027/tecnologia-em-alimentos.ts'
import toxicologia from './grades-2027/toxicologia-e-toxicologia-analitica.ts'
import type {
  Curso,
  DisciplinaDaMatriz,
  GradeDeHorarios,
  MatrizComRequisitos,
  RegraDeEquivalencia,
  TabelaDeEquivalencias,
} from './types.ts'

export type * from './types.ts'

export const cursos: readonly Curso[] = cursosDados
export const equivalencias: TabelaDeEquivalencias = equivalenciasDados

export const equivalenciasInformaticaBiomedica: readonly RegraDeEquivalencia[] =
  equivalencias.regras.filter(
    ({ disciplinaDoAluno }) => disciplinaDoAluno.cursoId === 'informatica-biomedica',
  )

export const matrizInformaticaBiomedica2023: MatrizComRequisitos = matrizDados

const contagemEquivalenciasInfobio2023PorCodigo = new Map<string, number>()

for (const regra of equivalenciasInformaticaBiomedica) {
  if (regra.disciplinaDoAluno.curriculo !== matrizInformaticaBiomedica2023.curriculo) {
    continue
  }

  const { codigo } = regra.disciplinaDoAluno
  contagemEquivalenciasInfobio2023PorCodigo.set(
    codigo,
    (contagemEquivalenciasInfobio2023PorCodigo.get(codigo) ?? 0) + 1,
  )
}

export function contarEquivalencias(disciplina: DisciplinaDaMatriz): number {
  const codigosDeEquivalencia = new Set(
    disciplina.codigos
      .filter(({ fonte }) => fonte === 'equivalencias')
      .map(({ codigo }) => codigo),
  )

  let total = 0
  for (const codigo of codigosDeEquivalencia) {
    total += contagemEquivalenciasInfobio2023PorCodigo.get(codigo) ?? 0
  }

  return total
}

export const grades2027: readonly GradeDeHorarios[] = [
  biomedicinaDiurno,
  biomedicinaNoturno,
  enfermagem,
  farmacia,
  fisicaMedica,
  fisioterapia,
  fonoaudiologia,
  gastronomia,
  gestaoEmSaude,
  informaticaBiomedica,
  medicina,
  multicursosEOptativas,
  nutricao,
  psicologia,
  quimicaMedicinal,
  tecnologiaEmAlimentos,
  toxicologia,
]
