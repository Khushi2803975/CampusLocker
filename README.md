# CampusLocker 🎓📦
> Exclusive student peer-to-peer campus marketplace, textbook & electronics hub, study resource exchange, and hackathon teammate finder.

---

## 🚀 Live Demo
- **Live Deployed App:** [https://ais-pre-3mhcwscl7qn467itgi6z7j-657269967757.asia-southeast1.run.app](https://ais-pre-3mhcwscl7qn467itgi6z7j-657269967757.asia-southeast1.run.app)

---

## 🛠️ Tech Stack

- **Frontend Framework:** [React 19](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Styling & Design:** [Tailwind CSS v4](https://tailwindcss.com/) & Ambient Dark Glass UI
- **Animations:** [Motion](https://motion.dev/) (`motion/react`)
- **Iconography:** [Lucide React](https://lucide.dev/)
- **AI Valuation Assistant:** [Google Gemini API](https://ai.google.dev/) (`@google/genai`)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Server Environment:** Node.js & Express

---

## ✨ Features

- **🎒 Peer-to-Peer Campus Marketplace:** Buy, sell, or donate textbooks, dorm electronics, scientific calculators, and lab equipment.
- **🤖 AI Price Calculator:** Intelligent Gemini-powered resale estimation taking into account original price, usage condition, and semester demand.
- **🤝 Safe Campus Meeting Spots:** Verified safe trade zones with landmark tags (Library, Tech Park, Hostels, Food Court).
- **🏆 Student Karma System:** Earn Karma badges and reputation points for donating study materials and completing reliable trades.
- **🎟️ Campus Events & Hackathon Team Finder:** Register for upcoming campus hackathons, workshops, and tech fests with auto-generated ticket passes.
- **💬 Real-Time Live Chat Drawer:** Integrated chat interface for instant buyer-seller negotiations.

---

## 💻 Local Setup & Development

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and add your Gemini API key:
```bash
cp .env.example .env
```
Inside `.env`:
```env
GEMINI_API_KEY="your_gemini_api_key_here"
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Build for Production
```bash
npm run build
```

---

## 🌐 Deploying to GitHub Pages

1. In `vite.config.ts`, if deploying to `https://<username>.github.io/<repo-name>/`, set the base path:
   ```ts
   export default defineConfig({
     base: '/<repo-name>/',
     // ... other configs
   });
   ```
2. Build the project:
   ```bash
   npm run build
   ```
3. In your GitHub repository:
   - Go to **Settings** > **Pages**.
   - Under **Build and deployment**, select **GitHub Actions** or deploy from the `dist` branch.
