#!/usr/bin/env python3
"""
Hacker Terminal - A visually impressive web-based terminal application
Backend: Flask application with command handlers
"""

from flask import Flask, render_template, request, jsonify
import random
import time

app = Flask(__name__)

class TerminalCommands:
    """Handles all terminal commands and responses"""
    
    def __init__(self):
        self.command_history = []
        
    def help_command(self):
        """Returns list of available commands"""
        commands = [
            "help     - Show this help message",
            "about    - Learn about the developer",
            "projects - View project portfolio", 
            "whoami   - Display developer persona",
            "clear    - Clear terminal screen",
            "hack     - Initiate hacking sequence",
            "sudo     - Access admin privileges (hidden)",
            "matrix   - Enter the Matrix (hidden)",
            "exit     - Close terminal"
        ]
        return "\n".join(commands)
    
    def about_command(self):
        """Returns about information"""
        return """
╔══════════════════════════════════════════════════════════════╗
║                    ABOUT THE DEVELOPER                      ║
╚══════════════════════════════════════════════════════════════╝

Full-stack developer passionate about cybersecurity,
ethical hacking, and creating innovative web applications.

Specializing in:
• Python & JavaScript development
• Cybersecurity research
• UI/UX design with a hacker aesthetic
• Building tools that make technology accessible

Currently working on cutting-edge projects that bridge
the gap between functionality and visual excellence.

Contact: [placeholder@example.com]
GitHub: [github.com/username]
        """
    
    def projects_command(self):
        """Returns list of fake projects"""
        return """
╔══════════════════════════════════════════════════════════════╗
║                      PROJECT PORTFOLIO                       ║
╚══════════════════════════════════════════════════════════════╝

🔒 CRYPTO-VAULT
   Type: Security Application
   Status: Completed
   Description: End-to-end encrypted file storage system
   Tech: Python, AES-256, Flask

🌐 NEURAL-NETWORK-VISUALIZER  
   Type: Machine Learning Tool
   Status: In Development
   Description: Interactive neural network architecture designer
   Tech: React, TensorFlow.js, D3.js

🚀 QUANTUM-COMPUTE-SIMULATOR
   Type: Scientific Computing
   Status: Research Phase
   Description: Quantum circuit simulation and visualization
   Tech: Python, Qiskit, WebGL

💾 DATA-RECOVERY-SUITE
   Type: System Utility
   Status: Beta Testing
   Description: Advanced data recovery and forensic analysis tool
   Tech: C++, Python, Hex Analysis
        """
    
    def whoami_command(self):
        """Returns cool developer description"""
        return """
╔══════════════════════════════════════════════════════════════╗
║                        DEVELOPER ID                           ║
╚══════════════════════════════════════════════════════════════╝

Username: cyber_ninja
Role: Full-Stack Developer & Security Researcher
Level: Elite Coder
Specialization: Web Security & Penetration Testing

Skills:
████████████████████████████████████████  Python
███████████████████████████████████      JavaScript  
████████████████████████████████████      Cybersecurity
███████████████████████                  Machine Learning
████████████████████████████████████      UI/UX Design

Motto: "Code is poetry, security is art"
Status: Currently building the future, one line at a time
        """
    
    def hack_command(self):
        """Returns hacking animation data"""
        return {
            "type": "animation",
            "frames": [
                "Initializing hacking sequence...",
                "Bypassing firewall... [████████░░] 80%",
                "Accessing mainframe... [██████████] 100%",
                "Extracting data packets...",
                "Decrypting secure files...",
                "Installing backdoor...",
                "Covering digital tracks...",
                "✓ Hack complete! System compromised."
            ]
        }
    
    def sudo_command(self):
        """Hidden sudo command"""
        return """
╔══════════════════════════════════════════════════════════════╗
║                    ADMIN ACCESS GRANTED                      ║
╚══════════════════════════════════════════════════════════════╝

[sudo] password for cyber_ninja: ********
Authentication successful.

Root privileges activated. You now have access to:
• System configuration files
• Network protocols
• Security protocols
• Advanced hacking tools

WARNING: With great power comes great responsibility.
        """
    
    def matrix_command(self):
        """Hidden matrix command"""
        return """
╔══════════════════════════════════════════════════════════════╗
║                      WELCOME TO MATRIX                         ║
╚══════════════════════════════════════════════════════════════╝

Wake up, Neo...
The Matrix has you...
Follow the white rabbit.

Knock, knock, Neo.
        """
    
    def exit_command(self):
        """Exit command"""
        return "Terminating session... Goodbye, hacker! 👋"

# Initialize command handler
terminal = TerminalCommands()

@app.route('/')
def index():
    """Render main terminal page"""
    return render_template('index.html')

@app.route('/execute', methods=['POST'])
def execute_command():
    """Execute terminal commands and return responses"""
    data = request.get_json()
    command = data.get('command', '').strip().lower()
    
    # Add command to history
    terminal.command_history.append(command)
    
    # Process command
    if command == 'help':
        response = terminal.help_command()
    elif command == 'about':
        response = terminal.about_command()
    elif command == 'projects':
        response = terminal.projects_command()
    elif command == 'whoami':
        response = terminal.whoami_command()
    elif command == 'clear':
        response = {'type': 'clear'}
    elif command == 'hack':
        response = terminal.hack_command()
    elif command == 'sudo':
        response = terminal.sudo_command()
    elif command == 'matrix':
        response = terminal.matrix_command()
    elif command == 'exit':
        response = terminal.exit_command()
    elif command == '':
        response = ''
    else:
        response = f"Command not found: '{command}'. Type 'help' for available commands."
    
    return jsonify({'response': response})

if __name__ == '__main__':
    print("🚀 Starting Hacker Terminal...")
    print("📍 Access at: http://localhost:5000")
    print("💻 Press Ctrl+C to stop the server")
    app.run(debug=True, host='0.0.0.0', port=5000)
