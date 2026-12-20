## Sobre o projeto

Este projeto busca facilitar a vida dos estudantes da UFCSPA na consulta de equivalências entre disciplinas e de horários de aulas. A proposta é reunir essas informações em um só lugar e ajudar no planejamento da trajetória acadêmica e da grade de horários.

### Tecnologias utilizadas

- **React** para a construção da interface.
- **TypeScript** para adicionar tipagem ao código e aos dados acadêmicos.
- **Vite** para o desenvolvimento e a geração da aplicação.
- **React Router** para a navegação entre páginas.
- **CSS** para a estilização da interface.
- **ESLint** para análise e padronização do código.

## Dados acadêmicos da UFCSPA

Os módulos estáticos em [`src/dados`](src/dados/index.ts) seguem o TypeScript do projeto e podem ser importados diretamente. As grades ficam em arquivos por curso, com um arquivo próprio para multicursos e optativas.

```ts
import {
  equivalenciasInformaticaBiomedica,
  grades2027,
  matrizInformaticaBiomedica2023,
} from './dados'

const calculoI = matrizInformaticaBiomedica2023.disciplinas.find(
  ({ id }) => id === 'calculo-i',
)

const equivalenciasDeCalculoI = equivalenciasInformaticaBiomedica.filter(
  ({ disciplinaDoAluno }) =>
    disciplinaDoAluno.curriculo === '2023' && disciplinaDoAluno.codigo === 'INF02001',
)

const horariosDeFisicaMedica = grades2027.flatMap(({ ofertas }) =>
  ofertas.filter(({ cursoId }) => cursoId === 'fisica-medica'),
)
```

- `equivalencias` contém a tabela de 10/07/2024 do PDF fornecido. Cada linha preserva o sentido publicado, o código, o curso, a versão curricular e a página de origem.
- Os pré-requisitos e co-requisitos apontam para IDs da matriz. Quando os códigos divergem entre documentos, cada código mantém sua fonte.
- Para relacionar uma equivalência a uma oferta de curso, use o código da disciplina, o ID do curso e a versão curricular. Em multicursos e optativas, `cursosIndicados` guarda a abrangência publicada na grade.
- `periodoLetivo: null` indica que a fonte não especifica o período. Uma lista `horarios` vazia indica que a linha da grade não traz uma faixa horária. Quando o documento informa que não haverá oferta, o registro traz `situacao: 'sem-oferta'`.
- A [página de horários de 2027 da UFCSPA](https://ufcspa.edu.br/vida-academica/graduacao/horario-das-aulas) disponibiliza a grade do bacharelado em Gastronomia. Tecnologia em Gastronomia tem código de curso próprio e aparece como [curso em extinção](https://ufcspa.edu.br/vida-academica/72-vida-academica/graduacao/cursos/gastronomia-tecnologico), sem grade própria de 2027 localizada.
