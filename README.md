# 🔒 Hacker Terminal

A visually impressive web-based hacker terminal application built with Flask and vanilla JavaScript.

## 🚀 Features

### Core Commands
- `help` - Shows list of available commands
- `about` - Learn about the developer
- `projects` - View project portfolio
- `whoami` - Display developer persona
- `clear` - Clear terminal screen
- `hack` - Initiate hacking sequence with animations
- `exit` - Close terminal

### Hidden Commands
- `sudo` - Access admin privileges
- `matrix` - Enter the Matrix

### Visual Effects
- **Authentic terminal UI** with green text on black background
- **Glowing text effects** with CSS shadows
- **Blinking cursor** animation
- **Typing animations** for command outputs
- **Progress bars** for hacking animations
- **Ambient effects** including random flickers and glitches
- **Responsive design** for mobile and desktop
- **Fullscreen support** (F11 key)

### Interactive Features
- **Command history** navigation (Arrow Up/Down)
- **Tab completion** for commands
- **Real-time clock** in status bar
- **Scrollable terminal** with custom scrollbar
- **Click-to-focus** terminal input

## 📋 Requirements

- Python 3.7+
- Flask 2.3.3

## 🛠️ Installation & Setup

### 1. Clone or Download the Project
```bash
# If using git
git clone <repository-url>
cd hacker-terminal

# Or download and extract the ZIP file
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Run the Application
```bash
python app.py
```

### 4. Access the Terminal
Open your web browser and navigate to:
```
http://localhost:5000
```

## 🎮 Usage

### Basic Commands
Type any of the following commands and press Enter:

```bash
help          # Show all available commands
about         # Display developer information
projects      # View project portfolio
whoami        # Show developer persona
clear         # Clear the terminal screen
hack          # Run hacking animation
sudo          # Access admin mode (hidden)
matrix        # Enter the Matrix (hidden)
exit          # Close terminal
```

### Navigation
- **Arrow Up/Down** - Navigate through command history
- **Tab** - Auto-complete commands
- **Escape** - Clear current input
- **F11** - Toggle fullscreen mode
- **Click anywhere** - Focus the input field

### Tips
- The terminal supports command history - use arrow keys to navigate
- Try the hidden commands for special effects
- The `hack` command features an animated progress sequence
- Watch for random ambient effects like flickers and glitches

## 📁 Project Structure

```
hacker-terminal/
├── app.py                 # Flask application and backend logic
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── templates/
│   └── index.html        # Main HTML template
└── static/
    ├── style.css         # Terminal styling and effects
    └── script.js         # JavaScript interactions
```

## 🎨 Design Features

### Visual Effects
- **Green phosphor glow** effect on all text
- **Authentic terminal font** (Courier New monospace)
- **Custom scrollbar** with green styling
- **Border glow** effects
- **Background gradients** for depth
- **Matrix-style animations**

### User Experience
- **Smooth animations** and transitions
- **Responsive layout** for all screen sizes
- **Keyboard shortcuts** for power users
- **Visual feedback** for all interactions
- **Professional hacker aesthetic**

## 🔧 Customization

### Adding New Commands
1. Open `app.py`
2. Add a new method in the `TerminalCommands` class
3. Add the command handling in the `execute_command` function
4. Restart the application

### Modifying Appearance
- Edit `static/style.css` for visual changes
- Modify colors, animations, and layouts
- Add new CSS classes for custom effects

### Extending Functionality
- Add new API endpoints in `app.py`
- Enhance JavaScript features in `static/script.js`
- Create new animations and effects

## 🐛 Troubleshooting

### Common Issues

**Port already in use:**
```bash
# Kill existing process or use different port
python app.py  # Uses port 5000 by default
```

**Dependencies not found:**
```bash
pip install -r requirements.txt
```

**Blank page:**
- Check Flask is running without errors
- Verify file paths are correct
- Check browser console for JavaScript errors

**Styling issues:**
- Ensure CSS file is in `static/` directory
- Check Flask static file serving
- Verify file permissions

## 🚀 Deployment

### Local Development
```bash
python app.py
```

### Production Deployment
For production deployment, consider:
- Using a production WSGI server (Gunicorn, uWSGI)
- Setting up reverse proxy (Nginx, Apache)
- Configuring HTTPS
- Environment variable management

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to:
- Report bugs and issues
- Suggest new features
- Submit pull requests
- Share improvements

## 🎯 Future Enhancements

- [ ] Sound effects for commands
- [ ] More complex animations
- [ ] File system simulation
- [ ] Network tools simulation
- [ ] User authentication
- [ ] Command aliases
- [ ] Theme customization
- [ ] Export terminal session

---

**Enjoy your hacker terminal experience!** 🚀💻🔒
