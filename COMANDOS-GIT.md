# 🚀 Comandos Rápidos para Publicar

## Se você JÁ TEM um repositório criado no GitHub:

```bash
# 1. Entre no diretório onde estão os arquivos
cd ~/Downloads/files/repo

# 2. Inicialize o Git (se ainda não fez)
git init

# 3. Adicione o remote do seu repositório
git remote add origin https://github.com/wsjunior1985/tailscale-indicator.git

# 4. Adicione todos os arquivos
git add .

# 5. Faça o commit inicial
git commit -m "feat: Initial release v1.0.0 - GNOME Shell extension for Tailscale"

# 6. Envie para o GitHub
git branch -M main
git push -u origin main

# 7. Crie a tag de versão
git tag -a v1.0.0 -m "Release v1.0.0 - Initial stable release"

# 8. Envie a tag
git push origin v1.0.0
```

## Se você AINDA NÃO criou o repositório:

```bash
# 1. Vá para https://github.com/new
# 2. Nome do repositório: tailscale-indicator
# 3. Descrição: GNOME Shell extension for Tailscale control
# 4. Público
# 5. NÃO adicione README, .gitignore ou LICENSE (já temos!)
# 6. Clique em "Create repository"

# Depois execute os comandos acima
```

## Criar Release no GitHub:

1. Vá para: `https://github.com/wsjunior1985/tailscale-indicator/releases/new`

2. **Choose a tag:** Selecione `v1.0.0`

3. **Release title:** `v1.0.0 - Initial Release 🎉`

4. **Description:** Copie o conteúdo de RELEASE.md (seção "Description")

5. **Attach files:** Arraste `tailscale-indicator-v1.0.0.zip`

6. Clique em **"Publish release"**

## Pronto! 🎉

Seu projeto está publicado em:
- **Código:** `https://github.com/wsjunior1985/tailscale-indicator`
- **Release:** `https://github.com/wsjunior1985/tailscale-indicator/releases`

## Compartilhar:

Compartilhe o link da release com amigos:
```
https://github.com/wsjunior1985/tailscale-indicator/releases/tag/v1.0.0
```

Ou o link do repositório:
```
https://github.com/wsjunior1985/tailscale-indicator
```
