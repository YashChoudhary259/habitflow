# HabitFlow — A Minimalist Consistency Dashboard

Hey! I built **HabitFlow** to help people track their routines, visualize their consistency, and build positive habits. It's a completely client-side React app (no database required—everything is safely persisted in your browser's `localStorage`) featuring a GitHub-style activity heatmap, interactive streak trackers, and a fullscreen confetti burst when you complete a perfect day.

I designed the interface to feel premium, featuring glassmorphism elements, custom scrollbars, springy micro-animations, and a seamless light/dark mode switch.

---

## 🎨 Why I Built This & What I Learned

Since I wanted this project to showcase solid engineering choices rather than just basic UI, I focused on building the core logic from scratch. Here are the three main challenges I solved:

### 1. Stopping Timezone Shift Bugs
Standard dates in JavaScript (`new Date().toISOString()`) convert local time to UTC. This means if you check off a habit at 10 PM in California, the UTC timestamp shifts it to the next calendar day, breaking your consistency streak. 

To fix this, I wrote a local date string generator that formats date keys directly from the user's system clock (`YYYY-MM-DD`). This guarantees that your clicks line up exactly with the local calendar day, no matter where you are.

### 2. Crafting the Streak Tracker
A streak shouldn't break prematurely. If it is 2:00 PM today and you haven't completed a habit yet, your streak should still show as active because you have until midnight to check it off. 
* My algorithm checks if today is completed. If yes, it counts backwards.
* If today isn't completed yet, it checks if yesterday was completed. If yesterday was done, the streak stays active.
* If both today and yesterday are blank, only then is the streak considered broken and reset to 0.

### 3. Rendering the GitHub Heatmap
Instead of pulling in a massive external package, I wanted to understand how to map dates onto a grid myself. 
* The helper looks back 90 days, aligning the start date to the preceding Sunday and today to the next Saturday.
* I chunked this flat date range into a 2D array of weeks (7 days per column).
* In React, I mapped these columns horizontally, allowing the days (Sunday to Saturday) to render vertically inside each column. This mimics GitHub's contribution board perfectly with just vanilla flexbox styles.

---

## ✨ Features

* **Daily Routines Checklist**: Easily add, edit, archive, or delete your daily goals.
* **Archiving (Instead of Hard Deleting)**: Retired a habit? Archive it! It disappears from your active checklist, but all of its history remains colored in the Heatmap and calculated in your overall stats.
* **Confetti Pop**: Marking your final active goal of the day as complete rewards you with a fullscreen confetti spray.
* **Backup Export & Import**: You can download your entire database as a `.json` backup file and restore it on any browser with a single click.
* **Weekly Performance Chart**: A Recharts-powered area chart that charts your completion rates over the last 7 days.
* **System-Aware Dark Mode**: Toggles seamlessly and remembers your preference.

---

## 🛠️ Run it Locally

### Prerequisites
Make sure you have Node.js and npm installed.

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the link (usually `http://localhost:5173`) in your browser to play around with it!

3. **Production build:**
   ```bash
   npm run build
   ```
