// Hacker Terminal JavaScript - Terminal interactions and animations

class HackerTerminal {
    constructor() {
        this.terminalInput = document.getElementById('terminalInput');
        this.terminalOutput = document.getElementById('terminalOutput');
        this.terminalScreen = document.getElementById('terminalScreen');
        this.cursor = document.getElementById('cursor');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.loadingProgress = document.getElementById('loadingProgress');
        this.currentTimeElement = document.getElementById('currentTime');
        
        this.commandHistory = [];
        this.historyIndex = -1;
        this.isProcessing = false;
        
        this.init();
    }
    
    init() {
        // Focus input when terminal loads
        this.terminalInput.focus();
        
        // Event listeners
        this.terminalInput.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.addEventListener('click', (e) => this.handleClick(e));
        
        // Update time
        this.updateTime();
        setInterval(() => this.updateTime(), 1000);
        
        // Add some ambient effects
        this.addAmbientEffects();
    }
    
    handleKeyPress(e) {
        if (this.isProcessing) return;
        
        const key = e.key;
        const command = this.terminalInput.value.trim();
        
        switch(key) {
            case 'Enter':
                e.preventDefault();
                this.executeCommand(command);
                break;
                
            case 'ArrowUp':
                e.preventDefault();
                this.navigateHistory(-1);
                break;
                
            case 'ArrowDown':
                e.preventDefault();
                this.navigateHistory(1);
                break;
                
            case 'Tab':
                e.preventDefault();
                this.autoComplete();
                break;
                
            case 'Escape':
                this.terminalInput.value = '';
                break;
        }
    }
    
    handleClick(e) {
        // Focus input when clicking anywhere on terminal
        if (e.target.closest('.terminal-screen')) {
            this.terminalInput.focus();
        }
    }
    
