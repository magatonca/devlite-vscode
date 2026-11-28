# Biblioteca de ícones

Os desenhos originais usam uma grade de 16 × 16, traços arredondados e símbolos geométricos para distinguir funções. O código separa motivos vetoriais, mapeamentos e estilos. As variantes claras usam traços mais escuros e são selecionadas pelo campo `light` dos File Icon Themes do VS Code. [API de File Icon Themes](https://code.visualstudio.com/api/extension-guides/file-icon-theme)

| Pacote | Tratamento | SVGs gerados |
| --- | --- | ---: |
| DevLite Colorful | Cor por tecnologia, com silhuetas independentes para 35 famílias prioritárias | 296 |
| DevLite Minimal | Cantos abertos nos arquivos e traços suaves | 282 |
| DevLite Neon | Traço mais forte em cores saturadas, sem filtros | 282 |
| DevLite Mono | Uma cor por fundo | 216 |

Há 45 motivos geométricos e **108 composições-base distintas** entre arquivos, pastas e estados. Esse total ignora diferenças de cor, peso e estilo. O Colorful acrescenta 35 silhuetas desenhadas à mão com grade 16 × 16 para tecnologias prioritárias. As quatro saídas totalizam **1.076 SVGs distintos por conteúdo**. Quando duas entradas de um mesmo estilo e fundo produzem o mesmo SVG, compartilham o arquivo.

## Associações

Todos os pacotes usam os mesmos 443 mapeamentos distintos por tipo e chave, sem multiplicar a contagem pelos quatro pacotes ou por fundo.

| Mapeamento | Quantidade | Exemplos |
| --- | ---: | --- |
| Extensão simples ou composta | 177 | `tsx`, `blade.php`, `d.ts`, `appimage`, `fdb` |
| Nome exato | 225 | `Dockerfile`, `package.json`, `ansible.cfg`, `config/bundles.php` |
| ID de linguagem | 41 | `shellscript`, `typescriptreact`, `jsonc` |

As três categorias somam 413 chaves textuais diferentes. As associações cobrem linguagens web, frameworks, utilitários de build e testes, bancos, infraestrutura, controle de versão e formatos de distribuição. Nome e extensão têm precedência sobre linguagem. Nomes convencionais podem indicar uma ferramenta mesmo quando a extensão do arquivo é genérica.

As 32 pastas nomeadas são `src`, `app`, `components`, `pages`, `views`, `controllers`, `models`, `services`, `routes`, `middleware`, `public`, `assets`, `images`, `fonts`, `styles`, `frontend`, `backend`, `database`, `migrations`, `config`, `scripts`, `tests`, `docs`, `dist`, `build`, `node_modules`, `vendor`, `docker`, `linux`, `packages`, `.github` e `.vscode`. Elas têm ícones abertos e fechados, assim como as pastas genéricas e as raízes. Arquivos sem associação têm ícone genérico.

## Manutenção e revisão

- Edite `icons/source/catalog.mjs` para associações, `glyphs.mjs` para motivos ou `styles.mjs` para estilos. Rode `npm run generate:icons` e `npm test`.
- Abra `examples/devlite-preview.code-workspace` no VS Code e `examples/preview/gallery.html` no navegador. Compare os quatro pacotes nos dois fundos em 16, 24 ou 32 px. Pesquise tecnologias e associações ou filtre por categoria. A galeria usa os próprios SVGs gerados e funciona sem servidor.
- Consulte [licenciamento](licenciamento.md) e [contraste](acessibilidade.md).
