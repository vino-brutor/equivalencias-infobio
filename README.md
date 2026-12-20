# React + TypeScript + Vite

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

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