    async executeCommand(command) {
        if (!command) return;
        
        this.isProcessing = true;
        
        // Add command to history
        this.commandHistory.push(command);
        this.historyIndex = this.commandHistory.length;
        
        // Display command in output
        this.displayCommand(command);
        
        // Clear input
        this.terminalInput.value = '';
        
        try {
            // Send command to backend
            const response = await fetch('/execute', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ command: command })
            });
            
            const data = await response.json();
            
            // Handle response
            if (data.response.type === 'clear') {
                this.clearTerminal();
            } else if (data.response.type === 'animation') {
                await this.playAnimation(data.response);
            } else {
                this.displayOutput(data.response);
            }
            
        } catch (error) {
            this.displayOutput('Error: Connection to server lost.', 'error');
        }
        
        this.isProcessing = false;
        this.terminalInput.focus();
    }
    
    displayCommand(command) {
        const commandLine = document.createElement('div');
        commandLine.className = 'command-line';
        commandLine.innerHTML = `
            <span class="command-prompt">cyber_ninja@hacker-terminal:~$</span>
            <span class="command-text">${this.escapeHtml(command)}</span>
        `;
        this.terminalOutput.appendChild(commandLine);
        this.scrollToBottom();
    }
    
    displayOutput(output, type = 'success') {
        const outputDiv = document.createElement('div');
        outputDiv.className = `command-output ${type}-output`;
        
        if (output.includes('╔') || output.includes('║') || output.includes('╚')) {
            // ASCII art - preserve formatting
            outputDiv.innerHTML = `<pre class="ascii-art">${this.escapeHtml(output)}</pre>`;
        } else {
            // Regular text - preserve line breaks
            outputDiv.textContent = output;
        }
        
        this.terminalOutput.appendChild(outputDiv);
        this.scrollToBottom();
        
        // Add glow effect for special commands
        if (output.includes('✓') || output.includes('SUCCESS')) {
            outputDiv.classList.add('glow-effect');
        }
    }
    
    async playAnimation(animationData) {
        const frames = animationData.frames;
        
        for (let i = 0; i < frames.length; i++) {
            const frame = frames[i];
            
            // Show loading overlay for progress bars
            if (frame.includes('[') && frame.includes(']')) {
                this.showLoading();
                await this.animateProgress(frame);
                this.hideLoading();
            } else {
                // Typing effect for regular frames
                await this.typeText(frame);
            }
            
            // Small delay between frames
            await this.sleep(500);
        }
    }
    
    async typeText(text) {
        const outputDiv = document.createElement('div');
        outputDiv.className = 'command-output typing-effect';
        this.terminalOutput.appendChild(outputDiv);
        
        for (let i = 0; i < text.length; i++) {
            outputDiv.textContent += text[i];
            this.scrollToBottom();
            await this.sleep(30);
        }
    }
    
    async animateProgress(text) {
        const outputDiv = document.createElement('div');
        outputDiv.className = 'command-output';
        this.terminalOutput.appendChild(outputDiv);
        
        // Extract percentage from text
        const match = text.match(/\[(\d+)%\]/);
        if (match) {
            const percentage = parseInt(match[1]);
            const progressBar = document.createElement('div');
            progressBar.innerHTML = `
                <span>${text.replace(/\[\d+%\]/, '')}</span>
                <span class="progress-bar">
                    <span class="progress-fill" style="width: 0%"></span>
                </span>
                <span>${percentage}%</span>
            `;
            outputDiv.appendChild(progressBar);
            
            // Animate progress bar
            const progressFill = progressBar.querySelector('.progress-fill');
            for (let i = 0; i <= percentage; i++) {
                progressFill.style.width = i + '%';
                this.scrollToBottom();
                await this.sleep(20);
            }
        } else {
            outputDiv.textContent = text;
        }
        
        this.scrollToBottom();
    }
    
    showLoading() {
        this.loadingOverlay.style.display = 'flex';
        this.loadingProgress.style.width = '0%';
    }
    
    hideLoading() {
        this.loadingOverlay.style.display = 'none';
    }
    
    clearTerminal() {
        this.terminalOutput.innerHTML = '';
        this.scrollToBottom();
    }
    
    navigateHistory(direction) {
        if (this.commandHistory.length === 0) return;
        
        this.historyIndex += direction;
        
        if (this.historyIndex < 0) {
            this.historyIndex = 0;
        } else if (this.historyIndex >= this.commandHistory.length) {
            this.historyIndex = this.commandHistory.length;
            this.terminalInput.value = '';
            return;
        }
        
        this.terminalInput.value = this.commandHistory[this.historyIndex];
    }
    
    autoComplete() {
        const input = this.terminalInput.value.toLowerCase();
        const commands = ['help', 'about', 'projects', 'whoami', 'clear', 'hack', 'sudo', 'matrix', 'exit'];
        
        const matches = commands.filter(cmd => cmd.startsWith(input));
        
        if (matches.length === 1) {
            this.terminalInput.value = matches[0];
        } else if (matches.length > 1) {
            this.displayOutput('Available commands: ' + matches.join(', '), 'info');
        }
    }
    
    scrollToBottom() {
        this.terminalScreen.scrollTop = this.terminalScreen.scrollHeight;
    }
    
    updateTime() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
        if (this.currentTimeElement) {
            this.currentTimeElement.textContent = timeString;
        }
    }
    
    addAmbientEffects() {
        // Add subtle random flicker to the terminal
        setInterval(() => {
            if (Math.random() > 0.95) {
                this.terminalScreen.style.opacity = '0.95';
                setTimeout(() => {
                    this.terminalScreen.style.opacity = '1';
                }, 50);
            }
        }, 3000);
        
        // Add random "glitch" effect
        setInterval(() => {
            if (Math.random() > 0.98) {
                this.addGlitchEffect();
            }
        }, 10000);
    }
    
    addGlitchEffect() {
        const glitch = document.createElement('div');
        glitch.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 255, 0, 0.1);
            pointer-events: none;
            z-index: 999;
            animation: glitch 0.3s ease-out;
        `;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes glitch {
                0% { opacity: 0; transform: translateX(-10px); }
                50% { opacity: 1; transform: translateX(10px); }
                100% { opacity: 0; transform: translateX(0); }
            }
        `;
        
        document.head.appendChild(style);
        this.terminalScreen.appendChild(glitch);
        
        setTimeout(() => {
            glitch.remove();
            style.remove();
        }, 300);
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize terminal when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HackerTerminal();
});

// Add keyboard shortcut for fullscreen
document.addEventListener('keydown', (e) => {
    if (e.key === 'F11') {
        e.preventDefault();
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }
});

// Prevent context menu on terminal
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.terminal-container')) {
        e.preventDefault();
    }
});
