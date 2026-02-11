# 📦 Guia de Publicação - GitHub Release

## Passo a Passo para Criar a v1.0.0

### 1️⃣ Preparar o Repositório

```bash
# Criar repositório no GitHub primeiro
# Depois, na sua máquina:

cd ~/workspace
git clone https://github.com/wsjunior1985/tailscale-indicator.git
cd tailscale-indicator

# Copiar todos os arquivos do projeto
cp -r ~/Downloads/files/repo/* .

# Verificar arquivos
ls -la
# Deve mostrar:
# - extension.js
# - metadata.json
# - install.sh
# - LICENSE
# - README.md
# - CONTRIBUTING.md
# - CHANGELOG.md
# - .gitignore
# - polkit/
```

### 2️⃣ Primeiro Commit

```bash
# Adicionar todos os arquivos
git add .

# Commit inicial
git commit -m "feat: Initial release v1.0.0

- GNOME Shell extension for Tailscale control
- List connected hosts with status
- Click to copy IP addresses
- Auto-refresh every 5 seconds
- PolicyKit integration
- Wayland and X11 support"

# Push para o GitHub
git push origin main
```

### 3️⃣ Criar Tag de Versão

```bash
# Criar tag anotada
git tag -a v1.0.0 -m "Release v1.0.0 - Initial stable release

Features:
- System tray indicator for Tailscale
- Connected hosts list with online/offline status
- One-click IP copy
- Turn Tailscale on/off from menu
- Auto-refresh status
- GNOME 47/48/49 support
- Wayland and X11 compatible"

# Push da tag
git push origin v1.0.0
```

### 4️⃣ Criar ZIP da Release

```bash
# Criar arquivo ZIP para distribuição
mkdir -p dist
zip -r dist/tailscale-indicator-v1.0.0.zip \
    extension.js \
    metadata.json \
    -x "*.git*" "*.DS_Store"

# Verificar o ZIP
unzip -l dist/tailscale-indicator-v1.0.0.zip
```

### 5️⃣ Criar Release no GitHub

1. Vá para: `https://github.com/wsjunior1985/tailscale-indicator/releases`

2. Clique em **"Draft a new release"**

3. Preencha os campos:

   **Choose a tag:** `v1.0.0` (selecione a tag criada)
   
   **Release title:** `v1.0.0 - Initial Release 🎉`
   
   **Description:**
   ```markdown
   # Tailscale Indicator v1.0.0
   
   **Primeira versão oficial da extensão!** 🎉
   
   ## ✨ Funcionalidades
   
   - 🎯 Ícone na barra superior do GNOME Shell
   - 📊 Lista completa de hosts conectados
   - 🟢 Status online/offline em tempo real
   - 📋 Copie IPs com um clique
   - ⏱️ Último acesso de dispositivos offline
   - 🔄 Atualização automática a cada 5 segundos
   - 🔐 Integração segura com PolicyKit
   - 💨 Leve e rápido
   
   ## 📦 Instalação
   
   ### Método Automático (Recomendado)
   
   ```bash
   git clone https://github.com/wsjunior1985/tailscale-indicator.git
   cd tailscale-indicator
   chmod +x install.sh
   ./install.sh
   ```
   
   ### Método Manual
   
   1. Baixe `tailscale-indicator-v1.0.0.zip` abaixo
   2. Extraia para `~/.local/share/gnome-shell/extensions/`
   3. Renomeie a pasta para `tailscale-indicator@local`
   4. Ative: `gnome-extensions enable tailscale-indicator@local`
   5. No Wayland: faça logout/login
   
   ## 💻 Compatibilidade
   
   - ✅ GNOME Shell 47, 48, 49
   - ✅ Fedora 43+
   - ✅ Ubuntu 24.04+
   - ✅ Arch Linux (GNOME 47+)
   - ✅ Wayland e X11
   
   ## 📋 Requisitos
   
   - Tailscale instalado
   - GNOME Shell 47+
   
   ## 🐛 Bugs Conhecidos
   
   Nenhum bug conhecido nesta versão.
   
   ## 📚 Documentação
   
   Veja o [README](https://github.com/wsjunior1985/tailscale-indicator#readme) para documentação completa.
   
   ## 🙏 Agradecimentos
   
   Obrigado a todos que testaram e deram feedback!
   
   ---
   
   **Changelog completo:** [CHANGELOG.md](https://github.com/wsjunior1985/tailscale-indicator/blob/main/CHANGELOG.md)
   ```

4. **Attach binaries:**
   
   Arraste o arquivo `dist/tailscale-indicator-v1.0.0.zip` para a área de uploads

5. Marque **"Set as the latest release"**

6. Clique em **"Publish release"**

### 6️⃣ Verificar Release

Após publicar, verifique:

- ✅ Tag `v1.0.0` aparece em Releases
- ✅ ZIP está disponível para download
- ✅ Release notes estão formatadas corretamente
- ✅ Badge de "Latest Release" aparece

### 7️⃣ Atualizar README (Opcional)

Adicione badge da versão no README:

```markdown
![GitHub release](https://img.shields.io/github/v/release/wsjunior1985/tailscale-indicator)
![GitHub downloads](https://img.shields.io/github/downloads/wsjunior1985/tailscale-indicator/total)
```

## 🔄 Releases Futuras

Para versões futuras (v1.1.0, v1.2.0, etc.):

1. Faça suas mudanças
2. Atualize `CHANGELOG.md`
3. Atualize versão em `metadata.json`
4. Commit: `git commit -m "chore: Bump version to vX.Y.Z"`
5. Tag: `git tag -a vX.Y.Z -m "Release vX.Y.Z"`
6. Push: `git push && git push --tags`
7. Crie novo ZIP
8. Crie nova release no GitHub

## 📝 Notas

- Use **Semantic Versioning** (MAJOR.MINOR.PATCH)
- Tag deve começar com `v` (ex: `v1.0.0`)
- Sempre inclua CHANGELOG na release
- ZIP deve conter apenas arquivos necessários

## 🎯 Checklist da Release

- [ ] Todos os arquivos commitados
- [ ] CHANGELOG.md atualizado
- [ ] Versão atualizada em metadata.json
- [ ] Tag criada e enviada
- [ ] ZIP criado e testado
- [ ] Release criada no GitHub
- [ ] ZIP anexado à release
- [ ] Release notes completas
- [ ] Release publicada
- [ ] Links funcionando

---

**Boa primeira release! 🚀**
