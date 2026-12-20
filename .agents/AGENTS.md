# Horários Equivalentes

## Objetivo

A aplicação ajuda estudantes da UFCSPA a consultar equivalências entre disciplinas. Use português do Brasil na interface e priorize os termos das matrizes curriculares e dos documentos da universidade.

## Estrutura e comandos

- O app fica em `site-equivalencias/` e usa React, TypeScript, Vite e npm. O código fica em `site-equivalencias/src/`.
- Abra `Horarios-equivalentes/` como raiz do workspace do Codex para carregar este arquivo e as skills locais. Execute os comandos do frontend em `site-equivalencias/`.
- Use `npm ci` quando precisar instalar as dependências do lockfile e `npm run dev` para iniciar o servidor local.
- Após alterações no frontend, execute `npm run lint` e `npm run build`. Para mudanças na consulta, verifique o fluxo no navegador com e sem resultados, além dos estados de carregamento e erro quando existirem.

## Documentação do projeto

- Consulte [architeture.md](architeture.md) ao alterar a estrutura do frontend ou em caso de dúvida sobre onde organizar componentes, telas, rotas, estilos e arquivos estáticos.
- Consulte [GLOSSARY.md](GLOSSARY.md) em caso de dúvida sobre os termos do domínio e use as definições do glossário no código, na interface e na documentação.

## Dados e regras de equivalência

- Use documentos oficiais da UFCSPA como referência para equivalências publicadas e suas condições. Registre a origem de cada regra e exiba a fonte junto do resultado quando disponível.
- Preserve os códigos de disciplina e considere curso, versão da matriz e direção da equivalência quando a fonte fizer essas distinções. Nomes parecidos, carga horária semelhante ou uma relação inversa exigem confirmação documental antes de aparecerem como equivalência.
- Indique quando a busca não encontrou um registro na base consultada. Identifique dados de demonstração como fictícios. Trate a consulta como informativa e reserve a confirmação formal para a UFCSPA.
- Mantenha os dados e a lógica de consulta separados dos componentes de apresentação para facilitar a revisão das regras e das fontes.

## Interface

- Crie uma identidade visual própria, com foco na consulta de disciplinas. Use o CSS do projeto e reaproveite componentes e estilos quando houver necessidade concreta.
- Verifique o fluxo em telas pequenas e grandes. Use HTML semântico, rótulos nos campos, navegação por teclado e foco visível. Comunique resultados e estados com texto além de cor.

## Skills do projeto

- [`frontend-design`](.agents/skills/frontend-design/SKILL.md) para definir a direção visual e implementar telas.
- [`ui-ux-pro-max`](.agents/skills/ui-ux-pro-max/SKILL.md) para pesquisar combinações de paleta, tipografia e padrões de interação para o design system e a interface de consulta.
- [`web-design-guidelines`](.agents/skills/web-design-guidelines/SKILL.md) para revisar acessibilidade, formulários e usabilidade.
- [`vercel-react-best-practices`](.agents/skills/vercel-react-best-practices/SKILL.md) para escrever e revisar componentes React, com as orientações aplicáveis a Vite.
- [`domain-modeling`](.agents/skills/domain-modeling/SKILL.md) para definir os conceitos e as relações entre disciplinas, cursos, matrizes e equivalências com base nas fontes da UFCSPA.
- [`diagnosing-bugs`](.agents/skills/diagnosing-bugs/SKILL.md) para reproduzir falhas da consulta ou regressões de desempenho e verificar a correção.
- [`webapp-testing`](.agents/skills/webapp-testing/SKILL.md) para validar o fluxo de consulta no navegador com Playwright quando o ambiente estiver disponível.
  