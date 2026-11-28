# Compatibilidade da candidata

Linux x86_64 foi o ambiente local. Node.js 24.22.3 e 22.23.5 foram extraídos em diretórios isolados e usados para a cadeia de desenvolvimento. A verificação de instalação reproduzível usou `npm ci --ignore-scripts --offline` com o lockfile e os pacotes já baixados. O Python e FontTools 4.63.0 são opcionais, exclusivos da regeneração da fonte.

O requisito do Extension Host permanece VS Code desktop 1.90.0 ou posterior. A dependência de tipos permaneceu em 1.90.0. O VS Code Snap instalado continuou bloqueado. A validação usou as distribuições oficiais portáteis em Xvfb, com dados, cache, extensões e workspace em diretórios isolados. O runner usou funções do test-electron para descoberta da distribuição e do CLI. Para preservar o sandbox do Electron, o lançamento foi direto. O helper padrão adiciona argumentos que desabilitam sandbox.

| Ambiente | Evidência |
| --- | --- |
| VS Code 1.90.0 portátil | Instalação do VSIX, ativação como extensão instalada, comandos, atualização oficial de temas e restauração preservando edição externa, desinstalação. |
| VS Code 1.148.0 portátil | Mesma verificação de instalação e Host. A inspeção da Webview real validou seis perfis, busca por Docker Compose, paginação de 12 itens, duas imagens de pasta a 32 px, fundo claro e os dois escopos. |
| PT-BR | Traduções aprovadas com API simulada. A instalação do pacote de idioma oficial no VS Code 1.148.0 de teste foi confirmada, mas o editor resolveu o locale como inglês e a asserção da execução PT-BR falhou. |
| Instalação DevLite OS | CLI portátil em diretórios descartáveis, incluindo duas instalações consecutivas e reversão do arquivo JSONC. Inclusão em ISO e atualizador pendente. |
| Visual | As capturas vieram do VS Code real em Xvfb. O modo de desenvolvimento do VS Code forçava o primeiro File Icon Theme ao testar o caminho da própria extensão. A execução verificada usa um driver separado e a candidata instalada em perfil limpo, com capturas distintas para os quatro pacotes. |

A matriz de build e testes de pacotes para Windows e macOS está configurada no GitHub Actions. A execução local contemplou Linux. Os workflows remotos ainda precisam ser executados no repositório autorizado. [Release estável usada](https://code.visualstudio.com/updates/v1_148)
