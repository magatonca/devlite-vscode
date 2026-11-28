# Contraste e acessibilidade

Os testes convertem sRGB em luminância relativa e calculam `(LmaisClara + 0,05) / (LmaisEscura + 0,05)`, conforme a WCAG 2.2. As comparações usam precisão integral. Os valores das tabelas estão arredondados. [WCAG 2.2](https://www.w3.org/TR/2023/REC-WCAG22-20231005/)

## Resultados

| Tema | Texto do editor | Texto na seleção | Menor contraste de sintaxe | Menor contraste de foco/ativo | Menor contraste ANSI cromático |
| --- | ---: | ---: | ---: | ---: | ---: |
| Dark | 14,01:1 | 10,04:1 | 4,67:1 | 5,50:1 | 5,92:1 |
| Light | 13,68:1 | 11,49:1 | 4,79:1 | 4,77:1 | 4,90:1 |

Os 410 pares testados incluem texto e diagnósticos do editor, todos os primeiros planos de TextMate e dos tokens semânticos contra fundo do editor, linha ativa e seleção, além de listas, menu, sugestões, paleta de comandos, barras e terminal. O limite é 4,5:1 para texto, 7:1 para texto principal nas superfícies verificadas de Dark e Light e 3:1 para indicadores de foco e de atividade. Todos os pares passaram.

A numeração do DevLite Light mede **8,56:1** nas linhas inativas e **8,70:1** na linha ativa. O foco sobre a superfície de entrada permanece em **6,12:1**, e o texto de seleção na lista em **11,49:1**.

## Ícones e estados

Os 1.076 SVGs foram medidos nas superfícies de Explorer, hover e seleção ativa e inativa dos dois temas. O menor contraste de traço foi **4,33:1**, acima do limite de 3:1 para ícones relevantes. A geometria preserva a distinção de arquivos, raízes e pastas abertas ou fechadas. A inspeção visual em 16 × 16 segue pendente.

## Exceções e escopo das medições

- Os dois temas mantêm os primeiros planos de sintaxe na seleção e usam contornos de foco. Abas ativas e Activity Bar usam bordas como indicador de posição. O VS Code fornece formas de ícone, texto, sublinhados de diagnóstico e sinalização de Git e teste. Tokens obsoletos recebem tachado.
- Os quatro neutros ANSI continuam disponíveis para planos de fundo e atributos de programas de terminal. Em particular, preto no tema escuro e branco no tema claro podem ter contraste baixo como primeiro plano. Os 12 matizes de estado e o texto padrão passaram nos respectivos fundos. O terminal pode ajustar o contraste de outras combinações de acordo com a configuração do usuário. [Aparência do terminal](https://code.visualstudio.com/docs/terminal/appearance)
- Os testes medem pares declarados. Sobreposições simultâneas de diff, minimapa, busca e diagnósticos, monitor, suporte de leitores de tela e navegação efetiva por teclado precisam de verificação visual e funcional no editor. A seleção é avaliada pela legibilidade do texto dentro dela. A diferença entre os dois fundos, isoladamente, não é um critério validado pelo teste. A suíte não estabelece conformidade integral do VS Code com a WCAG.

Use [as amostras do projeto](../examples/preview/README.md) para percorrer Dark e Light, verificar foco com Tab e comparar seleção, realce de sintaxe e terminal.
