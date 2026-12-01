# FindBack — Smart Campus & Public Spaces Lost & Found Ecosystem

> **"Lost something? Let FindBack help you find it."**

FindBack is a production-grade lost and found web application designed specifically for universities, colleges, libraries, student centers, and public hubs. It replaces chaotic group chats and vulnerable public postings with intelligent multimodal matching, secure verified handoffs, preventative QR asset tagging, and community incentives.

---

## ✨ Features Implemented

1. **AI-Based Multimodal Item Matching:**
   - Correlates lost and found items using visual features, semantic embeddings, campus location proximity, and timestamps.
   - Calculates similarity percentages (e.g. 96% confidence match) and displays an **AI Match Radar** correlation matrix.
   - Live pre-matching alert while drafting a new report.

2. **Interactive Campus Map & Loss Heatmap:**
   - Visual spatial intelligence map with clickable campus buildings (Library, Student Union, Science Complex, Engineering Hall, Quad).
   - Toggleable **Pins** and **Heatmap** layers to identify high-loss hotspots.

3. **FindBack SafeTags (Preventative QR Asset Stickers):**
   - Built-in dynamic sticker generator for laptops, water bottles, keys, and backpacks.
   - Printable sheet layout and interactive camera scanner simulator.

4. **Two-Way Digital Handshake & Confetti Celebration:**
   - Verification via 6-digit confirmation PIN or QR code during physical handover.
   - Triggers celebration audio chime, full-screen canvas confetti, and automatically marks items as "Safely Returned".

5. **AI Privacy Shield (Auto-Redaction):**
   - Automatically detects and redacts student IDs, driver licenses, and credit card numbers from uploaded photos to prevent identity theft.

6. **Anti-Fraud Blind Ownership Challenge:**
   - Claimants must answer a secret verification question (e.g., *"What sticker is on the laptop lid?"*) before contact details are unlocked.

7. **Campus Security Vault & Custody Audit:**
   - High-value item locker management portal for campus security officers.
   - 1-click **Export CSV Audit Log** for official police/security records.

8. **Karma Rewards & Digital Vouchers Wallet:**
   - Earn +50 to +150 Karma points for reporting found items and completing handoffs.
   - Vouchers wallet with scannable merchant barcodes for cafe coffee, canteen meals, and bookstore discounts.

9. **Sleek Dark Mode & Audio Feedback:**
   - Persistent Dark / Light theme toggle.
   - Synthesized Web Audio API sound effects (match alerts, clicks, celebration fanfare).

10. **Interactive MVP Pitch Deck Modal:**
    - Embedded 6-slide presentation deck matching your pitch requirements with keyboard arrow navigation.

---

## 🚀 How to Run the Website

### Option 1: Using Python Local Server
Navigate to the project folder and run:
```bash
cd "/Users/chinmaydas/antigravity project"
python3 server.py
```
Then open your browser to:
**[http://localhost:8000](http://localhost:8000)**

### Option 2: Open Directly in Chrome / Browser
You can open the file directly:
```bash
open -a "Google Chrome" "/Users/chinmaydas/antigravity project/index.html"
```
Or double-click **`index.html`** in Finder.

---

## 📁 File Structure
```
antigravity project/
├── index.html     # Main responsive web layout with Tailwind CSS & Lucide icons
├── styles.css     # Custom animations, barcode strip, and dark mode transitions
├── app.js         # Complete app logic, AI matching, QR generator, chat & wallet
├── server.py      # Lightweight local HTTP server
└── README.md      # Documentation and overview
```
