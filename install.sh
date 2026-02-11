#!/bin/bash

# Script de instalação da Extensão Tailscale Indicator
# https://github.com/wsjunior1985/tailscale-indicator

set -e

echo "╔════════════════════════════════════════════════════════════╗"
echo "║      Tailscale Indicator - Instalador v1.0                ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Verificar se está rodando como root
if [ "$EUID" -eq 0 ]; then
    echo "❌ ERRO: Não execute este script como root/sudo"
    echo "   O script pedirá senha quando necessário"
    exit 1
fi

# Verificar se o Tailscale está instalado
if ! command -v tailscale &> /dev/null; then
    echo "⚠️  AVISO: Tailscale não está instalado!"
    echo ""
    echo "   Instale com:"
    echo "   • Fedora:       sudo dnf install tailscale"
    echo "   • Ubuntu/Debian: curl -fsSL https://tailscale.com/install.sh | sh"
    echo "   • Arch:         sudo pacman -S tailscale"
    echo ""
    read -p "Deseja continuar mesmo assim? (s/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Ss]$ ]]; then
        exit 1
    fi
fi

# Criar diretório de extensões
EXTENSIONS_DIR="$HOME/.local/share/gnome-shell/extensions"
EXTENSION_UUID="tailscale-indicator@local"
EXTENSION_DIR="$EXTENSIONS_DIR/$EXTENSION_UUID"

echo "📁 Criando diretório de extensões..."
mkdir -p "$EXTENSIONS_DIR"

# Remover versão anterior se existir
if [ -d "$EXTENSION_DIR" ]; then
    echo "🗑️  Removendo versão anterior..."
    gnome-extensions disable "$EXTENSION_UUID" 2>/dev/null || true
    rm -rf "$EXTENSION_DIR"
fi

# Copiar arquivos da extensão
echo "📦 Instalando extensão..."
mkdir -p "$EXTENSION_DIR"
cp extension.js "$EXTENSION_DIR/"
cp metadata.json "$EXTENSION_DIR/"

# Verificar se a instalação foi bem-sucedida
if [ ! -f "$EXTENSION_DIR/metadata.json" ]; then
    echo "❌ ERRO: Falha ao instalar a extensão!"
    exit 1
fi

echo "✅ Extensão instalada com sucesso!"
echo ""
echo "📍 Localização: $EXTENSION_DIR"
echo ""

# Detectar se está usando Wayland
if [ "$XDG_SESSION_TYPE" = "wayland" ]; then
    echo "╔════════════════════════════════════════════════════════════╗"
    echo "║  WAYLAND DETECTADO - SIGA ESTES PASSOS:                   ║"
    echo "╚════════════════════════════════════════════════════════════╝"
    echo ""
    echo "1️⃣  Faça LOGOUT da sua sessão"
    echo "2️⃣  Faça LOGIN novamente"
    echo "3️⃣  Abra o terminal e execute:"
    echo "    gnome-extensions enable $EXTENSION_UUID"
    echo ""
    echo "OU use o aplicativo Extensions:"
    echo "    • Abra 'Extensions' no menu de aplicativos"
    echo "    • Ative 'Tailscale Indicator'"
    echo ""
else
    echo "╔════════════════════════════════════════════════════════════╗"
    echo "║  X11 DETECTADO - SIGA ESTES PASSOS:                       ║"
    echo "╚════════════════════════════════════════════════════════════╝"
    echo ""
    echo "1️⃣  Pressione Alt+F2"
    echo "2️⃣  Digite 'r' e pressione Enter (recarrega GNOME Shell)"
    echo "3️⃣  Execute: gnome-extensions enable $EXTENSION_UUID"
    echo ""
fi

# Perguntar sobre PolicyKit
echo ""
read -p "🔐 Deseja instalar a política do PolicyKit para evitar senha repetida? (s/N) " -n 1 -r
echo
if [[ $REPLY =~ ^[Ss]$ ]]; then
    if [ -f "polkit/org.freedesktop.policykit.pkexec.tailscale.policy" ]; then
        sudo cp polkit/org.freedesktop.policykit.pkexec.tailscale.policy \
                /usr/share/polkit-1/actions/
        echo "✅ Política do PolicyKit instalada!"
    else
        echo "⚠️  Arquivo de política não encontrado"
    fi
fi

echo ""
echo "╔════════════════════════════════════════════════════════════╗"
echo "║  INSTALAÇÃO CONCLUÍDA! 🎉                                  ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "Após ativar a extensão, o ícone do Tailscale aparecerá"
echo "na barra superior, ao lado do relógio. Clique nele para:"
echo ""
echo "  • Ver status da conexão"
echo "  • Listar todos os hosts conectados"
echo "  • Copiar IPs com um clique"
echo "  • Ligar/desligar o Tailscale"
echo ""
echo "📚 Documentação: https://github.com/wsjunior1985/tailscale-indicator"
echo "🐛 Reportar bugs: https://github.com/wsjunior1985/tailscale-indicator/issues"
echo ""
