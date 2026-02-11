import GObject from 'gi://GObject';
import St from 'gi://St';
import Gio from 'gi://Gio';
import GLib from 'gi://GLib';
import Clutter from 'gi://Clutter';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const TailscaleIndicator = GObject.registerClass(
class TailscaleIndicator extends PanelMenu.Button {
    _init() {
        super._init(0.0, 'Tailscale Indicator', false);
        
        // Ícone na barra superior
        this._icon = new St.Icon({
            icon_name: 'network-vpn-disabled-symbolic',
            style_class: 'system-status-icon',
        });
        this.add_child(this._icon);
        
        // Label de status
        this._statusLabel = new PopupMenu.PopupMenuItem('Status: Verificando...', {
            reactive: false,
        });
        this._statusLabel.label.style = 'font-weight: bold;';
        this.menu.addMenuItem(this._statusLabel);
        
        this.menu.addMenuItem(new PopupMenu.PopupSeparatorMenuItem());
        
        // Seção de hosts conectados
        this._hostsSection = new PopupMenu.PopupMenuSection();
        this.menu.addMenuItem(this._hostsSection);
        
        this._noHostsLabel = new PopupMenu.PopupMenuItem('Nenhum host conectado', {
            reactive: false,
        });
        this._noHostsLabel.label.style = 'font-style: italic; color: #888;';
        
        this.menu.addMenuItem(new PopupMenu.PopupSeparatorMenuItem());
        
        // Botão de toggle
        this._toggleItem = new PopupMenu.PopupMenuItem('Ligar Tailscale');
        this._toggleItem.connect('activate', () => this._toggleTailscale());
        this.menu.addMenuItem(this._toggleItem);
        
        // Estado inicial
        this._isRunning = false;
        this._hosts = [];
        this._checkStatus();
        
        // Atualizar a cada 5 segundos
        this._timeoutId = GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, 5, () => {
            this._checkStatus();
            return GLib.SOURCE_CONTINUE;
        });
    }
    
    _checkStatus() {
        try {
            let proc = Gio.Subprocess.new(
                ['tailscale', 'status', '--json'],
                Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_PIPE
            );
            
            proc.communicate_utf8_async(null, null, (proc, res) => {
                try {
                    let [, stdout, stderr] = proc.communicate_utf8_finish(res);
                    
                    if (proc.get_successful() && stdout) {
                        let status = JSON.parse(stdout);
                        this._isRunning = status.BackendState === 'Running';
                        this._parseHosts(status);
                        this._updateUI();
                    } else {
                        this._isRunning = false;
                        this._hosts = [];
                        this._updateUI();
                    }
                } catch (e) {
                    this._isRunning = false;
                    this._hosts = [];
                    this._updateUI();
                    logError(e, 'Failed to check Tailscale status');
                }
            });
        } catch (e) {
            this._isRunning = false;
            this._hosts = [];
            this._updateUI();
            logError(e, 'Failed to spawn tailscale command');
        }
    }
    
    _parseHosts(status) {
        this._hosts = [];
        
        // Adicionar o próprio dispositivo
        if (status.Self) {
            let self = status.Self;
            this._hosts.push({
                name: self.HostName || 'Este dispositivo',
                ip: self.TailscaleIPs && self.TailscaleIPs[0] ? self.TailscaleIPs[0] : 'N/A',
                online: true,
                isSelf: true,
                os: self.OS || '',
            });
        }
        
        // Adicionar peers
        if (status.Peer) {
            for (let [key, peer] of Object.entries(status.Peer)) {
                let online = peer.Online || false;
                let lastSeen = '';
                
                if (!online && peer.LastSeen) {
                    lastSeen = this._formatLastSeen(peer.LastSeen);
                }
                
                this._hosts.push({
                    name: peer.HostName || 'Desconhecido',
                    ip: peer.TailscaleIPs && peer.TailscaleIPs[0] ? peer.TailscaleIPs[0] : 'N/A',
                    online: online,
                    isSelf: false,
                    os: peer.OS || '',
                    lastSeen: lastSeen,
                    exitNode: peer.ExitNode || false,
                });
            }
        }
        
        // Ordenar: self primeiro, depois online, depois offline
        this._hosts.sort((a, b) => {
            if (a.isSelf) return -1;
            if (b.isSelf) return 1;
            if (a.online && !b.online) return -1;
            if (!a.online && b.online) return 1;
            return a.name.localeCompare(b.name);
        });
    }
    
    _formatLastSeen(lastSeenStr) {
        try {
            let lastSeen = new Date(lastSeenStr);
            let now = new Date();
            let diff = Math.floor((now - lastSeen) / 1000); // diferença em segundos
            
            if (diff < 60) return 'agora';
            if (diff < 3600) return `${Math.floor(diff / 60)}m atrás`;
            if (diff < 86400) return `${Math.floor(diff / 3600)}h atrás`;
            return `${Math.floor(diff / 86400)}d atrás`;
        } catch (e) {
            return '';
        }
    }
    
    _updateUI() {
        // Atualizar ícone e label de status
        if (this._isRunning) {
            this._icon.icon_name = 'network-vpn-symbolic';
            let peerCount = this._hosts.filter(h => !h.isSelf).length;
            let onlineCount = this._hosts.filter(h => !h.isSelf && h.online).length;
            this._statusLabel.label.text = `Status: Conectado ✓ (${onlineCount}/${peerCount} online)`;
            this._toggleItem.label.text = 'Desligar Tailscale';
        } else {
            this._icon.icon_name = 'network-vpn-disabled-symbolic';
            this._statusLabel.label.text = 'Status: Desconectado';
            this._toggleItem.label.text = 'Ligar Tailscale';
        }
        
        // Limpar lista de hosts
        this._hostsSection.removeAll();
        
        // Adicionar hosts
        if (this._isRunning && this._hosts.length > 0) {
            for (let host of this._hosts) {
                let item = new PopupMenu.PopupMenuItem('', {
                    reactive: true,
                    can_focus: true,
                });
                
                // Criar layout customizado
                let box = new St.BoxLayout({
                    vertical: true,
                    style_class: 'host-item',
                });
                
                // Linha 1: Nome e status
                let nameBox = new St.BoxLayout({
                    x_expand: true,
                });
                
                let nameLabel = new St.Label({
                    text: host.name,
                    style: host.isSelf ? 'font-weight: bold;' : '',
                    y_align: Clutter.ActorAlign.CENTER,
                });
                nameBox.add_child(nameLabel);
                
                // Ícone de status
                let statusIcon = new St.Icon({
                    icon_name: host.online ? 'emblem-ok-symbolic' : 'window-close-symbolic',
                    style_class: 'popup-menu-icon',
                    icon_size: 16,
                    y_align: Clutter.ActorAlign.CENTER,
                });
                statusIcon.style = host.online ? 'color: #4ade80;' : 'color: #888;';
                nameBox.add_child(statusIcon);
                
                box.add_child(nameBox);
                
                // Linha 2: IP e informações adicionais
                let infoText = `IP: ${host.ip}`;
                
                if (host.isSelf) {
                    infoText += ' (você)';
                } else if (!host.online && host.lastSeen) {
                    infoText += ` • visto ${host.lastSeen}`;
                }
                
                if (host.exitNode) {
                    infoText += ' • exit node';
                }
                
                let infoLabel = new St.Label({
                    text: infoText,
                    style: 'font-size: 0.9em; color: #888;',
                });
                box.add_child(infoLabel);
                
                // Remover label padrão e adicionar nosso box
                item.remove_child(item.label);
                item.add_child(box);
                
                // Copiar IP ao clicar
                item.connect('activate', () => {
                    this._copyToClipboard(host.ip);
                    this._showNotification('IP copiado', `${host.ip} copiado para a área de transferência`);
                });
                
                this._hostsSection.addMenuItem(item);
            }
        } else if (this._isRunning) {
            this._hostsSection.addMenuItem(this._noHostsLabel);
        }
    }
    
    _copyToClipboard(text) {
        // Copiar para área de transferência
        St.Clipboard.get_default().set_text(St.ClipboardType.CLIPBOARD, text);
    }
    
    _toggleTailscale() {
        let command = this._isRunning ? 'down' : 'up';
        
        this._statusLabel.label.text = `Status: ${this._isRunning ? 'Desligando' : 'Ligando'}...`;
        
        try {
            // Usar pkexec para executar com privilégios
            let proc = Gio.Subprocess.new(
                ['pkexec', 'tailscale', command],
                Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_PIPE
            );
            
            proc.communicate_utf8_async(null, null, (proc, res) => {
                try {
                    let [, stdout, stderr] = proc.communicate_utf8_finish(res);
                    
                    if (proc.get_successful()) {
                        this._showNotification(
                            'Tailscale',
                            `Tailscale ${this._isRunning ? 'desligado' : 'ligado'} com sucesso!`
                        );
                        
                        // Aguardar 1 segundo e atualizar status
                        GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, 1, () => {
                            this._checkStatus();
                            return GLib.SOURCE_REMOVE;
                        });
                    } else {
                        this._showNotification(
                            'Tailscale - Erro',
                            stderr || 'Falha ao executar comando'
                        );
                        this._checkStatus();
                    }
                } catch (e) {
                    logError(e, 'Failed to toggle Tailscale');
                    this._checkStatus();
                }
            });
        } catch (e) {
            logError(e, 'Failed to spawn pkexec command');
            this._checkStatus();
        }
    }
    
    _showNotification(title, message) {
        Main.notify(title, message);
    }
    
    destroy() {
        if (this._timeoutId) {
            GLib.Source.remove(this._timeoutId);
            this._timeoutId = null;
        }
        super.destroy();
    }
});

export default class TailscaleExtension extends Extension {
    enable() {
        this._indicator = new TailscaleIndicator();
        Main.panel.addToStatusArea(this.uuid, this._indicator);
    }

    disable() {
        if (this._indicator) {
            this._indicator.destroy();
            this._indicator = null;
        }
    }
}
