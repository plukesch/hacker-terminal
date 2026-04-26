// Matrix Hacker Experience - Interactive terminal simulation game

class MatrixHackerGame {
    constructor() {
        this.terminalInput = document.getElementById('terminalInput');
        this.terminalOutput = document.getElementById('terminalOutput');
        this.terminalScreen = document.getElementById('terminalScreen');
        this.cursor = document.getElementById('cursor');
        this.loadingOverlay = document.getElementById('loadingOverlay');
        this.loadingProgress = document.getElementById('loadingProgress');
        this.currentTimeElement = document.getElementById('currentTime');
        this.matrixRain = document.getElementById('matrixRain');
        
        this.commandHistory = [];
        this.historyIndex = -1;
        this.isProcessing = false;
        this.connectedSystem = null;
        this.gameStarted = false;
        this.systemsCompromised = [];
        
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
        
        // Add ambient effects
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
            } else if (data.response.type === 'connection') {
                await this.handleConnection(data.response);
            } else if (data.response.type === 'decrypt') {
                await this.playDecryptAnimation(data.response);
            } else if (data.response.type === 'hack') {
                await this.playHackAnimation(data.response);
            } else if (data.response.type === 'matrix') {
                await this.activateMatrixEffect(data.response);
            } else {
                await this.typeText(data.response);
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
            <span class="command-prompt">hacker@matrix:~$</span>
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
            // Regular text - preserve line breaks by using innerHTML with <br>
            outputDiv.innerHTML = this.escapeHtml(output).replace(/\n/g, '<br>');
        }
        
        this.terminalOutput.appendChild(outputDiv);
        this.scrollToBottom();
        
        // Add glow effect for success messages
        if (output.includes('✓') || output.includes('ACCESS GRANTED')) {
            outputDiv.classList.add('success-output');
        }
    }
    
    async handleConnection(connectionData) {
        this.connectedSystem = connectionData.system;
        await this.typeText(connectionData.message);
    }
    
    async playDecryptAnimation(decryptData) {
        const steps = decryptData.steps;
        
        for (let i = 0; i < steps.length; i++) {
            const step = steps[i];
            
            if (step.includes('[') && step.includes(']')) {
                // Progress bar step
                await this.animateProgress(step);
            } else {
                // Regular typing step
                await this.typeText(step);
            }
            
            // Delay between steps
            await this.sleep(800);
        }
    }
    
    async playHackAnimation(hackData) {
        const steps = hackData.steps;
        
        for (let i = 0; i < steps.length; i++) {
            const step = steps[i];
            
            if (step.includes('[') && step.includes(']')) {
                // Progress bar step
                await this.animateProgress(step);
            } else {
                // Regular typing step with emoji
                await this.typeText(step);
            }
            
            // Variable delay based on step content
            let delay = 600;
            if (step.includes('ACCESS GRANTED')) {
                delay = 1000;
            } else if (step.includes('🔑') || step.includes('📡')) {
                delay = 800;
            }
            
            await this.sleep(delay);
        }
        
        // Mark system as compromised
        if (this.connectedSystem && !this.systemsCompromised.includes(this.connectedSystem.name)) {
            this.systemsCompromised.push(this.connectedSystem.name);
        }
    }
    
    async activateMatrixEffect(matrixData) {
        await this.typeText(matrixData.message);
        this.startMatrixRain();
        
        // Keep matrix effect for 10 seconds
        setTimeout(() => {
            this.stopMatrixRain();
        }, 10000);
    }
    
    startMatrixRain() {
        this.matrixRain.style.display = 'block';
        this.matrixRain.innerHTML = '';
        
        // Create matrix columns
        for (let i = 0; i < 50; i++) {
            const column = document.createElement('div');
            column.className = 'matrix-column';
            column.style.left = `${Math.random() * 100}%`;
            column.style.animationDuration = `${Math.random() * 5 + 5}s`;
            column.style.animationDelay = `${Math.random() * 5}s`;
            
            // Generate random characters
            let text = '';
            for (let j = 0; j < 20; j++) {
                text += String.fromCharCode(33 + Math.floor(Math.random() * 94));
            }
            column.textContent = text;
            
            this.matrixRain.appendChild(column);
        }
    }
    
    stopMatrixRain() {
        this.matrixRain.style.display = 'none';
        this.matrixRain.innerHTML = '';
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
    
    async typeText(text) {
        const outputDiv = document.createElement('div');
        outputDiv.className = 'command-output typing-effect';
        this.terminalOutput.appendChild(outputDiv);
        
        // Build HTML content with proper line breaks
        let htmlContent = '';
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            if (char === '\n') {
                htmlContent += '<br>';
            } else {
                htmlContent += this.escapeHtml(char);
            }
        }
        
        outputDiv.innerHTML = htmlContent;
        this.scrollToBottom();
        await this.sleep(30);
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
        const commands = ['start', 'help', 'scan', 'connect', 'decrypt', 'hack', 'matrix', 'clear', 'status'];
        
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
        // Add subtle random flicker
        setInterval(() => {
            if (Math.random() > 0.95) {
                this.terminalScreen.style.opacity = '0.98';
                setTimeout(() => {
                    this.terminalScreen.style.opacity = '1';
                }, 50);
            }
        }, 3000);
        
        // Add random glitch effect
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

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MatrixHackerGame();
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
