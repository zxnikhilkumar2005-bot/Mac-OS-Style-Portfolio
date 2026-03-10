# 💻 Mac OS Style Portfolio

A highly interactive, web-based personal portfolio designed to look and feel like the **Apple Mac OS desktop environment**. Built efficiently with **React** and **Vite**, it offers a clean, dynamic, and unique way to showcase projects, skills, and experiences.

---

## 🚀 Key Features

### 🖥️ Desktop Interface
- **Immersive Mac OS Experience**: A complete Mac environment running right in the browser.
- **Top Navigation Bar**: Features a beautiful frosted glass background displaying the current live local time and date.
- **Interactive Dock**: A Mac-style dock positioned at the bottom with smooth hover scaling (`transform: scale`) and translation animations.

### 🗂️ Interactive Applications (Windows)
Clicking on the icons from the dock opens various functional applications:
- **Terminal (CLI)**: An interactive command-line interface! Run commands like `about`, `skills`, `projects`, `experience`, `contact`, and `help`.
- **GitHub Projects Viewer**: A beautifully styled, horizontally scrollable UI showcasing personal projects with repository and demo links.
- **Resume Reader**: A clean, built-in PDF reader (powered by `react-pdf`) to natively view the complete resume within the window, completely independent of annoying browser native toolbars.
- **Spotify Player**: An integrated Spotify iframe allowing users to listen to a personalized playlist natively while browsing the portfolio.
- **Notes Window**: Reads and displays Markdown data with syntax highlighting (like a text editor or code editor).

### 🛠️ Functionality & Mechanics
- **Draggable & Resizable Windows**: All application windows are powered by `react-rnd`, allowing them to be effortlessly dragged around the screen or resized for a true multi-tasking OS feel.
- **Native Context Links**: Direct dock integrations to launch the system's default Email client (Mail), open Google Calendar, and visit LinkedIn natively using standard HTML navigation (`<a>` tags).
- **Blur & Glassmorphism Design**: Extensive use of modern CSS techniques like `backdrop-filter: blur` to give windows, navbars, and the dock a beautiful frosted glass appearance.

---

## 🛠️ Tech Stack
- **Frontend Framework**: React
- **Build Tool**: Vite
- **Styling**: Vanilla SCSS (Sass) for advanced, modular styling and layout.
- **Key Libraries**:
  - `react-rnd`: For draggable and resizable windows.
  - `react-console-emulator`: For the interactive CLI application.
  - `react-pdf`: For crisp, native PDF viewing in the browser.
  - `react-syntax-highlighter` & `react-markdown`: For parsing and beautifully rendering text/code files.

---

## 🏃‍♂️ Running Locally

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Start the development server:**
   ```bash
   npm run dev
   ```
4. **View the app:** Open your browser and go to `http://localhost:5173/`
