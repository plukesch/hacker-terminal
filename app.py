#!/usr/bin/env python3
"""
Matrix Hacker Experience - Interactive terminal simulation game
Backend: Flask application serving game interface
"""

from flask import Flask, render_template, request, jsonify
import random
import os
import logging

# Configure logging to reduce verbosity
log = logging.getLogger('werkzeug')
log.setLevel(logging.ERROR)

app = Flask(__name__)

class MatrixHackerGame:
    """Handles Matrix Hacker Experience game logic"""
    
    def __init__(self):
        self.systems = [
            {"name": "Node_17", "security": "low", "data": "access_logs"},
            {"name": "Core-X", "security": "high", "data": "admin_credentials"},
            {"name": "Server_42", "security": "medium", "data": "user_database"},
            {"name": "Mainframe", "security": "high", "data": "classified_files"},
            {"name": "Gateway", "security": "low", "data": "network_map"}
        ]
        
    def help_command(self):
        """Returns list of available commands"""
        commands = [
            "start    - Begin hacking session",
            "help     - Show this help message", 
            "scan     - Discover available systems",
            "connect  - Connect to a system (usage: connect [system_name])",
            "decrypt  - Decrypt data from connected system",
            "hack     - Execute hack sequence on connected system",
            "matrix   - Activate Matrix visual effect",
            "clear    - Clear terminal screen",
            "status   - Show current session status"
        ]
        return "\n".join(commands)
    
    def start_command(self):
        """Initialize hacking session"""
        return """
╔══════════════════════════════════════════════════════════════╗
║                 MATRIX HACKER EXPERIENCE v1.0                  ║
╚══════════════════════════════════════════════════════════════╝

Initializing neural interface...
Connection established to Matrix network.
Security protocols: ACTIVE
Anonymous mode: ENABLED

Type 'scan' to discover available targets.
Remember: The Matrix has you...

Welcome, Hacker.
        """
    
    def scan_command(self):
        """Scan for available systems"""
        scan_output = "Scanning network topology...\n\n"
        scan_output += "DISCOVERED SYSTEMS:\n"
        scan_output += "─" * 50 + "\n"
        
        for i, system in enumerate(self.systems, 1):
            security_bar = "█" * (len(system["security"]) * 2) + "░" * (6 - len(system["security"]) * 2)
            scan_output += f"{i}. {system['name']:<12} | Security: {security_bar} {system['security'].upper()}\n"
            scan_output += f"   Data: {system['data']}\n\n"
        
        scan_output += "Scan complete. Use 'connect [system_name]' to target."
        return scan_output
    
    def connect_command(self, system_name):
        """Connect to a specific system"""
        if not system_name:
            return "Usage: connect [system_name]"
        
        system = next((s for s in self.systems if s["name"].lower() == system_name.lower()), None)
        
        if not system:
            return f"System '{system_name}' not found. Use 'scan' to discover targets."
        
        return {
            "type": "connection",
            "system": system,
            "message": f"Establishing connection to {system['name']}...\n"
                     f"Security level: {system['security'].upper()}\n"
                     f"Target data: {system['data']}\n\n"
                     f"Connection established. Ready for hacking operations."
        }
    
    def decrypt_command(self):
        """Simulate data decryption"""
        return {
            "type": "decrypt",
            "steps": [
                "Initializing decryption algorithm...",
                "Analyzing encryption patterns...",
                "Brute-forcing access keys...",
                "Bypassing security layers...",
                "Extracting decrypted data...",
                "✓ Decryption complete!"
            ]
        }
    
    def hack_command(self):
        """Execute advanced hack sequence"""
        return {
            "type": "hack",
            "steps": [
                "🔍 Scanning system vulnerabilities...",
                "🛡️ Bypassing firewall defenses...",
                "💉 Injecting payload...",
                "🔓 Escalating privileges...",
                "🔑 Cracking administrator access...",
                "📡 Establishing backdoor...",
                "🕵️ Covering digital tracks...",
                "✅ ACCESS GRANTED - System compromised!"
            ]
        }
    
    def matrix_command(self):
        """Trigger Matrix visual effect"""
        return {
            "type": "matrix",
            "message": "Entering the Matrix..."
        }
    
    def status_command(self):
        """Show current session status"""
        return """
╔══════════════════════════════════════════════════════════════╗
║                      SESSION STATUS                              ║
╚══════════════════════════════════════════════════════════════╝

Connection Status: ACTIVE
Security Level: MAXIMUM
Anonymity: 100%
Trace Protection: ENABLED

Current Session: HACKING_MODE
Targets Available: 5 systems
Systems Compromised: 0

Matrix Interface: STABLE
Neural Link: CONNECTED

Stay alert. The system is watching.
        """
    
    def clear_command(self):
        """Clear terminal"""
        return {"type": "clear"}

# Initialize game
game = MatrixHackerGame()

@app.route('/')
def index():
    """Render main terminal page"""
    return render_template('index.html')

@app.route('/execute', methods=['POST'])
def execute_command():
    """Execute terminal commands and return responses"""
    data = request.get_json()
    command = data.get('command', '').strip()
    
    if not command:
        return jsonify({'response': ''})
    
    # Parse command and arguments
    parts = command.split()
    cmd = parts[0].lower()
    args = parts[1:] if len(parts) > 1 else []
    
    # Process commands
    if cmd == 'help':
        response = game.help_command()
    elif cmd == 'start':
        response = game.start_command()
    elif cmd == 'scan':
        response = game.scan_command()
    elif cmd == 'connect':
        response = game.connect_command(' '.join(args))
    elif cmd == 'decrypt':
        response = game.decrypt_command()
    elif cmd == 'hack':
        response = game.hack_command()
    elif cmd == 'matrix':
        response = game.matrix_command()
    elif cmd == 'status':
        response = game.status_command()
    elif cmd == 'clear':
        response = game.clear_command()
    else:
        response = f"Unknown command: '{cmd}'. Type 'help' for available commands."
    
    return jsonify({'response': response})

if __name__ == '__main__':
    # Check environment for debug mode
    debug_mode = os.environ.get('FLASK_ENV') == 'development'
    
    print("Server running on http://localhost:5000")
    print("Press Ctrl+C to stop the server")
    
    app.run(debug=debug_mode, host='0.0.0.0', port=5000)
