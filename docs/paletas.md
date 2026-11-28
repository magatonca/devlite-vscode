# Paletas dos temas

As cores abaixo são definidas em `themes/source/palettes.mjs`. Os mapeamentos compartilhados em `workbench.mjs` e `syntax.mjs` aplicam papéis de cor à interface, à sintaxe TextMate e aos tokens semânticos. Rode `npm run generate:themes` para atualizar os dois JSONs.

## Interface e sintaxe

| Papel | Dark | Light |
| --- | --- | --- |
| Fundo do editor | `#0D1117` | `#F5F7FA` |
| Barra lateral | `#111827` | `#E8EDF3` |
| Barra de atividade | `#090E15` | `#DCE4ED` |
| Superfície elevada | `#151E2A` | `#FFFFFF` |
| Seleção | `#1A3043` | `#D4E6F5` |
| Seleção inativa | `#182635` | `#DFE7EF` |
| Hover | `#182534` | `#DFE9F3` |
| Texto principal | `#D8DEE9` | `#1F2937` |
| Texto secundário | `#A0AEC0` | `#425571` |
| Comentários | `#8999AD` | `#495B73` |
| Destaque e foco | `#00B4D8` | `#00679E` |
| Links | `#61AFEF` | `#075C90` |
| Funções e métodos | `#61AFEF` | `#075C90` |
| Strings e sucesso | `#98C379` | `#166534` |
| Palavras-chave | `#C987E0` | `#7E22CE` |
| Variáveis e parâmetros | `#E5C07B` | `#92400E` |
| Erros | `#EF818A` | `#B91C1C` |
| Avisos | `#E5C07B` | `#805000` |
| Tipos e expressões regulares | `#62CFBA` | `#0D675B` |
| Números e constantes | `#F4AB80` | `#943950` |
| Informações | `#61AFEF` | `#075C90` |
| Texto sobre destaque | `#081319` | `#FFFFFF` |
| Divisória | `#344256` | `#A5B6CA` |
| Contorno | `#63768E` | `#6A7F97` |
| Ocorrência de busca ativa | `#342C1D` | `#F4E6C3` |

## Ajustes sobre as referências iniciais

- **Dark** elevou comentários de `#76869A` para `#8999AD`, palavras-chave de `#C678DD` para `#C987E0` e erros de `#E06C75` para `#EF818A` para manter legibilidade sobre seleção e realce de linha.
- **Light** escureceu comentários de `#64748B` para `#495B73`, o destaque de `#0077B6` para `#00679E` e funções de `#0369A1` para `#075C90` para sustentar contraste nos fundos mais escuros do tema claro.

## Terminal ANSI

Vermelho, verde, amarelo e azul/ciano indicam, respectivamente, falha, sucesso, aviso e informação. As variantes brilhantes usam valores distintos dos normais. A saída padrão usa a cor de texto da paleta.

| Papel | Dark | Light |
| --- | --- | --- |
| Black | `#101722` | `#172031` |
| Red | `#E06C75` | `#8D1F2B` |
| Green | `#98C379` | `#16522E` |
| Yellow | `#E5C07B` | `#684100` |
| Blue | `#61AFEF` | `#174E85` |
| Magenta | `#C678DD` | `#63228D` |
| Cyan | `#56C3CB` | `#06525A` |
| White | `#CBD5E1` | `#DFE7EF` |
| BrightBlack | `#8999AD` | `#5D6E85` |
| BrightRed | `#FFA0A8` | `#BD253C` |
| BrightGreen | `#BCE690` | `#20763E` |
| BrightYellow | `#FFE3A0` | `#916000` |
| BrightBlue | `#91D2FF` | `#236CAE` |
| BrightMagenta | `#E6A8FA` | `#893AAF` |
| BrightCyan | `#90E5EB` | `#077786` |
| BrightWhite | `#F5F8FD` | `#FFFFFF` |
