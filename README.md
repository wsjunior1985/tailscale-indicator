# Tailscale Indicator

<div align="center">

![Tailscale](https://img.shields.io/badge/Tailscale-VPN-blue)
![GNOME Shell](https://img.shields.io/badge/GNOME%20Shell-47%2B-4A86CF)
![License](https://img.shields.io/badge/License-MIT-green)
![Platform](https://img.shields.io/badge/Platform-Linux-orange)

**Extensão do GNOME Shell para controlar o Tailscale diretamente da barra superior**

[Instalação](#-instalação) • [Funcionalidades](#-funcionalidades) • [Screenshots](#-screenshots) • [Contribuir](#-contribuindo)

</div>

---

## 📋 Sobre

Tailscale Indicator é uma extensão do GNOME Shell que adiciona um indicador na barra superior para controlar e monitorar sua rede Tailscale. Veja todos os seus dispositivos conectados, seus status e IPs sem precisar abrir o terminal.

### ✨ Funcionalidades

- 🎯 **Ícone na barra superior** - Integração nativa com o GNOME Shell
- 📊 **Lista de hosts conectados** - Visualize todos os dispositivos da sua rede
- 🟢 **Status em tempo real** - Veja quais dispositivos estão online/offline
- 📋 **Copiar IP com um clique** - Clique em qualquer host para copiar seu IP
- ⏱️ **Último acesso** - Veja quando dispositivos offline foram vistos pela última vez
- 🔄 **Atualização automática** - Status atualizado a cada 5 segundos
- 🔐 **Seguro** - Usa PolicyKit (pkexec) para executar comandos privilegiados
- 💨 **Leve** - Mínimo consumo de recursos

## 📸 Screenshots

```
Status: Conectado ✓ (2/3 online)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
meu-laptop                   🟢
IP: 100.64.1.5 (você)

servidor-casa                🟢
IP: 100.64.1.10

celular                      ⚪
IP: 100.64.1.20 • visto 2h atrás
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Desligar Tailscale
```

## 📦 Instalação

### Requisitos

- **GNOME Shell 47, 48 ou 49** (testado no Fedora 43)
- **Tailscale** instalado e configurado
- **Wayland** ou X11

### Passo 1: Instalar Tailscale

Se ainda não tiver o Tailscale instalado:

```bash
# Fedora
sudo dnf install tailscale
sudo systemctl enable --now tailscaled

# Ubuntu/Debian
curl -fsSL https://tailscale.com/install.sh | sh

# Arch Linux
sudo pacman -S tailscale
sudo systemctl enable --now tailscaled
```

### Passo 2: Instalar a Extensão

#### Método Automático (Recomendado)

```bash
git clone https://github.com/wsjunior1985/tailscale-indicator.git
cd tailscale-indicator
chmod +x install.sh
./install.sh
```

#### Método Manual

```bash
# Baixar a última release
wget https://github.com/wsjunior1985/tailscale-indicator/releases/latest/download/tailscale-indicator.zip

# Extrair para o diretório de extensões
unzip tailscale-indicator.zip -d ~/.local/share/gnome-shell/extensions/

# Renomear pasta (se necessário)
mv ~/.local/share/gnome-shell/extensions/tailscale-indicator-v2@local \
   ~/.local/share/gnome-shell/extensions/tailscale-indicator@local
```

### Passo 3: Ativar a Extensão

**No Wayland (Fedora 43, Ubuntu 24.04+):**
1. Faça logout e login novamente
2. Abra **Extensions** (Extensões)
3. Ative **Tailscale Indicator**

**No X11:**
1. Pressione `Alt+F2`, digite `r` e pressione Enter (recarrega GNOME Shell)
2. Abra **Extensions** (Extensões)
3. Ative **Tailscale Indicator**

**Via linha de comando:**
```bash
gnome-extensions enable tailscale-indicator@local
```

## 🎮 Como Usar

1. **Clique no ícone** do Tailscale na barra superior
2. Veja o **status** e a **lista de hosts** conectados
3. **Clique em qualquer host** para copiar seu IP
4. Use o botão **"Ligar/Desligar Tailscale"** para controlar a conexão

### Indicadores Visuais

- 🟢 **Ícone verde** = Dispositivo online
- ⚪ **Ícone cinza** = Dispositivo offline
- **(você)** = Seu dispositivo atual
- **visto Xm/h/d atrás** = Último acesso de dispositivos offline

## ⚙️ Configuração Opcional

### Evitar Pedido de Senha

Se você não quiser digitar a senha toda vez que ligar/desligar o Tailscale:

```bash
sudo cp polkit/org.freedesktop.policykit.pkexec.tailscale.policy \
     /usr/share/polkit-1/actions/
```

Isso manterá sua autenticação válida por alguns minutos.

## 🔧 Desenvolvimento

### Estrutura do Projeto

```
tailscale-indicator/
├── extension.js          # Código principal da extensão
├── metadata.json         # Metadados e compatibilidade
├── install.sh           # Script de instalação
├── polkit/              # Políticas do PolicyKit
│   └── org.freedesktop.policykit.pkexec.tailscale.policy
├── LICENSE              # Licença MIT
└── README.md            # Este arquivo
```

### Testando Localmente

```bash
# Clonar o repositório
git clone https://github.com/wsjunior1985/tailscale-indicator.git
cd tailscale-indicator

# Criar link simbólico
ln -s $(pwd) ~/.local/share/gnome-shell/extensions/tailscale-indicator@local

# Ativar extensão
gnome-extensions enable tailscale-indicator@local

# Ver logs em tempo real
journalctl -f -o cat /usr/bin/gnome-shell
```

### Depuração

Para ver erros e logs da extensão:

```bash
# Via journalctl
journalctl -f -o cat /usr/bin/gnome-shell | grep -i tailscale

# Via Looking Glass (Alt+F2 → lg → Enter)
# Vá para "Extensions" → "Tailscale Indicator" → "Show Errors"
```

## 🐛 Solução de Problemas

### Extensão não aparece na lista
```bash
# Verificar instalação
ls ~/.local/share/gnome-shell/extensions/tailscale-indicator@local/

# Deve mostrar: extension.js e metadata.json
```

### Ícone não aparece na barra
```bash
# Verificar se está ativada
gnome-extensions list --enabled | grep tailscale

# Recarregar GNOME Shell (X11)
Alt+F2 → r → Enter

# Wayland: fazer logout/login
```

### Erro ao executar comandos
```bash
# Verificar PolicyKit
sudo dnf install polkit  # Fedora
sudo apt install policykit-1  # Ubuntu
```

### Lista de hosts vazia
- Verifique se o Tailscale está conectado: `tailscale status`
- Aguarde 5 segundos para atualização automática
- Ou desligue e ligue o Tailscale novamente

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. 🐛 Reportar bugs via [Issues](https://github.com/wsjunior1985/tailscale-indicator/issues)
2. 💡 Sugerir novas funcionalidades
3. 🔧 Enviar Pull Requests

### Como Contribuir

1. Faça fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abra um Pull Request

## 📝 Changelog

### v1.0.0 (2025-02-10)

**Primeira versão oficial! 🎉**

- ✨ Ícone na barra superior do GNOME
- ✨ Lista completa de hosts com status online/offline
- ✨ Copiar IP com um clique
- ✨ Último acesso de dispositivos offline
- ✨ Ligar/desligar Tailscale via menu
- ✨ Atualização automática a cada 5 segundos
- ✨ Suporte para GNOME Shell 47, 48, 49
- ✨ Compatível com Wayland e X11

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🙏 Agradecimentos

- [Tailscale](https://tailscale.com/) - Pela excelente VPN
- [GNOME](https://www.gnome.org/) - Pelo incrível ambiente desktop
- Comunidade GNOME Extensions - Por toda a documentação e exemplos

## 📞 Contato

- **Issues**: [GitHub Issues](https://github.com/wsjunior1985/tailscale-indicator/issues)
- **Discussões**: [GitHub Discussions](https://github.com/wsjunior1985/tailscale-indicator/discussions)

---

<div align="center">

**Feito com ❤️ para a comunidade GNOME e Tailscale**

⭐ Se você gostou deste projeto, considere dar uma estrela!

</div>
