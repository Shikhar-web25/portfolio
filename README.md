# 🌌 System Interface - Shikhar Sharma Portfolio

Welcome to the **System Interface**, a premium, cinematic portfolio website inspired by the dark futuristic aesthetic of *Solo Leveling*. This site serves as a digital dungeon where my skills, projects, and achievements are showcased as quest rewards and system modules.

![System Access Granted](public/shadow_monarch.png)

## ✨ Features

- 🎭 **Cinematic Background**: A 3D canvas with 3,000 moving stars and a swirling energy vortex (portal) in the center.
- 💨 **Smooth Scrolling**: Integrated with Lenis for an ultra-premium scrolling experience.
- 💎 **Glassmorphism UI**: High-fidelity, translucent cards with neon cyan and purple accents.
- 📱 **Interactive Projects**: Clickable cards with live demo (Figma) and source code (GitHub) links.
- 📨 **Connected Contact Form**: Fully functional form connected to Formspree, forwarding messages directly to Gmail.
- 🏆 **Trophy Section**: Showcasing hackathon wins with a custom "Quest Reward" image container.

## 🛠️ Tech Stack

- **Framework**: React.js
- **Build Tool**: Vite
- **3D Graphics**: React Three Fiber & Drei (Three.js)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React & React Icons

## 🚀 Getting Started

To run this project locally, follow these steps:

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Shikhar-web25/portfolio.git
   ```

2. Navigate to the project directory:
   ```bash
   cd portfolio
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Building for Production

To build the app for production:
```bash
npm run build
```
This will generate a `dist` folder ready to be deployed on platforms like Vercel, Netlify, or GitHub Pages.

## 🔑 Configuration

### Contact Form

The contact form uses **Formspree**. To receive messages in your Gmail:
1. Create a free account at [formspree.io](https://formspree.io/).
2. Create a new form and get the Form ID.
3. Open `src/components/Contact.jsx` and replace the action URL on line 50 with your Form ID (The user has already added theirs!).

---

*“The system uses me, and I use the system.”*
