# Arquitetura do projeto

O Horários Equivalentes é uma aplicação React com TypeScript e Vite. A estrutura abaixo orienta a implementação das telas e da navegação. `styles/` e `data/` já existem. `Consulta` e `BuscaDisciplina` são exemplos de como organizar uma tela e um componente.

```text
site-equivalencias/
├── public/
└── src/
    ├── assets/
    ├── components/
    │   └── BuscaDisciplina/
    │       ├── BuscaDisciplina.tsx
    │       └── BuscaDisciplina.module.css
    ├── data/
    ├── styles/
    │   └── global.css
    ├── views/
    │   └── Consulta.tsx
    ├── App.tsx
    ├── main.tsx
    └── router.tsx
```

## Organização do código

- **`src/components/`** reúne os componentes de interface. Cada componente tem uma pasta com seu arquivo `.tsx` e seu CSS Module (`.module.css`). Use o mesmo nome para a pasta, o componente e o arquivo de estilos.
- **`src/views/`** reúne as telas associadas às rotas. Cada view compõe os componentes necessários para exibir a tela.
- **`src/router.tsx`** centraliza as rotas do `react-router-dom` e associa cada caminho à sua view. `App.tsx` renderiza o roteador e `main.tsx` inicializa a aplicação.
- **`src/styles/`** reúne o CSS global, como variáveis, estilos base e tipografia. Importe `global.css` uma vez no ponto de entrada (`main.tsx`). Os estilos específicos de cada componente ficam no seu CSS Module.
- **`src/data/`** guarda os dados e tipos de cursos, disciplinas, turmas e equivalências. Mantenha as regras de consulta separadas dos componentes de apresentação.

## Arquivos estáticos

- **`src/assets/`** guarda imagens, ícones e outros recursos importados pelo código ou pelo CSS e processados pelo Vite.
- **`public/`** guarda arquivos que precisam ser servidos diretamente por um caminho fixo e com o nome original, como `robots.txt` e o favicon. `public/favicon.ico`, por exemplo, é referenciado como `/favicon.ico`.
