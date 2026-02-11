# Contribuindo para Tailscale Indicator

Obrigado por considerar contribuir para o Tailscale Indicator! 🎉

## 🐛 Reportando Bugs

Se você encontrou um bug, por favor abra uma [Issue](https://github.com/wsjunior1985/tailscale-indicator/issues) com:

1. **Título descritivo** - Ex: "Extensão não carrega no GNOME 48"
2. **Descrição detalhada** - O que você esperava vs o que aconteceu
3. **Passos para reproduzir** - Como fazer o bug acontecer novamente
4. **Ambiente**:
   - Sistema operacional (ex: Fedora 43)
   - Versão do GNOME Shell
   - Versão do Tailscale
   - Wayland ou X11
5. **Logs** - Se possível, inclua logs:
   ```bash
   journalctl -f -o cat /usr/bin/gnome-shell | grep -i tailscale
   ```

## 💡 Sugerindo Funcionalidades

Tem uma ideia para melhorar a extensão? Abra uma [Issue](https://github.com/wsjunior1985/tailscale-indicator/issues) com:

1. **Título claro** - Ex: "Adicionar suporte para exit nodes"
2. **Descrição** - Explique a funcionalidade e por que seria útil
3. **Mockup** (opcional) - Imagens ou descrições de como seria a UI

## 🔧 Desenvolvendo

### Requisitos

- GNOME Shell 47+
- Git
- Editor de código (VS Code, Vim, etc.)
- Tailscale instalado e configurado

### Setup do Ambiente

1. **Fork o repositório**

2. **Clone seu fork**:
   ```bash
   git clone https://github.com/wsjunior1985/tailscale-indicator.git
   cd tailscale-indicator
   ```

3. **Crie um link simbólico**:
   ```bash
   ln -s $(pwd) ~/.local/share/gnome-shell/extensions/tailscale-indicator@local
   ```

4. **Ative a extensão**:
   ```bash
   gnome-extensions enable tailscale-indicator@local
   ```

5. **Veja os logs em tempo real**:
   ```bash
   journalctl -f -o cat /usr/bin/gnome-shell
   ```

### Estrutura do Código

```javascript
// extension.js
import GObject from 'gi://GObject';
import St from 'gi://St';
// ...

const TailscaleIndicator = GObject.registerClass(
class TailscaleIndicator extends PanelMenu.Button {
    _init() {
        // Inicialização
    }
    
    _checkStatus() {
        // Verifica status do Tailscale
    }
    
    _updateUI() {
        // Atualiza a interface
    }
});
```

### Testando Suas Mudanças

1. **Edite o código**

2. **Recarregue a extensão**:
   - Wayland: Faça logout/login
   - X11: `Alt+F2` → `r` → `Enter`

3. **Verifique os logs**:
   ```bash
   journalctl -f -o cat /usr/bin/gnome-shell | grep -i tailscale
   ```

### Padrões de Código

- Use **4 espaços** para indentação (não tabs)
- Nomes de variáveis privadas começam com `_`
- Comentários em português ou inglês
- Mantenha funções curtas e focadas
- Adicione comentários para lógica complexa

### Checklist do Pull Request

Antes de enviar um PR, certifique-se de que:

- [ ] O código funciona no GNOME Shell 47, 48 e 49
- [ ] Funciona tanto no Wayland quanto no X11
- [ ] Não há erros no console/logs
- [ ] O código segue os padrões do projeto
- [ ] Adicionou comentários se necessário
- [ ] Testou manualmente as mudanças

## 📝 Processo de Pull Request

1. **Crie uma branch**:
   ```bash
   git checkout -b feature/minha-feature
   ```

2. **Faça suas mudanças** e commit:
   ```bash
   git add .
   git commit -m "Adiciona suporte para exit nodes"
   ```

3. **Push para seu fork**:
   ```bash
   git push origin feature/minha-feature
   ```

4. **Abra um Pull Request** no GitHub

5. **Aguarde review** - Vou revisar e dar feedback

### Mensagens de Commit

Use mensagens claras e descritivas:

```
✅ Bom:
- Adiciona lista de hosts conectados
- Corrige erro ao copiar IP
- Melhora performance da atualização

❌ Ruim:
- fix
- update
- mudanças
```

## 🎨 Guidelines de UI/UX

- Mantenha consistência com o design do GNOME
- Use ícones do tema do sistema quando possível
- Texto deve ser claro e conciso
- Funcionalidades devem ter no máximo 2-3 cliques

## 📚 Recursos Úteis

- [GNOME Shell Extensions - Documentação](https://gjs.guide/extensions/)
- [GNOME JavaScript (GJS)](https://gjs.guide/)
- [Tailscale API](https://tailscale.com/kb/1080/cli/)

## 🤝 Código de Conduta

- Seja respeitoso e profissional
- Aceite feedback construtivo
- Ajude outros contribuidores
- Foque no que é melhor para o projeto

## ❓ Dúvidas?

Se tiver dúvidas sobre como contribuir, sinta-se à vontade para:

- Abrir uma [Issue](https://github.com/wsjunior1985/tailscale-indicator/issues)
- Iniciar uma [Discussion](https://github.com/wsjunior1985/tailscale-indicator/discussions)

---

**Obrigado por contribuir! 🙏**
