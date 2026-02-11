# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2025-02-10

### Adicionado 🎉

**Primeira versão oficial!**

- ✨ Ícone na barra superior do GNOME Shell
- ✨ Menu dropdown com informações do Tailscale
- ✨ Lista completa de hosts conectados
- ✨ Indicador visual de status online/offline para cada host
- ✨ Clique em qualquer host para copiar seu IP
- ✨ Informação de último acesso para dispositivos offline
- ✨ Destacamento visual do dispositivo atual
- ✨ Contador de hosts online/total no status
- ✨ Botão para ligar/desligar o Tailscale
- ✨ Atualização automática de status a cada 5 segundos
- ✨ Notificações do sistema ao ligar/desligar
- ✨ Suporte para GNOME Shell 47, 48, 49
- ✨ Compatibilidade com Wayland e X11
- ✨ Uso de PolicyKit (pkexec) para comandos privilegiados
- ✨ Script de instalação automática
- ✨ Política do PolicyKit opcional para evitar senha repetida

### Detalhes Técnicos

- Usa `tailscale status --json` para obter dados
- Atualização via GLib.timeout_add_seconds
- Interface construída com St (Shell Toolkit)
- Clipboard integrado com St.Clipboard
- Parsing JSON nativo do JavaScript

### Funcionalidades

**Visualização de Hosts:**
- Nome do host
- Endereço IP Tailscale
- Status online/offline (ícone verde/cinza)
- Último acesso (formato "Xm/h/d atrás")
- Identificação do dispositivo atual
- Indicação de exit nodes (se aplicável)

**Controle:**
- Ligar Tailscale (`tailscale up`)
- Desligar Tailscale (`tailscale down`)
- Copiar IP com um clique

**UI/UX:**
- Design consistente com GNOME
- Ordenação inteligente (você → online → offline)
- Cores do tema do sistema
- Ícones do tema do sistema
- Notificações nativas

---

## [Unreleased]

### Planejado 🔮

Funcionalidades consideradas para versões futuras:

- [ ] Suporte para configurar exit nodes
- [ ] Informação de tráfego de rede
- [ ] Histórico de conexões
- [ ] Atalhos de teclado
- [ ] Suporte para múltiplas redes Tailscale
- [ ] Configurações da extensão
- [ ] Tema claro/escuro customizado
- [ ] Exportar lista de hosts
- [ ] Quick actions (ping, SSH, etc.)
- [ ] Integração com GNOME Notifications

---

## Como Ler Este Changelog

### Tipos de Mudanças

- **Adicionado** - Para novas funcionalidades
- **Modificado** - Para mudanças em funcionalidades existentes
- **Descontinuado** - Para funcionalidades que serão removidas
- **Removido** - Para funcionalidades removidas
- **Corrigido** - Para correções de bugs
- **Segurança** - Para vulnerabilidades corrigidas

### Versionamento

Este projeto usa [Versionamento Semântico](https://semver.org/):

- **MAJOR** (X.0.0) - Mudanças incompatíveis com versões anteriores
- **MINOR** (0.X.0) - Novas funcionalidades compatíveis
- **PATCH** (0.0.X) - Correções de bugs compatíveis

---

[1.0.0]: https://github.com/wsjunior1985/tailscale-indicator/releases/tag/v1.0.0
[Unreleased]: https://github.com/wsjunior1985/tailscale-indicator/compare/v1.0.0...HEAD
