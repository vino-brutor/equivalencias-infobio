export interface Fonte {
  titulo: string
  arquivo?: string
  url?: string
  atualizadaEm?: string
}

export interface Curso {
  id: string
  nome: string
  codigo?: string
}

export interface DisciplinaCurricular {
  cursoId: string
  curriculo: string
  codigo: string
  nome: string
  cargaHoraria: number
}

export interface RegraDeEquivalencia {
  disciplinaDoAluno: DisciplinaCurricular
  disciplinaEquivalente: DisciplinaCurricular
  pagina: number
}

export interface TabelaDeEquivalencias {
  fonte: Fonte
  regras: readonly RegraDeEquivalencia[]
}

type FonteDeCodigo = 'matriz' | 'equivalencias' | 'equivalenciasEntreCurriculos' | 'grade2027'

export interface RequisitoDeDisciplina {
  disciplinaId: string
  observacao?: string
}

export interface DisciplinaDaMatriz {
  id: string
  nome: string
  // Cada código mantém sua procedência, inclusive quando as fontes divergem.
  codigos: readonly { codigo: string; fonte: FonteDeCodigo }[]
  tipo: 'obrigatoria' | 'optativa'
  semestre: number | null
  preRequisitos: readonly RequisitoDeDisciplina[]
  coRequisitos: readonly RequisitoDeDisciplina[]
  horasRequisitoPosicao: number | null
  paginas: readonly number[]
}

export interface MatrizComRequisitos {
  cursoId: string
  curriculo: string
  integralizacaoEmAnos: { minimo: number; maximo: number }
  fontes: Record<FonteDeCodigo | 'requisitos', Fonte>
  disciplinas: readonly DisciplinaDaMatriz[]
}

type DiaDaSemana = 'segunda' | 'terca' | 'quarta' | 'quinta' | 'sexta' | 'sabado' | 'domingo'

export interface Horario {
  dia: DiaDaSemana
  inicio: string
  fim: string
  turma?: string
  observacao?: string
}

export interface Oferta {
  cursoId: string | null
  codigo: string | null
  disciplina: string
  secao: 'regular' | 'multicurso' | 'optativa' | 'extra' | 'estagio' | 'tcc'
  // O campo fica vazio quando a fonte informa só o ano letivo.
  periodoLetivo: string | null
  periodoNaFonte?: string
  curriculos: readonly string[]
  semestreCurricular: string | null
  departamento?: string
  cursosIndicados?: string
  situacao?: 'sem-oferta'
  paginas: readonly number[]
  horarios: readonly Horario[]
  turmasSemHorario?: readonly string[]
  observacao?: string
}

export interface GradeDeHorarios {
  ano: number
  fonte: Fonte
  notasPorPagina: readonly { pagina: number; texto: string }[]
  ofertas: readonly Oferta[]
}
