# Vinyl Player

A minimalist vinyl record player web application with an Apple-inspired design. Built with React, Vite, and the Web Audio API.

![Light Mode](https://img.shields.io/badge/theme-light-white) ![Dark Mode](https://img.shields.io/badge/theme-dark-black)

## Features

- Realistic vinyl turntable with spinning animation
- Tonearm movement synchronized with playback
- 3-band equalizer (Bass, Mid, Treble)
- Dark/Light mode toggle
- Drag & drop audio file support
- URL audio streaming
- Rotary volume knob control
- Responsive design

## Prerequisites

Before running this project, you need to have **Node.js** installed on your machine.

### Installing Node.js

#### macOS

**Option 1: Using Homebrew (Recommended)**
```bash
# Install Homebrew if you don't have it
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node
```

**Option 2: Using the installer**
1. Download the macOS installer from [nodejs.org](https://nodejs.org/)
2. Run the `.pkg` file and follow the installation wizard

#### Windows

**Option 1: Using the installer (Recommended)**
1. Download the Windows installer from [nodejs.org](https://nodejs.org/)
2. Run the `.msi` file and follow the installation wizard
3. Restart your terminal/command prompt after installation

**Option 2: Using Chocolatey**
```powershell
# Install Chocolatey if you don't have it (run as Administrator)
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install Node.js
choco install nodejs
```

**Option 3: Using winget**
```powershell
winget install OpenJS.NodeJS
```

#### Linux

**Ubuntu/Debian**
```bash
# Update package index
sudo apt update

# Install Node.js and npm
sudo apt install nodejs npm

# Or use NodeSource for the latest version
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

**Fedora**
```bash
sudo dnf install nodejs npm
```

**Arch Linux**
```bash
sudo pacman -S nodejs npm
```

### Verify Installation

After installing, verify Node.js and npm are correctly installed:

```bash
node --version   # Should output v18.x.x or higher
npm --version    # Should output 9.x.x or higher
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/avalosnahuel/vinyl-player.git
cd vinyl-player
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

The application will be available at **http://localhost:5173**

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production (outputs to `dist/`) |
| `npm run preview` | Preview the production build locally |

## Usage

1. **Load Audio**: Drag and drop an audio file onto the drop zone, or enter a URL to stream audio
2. **Play/Pause**: Click the play button to start playback
3. **Volume**: Rotate the volume knob by clicking and dragging, or use mouse wheel
4. **Equalizer**: Adjust Bass, Mid, and Treble using the vertical sliders
5. **Theme**: Toggle between light and dark mode using the sun/moon button in the header
6. **Seek**: Click anywhere on the progress bar to jump to that position

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Web Audio API** - Audio processing and equalization
- **CSS Variables** - Theming system

## Browser Support

This application uses the Web Audio API and modern CSS features. Supported browsers:

- Chrome 66+
- Firefox 76+
- Safari 14.1+
- Edge 79+

## License

MIT
