# Checklist de lançamento

- [x] Gerar o VSIX definitivo e conferir SHA-256, inventário e conteúdo.
- [x] Auditar produção e desenvolvimento e validar os recursos declarados.
- [x] Preservar o mínimo do VS Code e testar a ferramenta em Node.js 22 e 24.
- [x] Validar instalação, ativação, configuração e desinstalação em VS Code portátil 1.90.0 e 1.148.0 no Linux.
- [x] Validar a aba central, abertura lateral, aplicação, restauração, fluxo de teclado dos cartões e layout reduzido na Webview real.
- [x] Registrar a homologação visual parcial da RC.2 pelo responsável, incluindo os perfis em português.
- [ ] Completar a validação funcional e textual em PT-BR no VS Code real.
- [x] Executar a matriz GitHub Actions de build, testes e empacotamento em Linux, Windows e macOS.
- [ ] Validar a instalação e a Webview em VS Code desktop nativo no Windows e no macOS.
- [ ] Confirmar publisher, links, canal privado de segurança e permissões de publicação.
- [x] Registrar a aprovação do responsável para encerrar a homologação e gerar a versão definitiva 1.0.0.
- [x] Publicar no GitHub com a conta autorizada e verificar os três downloads públicos.
- [x] Confirmar a publicação pública no Marketplace e a instalação pelo identificador oficial.
- [ ] Validar a integração em VM e autorizar a inclusão no DevLite OS.

O responsável aprovou o lançamento com as limitações registradas. As verificações em aberto continuam sem aprovação técnica. [Relatório da versão 1.0.0](../reports/lancamento-1.0.0.md) · [Roteiro de validação](../reports/encerramento-release.md#roteiro-manual)

Por decisão do responsável, a homologação com leitor de tela deixou de ser requisito de lançamento. O teste completo com leitor de tela continua sem confirmação, e os recursos de acessibilidade da versão publicada foram preservados.
