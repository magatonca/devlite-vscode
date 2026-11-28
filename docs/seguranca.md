# Segurança

O DevLite Customization Studio é ativado sob demanda pelo comando ou pela view do VS Code. A Webview carrega HTML, CSS, JavaScript, imagens e fonte locais, com CSP `default-src 'none'`. Scripts e estilos externos à página usam a origem autorizada do VS Code, sem código inline. As raízes são limitadas a `media/`, `icons/generated/` e `product-icons/` dentro da extensão. As URLs passam por `webview.asWebviewUri`. O Studio opera offline e sem telemetria própria.

O Extension Host valida operações, escopo, chaves e IDs antes de aceitar mensagens. As ações aceitas são inicialização, aplicar, restaurar e remover substituições visuais. A gravação usa a API de configurações e três chaves de aparência. A remoção exige confirmação modal do VS Code. A prévia, a pesquisa e os perfis apenas alteram o estado do painel até que o usuário escolha aplicar.

O Studio guarda, localmente, o valor anterior e o último valor escrito de cada chave modificada. O histórico global e o histórico do workspace ficam nos respectivos armazenamentos da extensão e a extensão não os configura para sincronização. A restauração compara esses valores com o escopo original e preserva valores alterados externamente. Em falhas de gravação, tenta reverter apenas mudanças que ainda coincidem com o valor escrito. As três gravações usam chamadas separadas da API do VS Code, que não oferece operação atômica em lote. Alterações concorrentes entre a leitura e a gravação e encerramentos abruptos podem exigir revisão manual. [Operação e revisão manual](studio.md)

## Ferramentas e auditoria

O desenvolvimento usa Node.js 24 LTS, com Node.js 22 LTS validado. O requisito do VS Code permanece 1.90.0. O VSCE 4.1.1 elimina a dependência de glob vulnerável. O lockfile aplica minimatch 11.0.1 somente na cadeia do VSCE. Os dois comandos npm audit consultaram o registro e retornaram zero alertas. [Relatório de segurança](../reports/fase-4-seguranca.md)
