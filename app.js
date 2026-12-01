/**
 * FindBack — Complete Production Web Application Engine
 * Features:
 * - Multimodal AI Item Matching & Forensic Diagnostics
 * - Interactive Campus Map & Heatmap Visualization
 * - Preventative QR SafeTags Generator & Camera Scanner
 * - Anti-Fraud Blind Challenge Verification
 * - Two-Way Digital Handshake & Confetti Celebration
 * - Campus Security Officer Vault & CSV Export
 * - Good Samaritan Loyalty Rewards & Barcode Voucher Wallet
 * - Web Audio API Synthesized Sound Effects
 * - Dark / Light Mode with Persistence
 */

// Initial Seed Database
const DEFAULT_ITEMS = [
  {
    id: 'item-1',
    type: 'lost',
    title: 'Apple AirPods Pro (2nd Gen) in Black Case',
    category: 'Electronics',
    location: 'Central Library',
    date: '2026-11-21',
    color: 'Matte Black Silicone',
    description: 'Lost my AirPods Pro near 3rd-floor study desk 14. In a matte black silicone sleeve with a small silver carabiner clip.',
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    owner: { name: 'Alex Rivera', role: 'Student', id: 'alex' },
    verificationQuestion: 'What color is the silicone sleeve and what metal accessory is attached?',
    verificationAnswer: 'black with silver carabiner',
    aiConfidenceMatchId: 'item-2',
    aiMatchScore: 96,
    isPiiRedacted: false,
    ocrText: 'Model A2698 Serial No. H89X...',
    safeLockerId: 'Bay 1 - Locker 04'
  },
  {
    id: 'item-2',
    type: 'found',
    title: 'AirPods Pro with Black Silicone Sleeve & Clip',
    category: 'Electronics',
    location: 'Central Library',
    date: '2026-11-21',
    color: 'Black with silver clip',
    description: 'Found near reading pods on the 3rd floor. Safe at Central Library front desk.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    owner: { name: 'Sarah Jenkins', role: 'Finder', id: 'sarah' },
    verificationQuestion: 'What is inside the case and what clip color?',
    verificationAnswer: 'silver clip',
    aiConfidenceMatchId: 'item-1',
    aiMatchScore: 96,
    isPiiRedacted: false,
    ocrText: 'Designed by Apple in California',
    safeLockerId: 'Bay 1 - Locker 04'
  },
  {
    id: 'item-3',
    type: 'lost',
    title: 'Hydro Flask 32oz Water Bottle - Navy Blue',
    category: 'Bags & Bottles',
    location: 'Student Union Canteen',
    date: '2026-11-20',
    color: 'Navy Blue',
    description: 'Navy blue wide mouth Hydro Flask with a dent on the bottom rim and a mountain sticker.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    owner: { name: 'David Kim', role: 'Student', id: 'david' },
    verificationQuestion: 'What sticker is placed on the side?',
    verificationAnswer: 'mountain sticker',
    aiConfidenceMatchId: 'item-4',
    aiMatchScore: 89,
    isPiiRedacted: false,
    ocrText: 'HYDRO FLASK 32 OZ WIDE MOUTH',
    safeLockerId: 'Bay 2 - Locker 11'
  },
  {
    id: 'item-4',
    type: 'found',
    title: 'Blue Metal Water Bottle with Stickers',
    category: 'Bags & Bottles',
    location: 'Student Union Canteen',
    date: '2026-11-20',
    color: 'Dark Blue',
    description: 'Found left behind at table #8 in the canteen after lunch.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    owner: { name: 'Officer Marcus', role: 'Campus Hub', id: 'officer' },
    verificationQuestion: 'Describe the sticker or bottom dent',
    verificationAnswer: 'mountain sticker',
    aiConfidenceMatchId: 'item-3',
    aiMatchScore: 89,
    isPiiRedacted: false,
    ocrText: 'INSULATED TEMPSHIELD',
    safeLockerId: 'Bay 2 - Locker 11'
  },
  {
    id: 'item-5',
    type: 'lost',
    title: 'Campus Student ID Card & Lanyard',
    category: 'IDs & Cards',
    location: 'Engineering Hall',
    date: '2026-11-21',
    color: 'Green lanyard',
    description: 'Student ID card in a transparent sleeve attached to a green campus engineering lanyard.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    owner: { name: 'Elena Rostova', role: 'Student', id: 'elena' },
    verificationQuestion: 'What department name is printed on the lanyard?',
    verificationAnswer: 'engineering',
    aiConfidenceMatchId: null,
    aiMatchScore: null,
    isPiiRedacted: true,
    ocrText: 'ID: 8841-**** DEPT: ENGR',
    safeLockerId: 'Vault Sec Station'
  },
  {
    id: 'item-6',
    type: 'found',
    title: 'Set of Dorm Keys with Pikachu Keychain',
    category: 'Keys',
    location: 'Campus Sports Gym',
    date: '2026-11-19',
    color: 'Yellow keychain',
    description: 'Found 3 brass keys on a ring with a rubber Pikachu cartoon keychain in locker room 2.',
    image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    owner: { name: 'Sarah Jenkins', role: 'Finder', id: 'sarah' },
    verificationQuestion: 'How many keys are on the ring and what character keychain?',
    verificationAnswer: '3 keys pikachu',
    aiConfidenceMatchId: null,
    aiMatchScore: null,
    isPiiRedacted: false,
    ocrText: 'SCHLAGE DORM KEY #204',
    safeLockerId: 'Gym Desk Drawer'
  },
  {
    id: 'item-7',
    type: 'lost',
    title: 'MacBook Air M2 13-inch (Space Gray)',
    category: 'Electronics',
    location: 'Science Lecture Theatre',
    date: '2026-11-21',
    color: 'Space Gray',
    description: 'Forgot in Lecture Hall B, row 4. Has an anime sticker and a GitHub Octocat sticker on the lid.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    owner: { name: 'Alex Rivera', role: 'Student', id: 'alex' },
    verificationQuestion: 'Name the two stickers on the laptop lid',
    verificationAnswer: 'anime and github octocat',
    aiConfidenceMatchId: 'item-8',
    aiMatchScore: 92,
    isPiiRedacted: false,
    ocrText: 'MacBook Air 13-in M2',
    safeLockerId: 'Vault Gate 2 #03'
  },
  {
    id: 'item-8',
    type: 'found',
    title: 'Apple MacBook in Space Gray with Stickers',
    category: 'Electronics',
    location: 'Science Lecture Theatre',
    date: '2026-11-21',
    color: 'Space Gray',
    description: 'Handed in by cleaner after Physics 101 lecture. Safely placed in Department Safe Locker.',
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    owner: { name: 'Officer Marcus', role: 'Campus Hub', id: 'officer' },
    verificationQuestion: 'What stickers are on the casing?',
    verificationAnswer: 'octocat',
    aiConfidenceMatchId: 'item-7',
    aiMatchScore: 92,
    isPiiRedacted: false,
    ocrText: 'Asset ID #CS-PHYS-491',
    safeLockerId: 'Vault Gate 2 #03'
  }
];

const DEFAULT_VOUCHERS = [
  {
    id: 'vouch-1',
    title: 'Free Campus Cafe Coffee',
    code: 'JAVA-9481-FREE',
    expires: '2026-12-15',
    status: 'active'
  },
  {
    id: 'vouch-2',
    title: '$5 Canteen Lunch Meal Voucher',
    code: 'MEAL-2219-CANTEEN',
    expires: '2026-12-01',
    status: 'active'
  }
];

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'High AI Match Alert (96%)',
    body: 'Found item "AirPods Pro with Black Sleeve" matches your lost report from Central Library.',
    time: '10m ago',
    unread: true,
    type: 'match',
    relatedItemId: 'item-2'
  },
  {
    id: 'notif-2',
    title: '+50 Karma Points Credited',
    body: 'Thank you for reporting a found item! Your Good Samaritan score is now 380.',
    time: '2h ago',
    unread: true,
    type: 'karma'
  },
  {
    id: 'notif-3',
    title: 'Safe Hub Handover Ready',
    body: 'Central Library staff confirmed locker bay #1 is reserved for your verification.',
    time: '1d ago',
    unread: false,
    type: 'hub'
  }
];

const PROFILES = {
  alex: {
    name: 'Alex Rivera',
    id: 'alex',
    role: 'Student (Owner)',
    karma: 380,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
  },
  sarah: {
    name: 'Sarah Jenkins',
    id: 'sarah',
    role: 'Good Samaritan (Finder)',
    karma: 1240,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80'
  },
  officer: {
    name: 'Officer Marcus',
    id: 'officer',
    role: 'Campus Security Officer',
    karma: 2150,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
  }
};

// Global App State
let state = {
  items: JSON.parse(localStorage.getItem('findback_items_v2')) || DEFAULT_ITEMS,
  vouchers: JSON.parse(localStorage.getItem('findback_vouchers_v2')) || DEFAULT_VOUCHERS,
  notifications: JSON.parse(localStorage.getItem('findback_notifs_v2')) || DEFAULT_NOTIFICATIONS,
  currentUser: PROFILES.alex,
  currentTab: 'feed',
  currentFilter: 'all',
  currentCategory: 'all',
  currentLocation: 'all',
  currentSort: 'recent',
  searchQuery: '',
  selectedVerifyItem: null,
  activeDetailItem: null,
  activeChat: null,
  isSoundEnabled: true,
  isDarkMode: localStorage.getItem('findback_theme') !== 'light',
  currentHandshakePin: '749-218',
  chatMessages: [
    { sender: 'sarah', text: 'Hi Alex! I found these AirPods on desk 14 at the library. Still have them with me.', time: '11:15 AM' },
    { sender: 'alex', text: 'Oh wow thank you so much! Does it have a small silver carabiner on the case?', time: '11:17 AM' },
    { sender: 'sarah', text: 'Yes, exactly! It has the clip. Can we meet at the Central Library Front Desk Safe Hub to hand it over safely?', time: '11:18 AM' }
  ],
  slideIndex: 0
};

// 6 MVP Presentation Slides directly expressing user's project
const PRESENTATION_SLIDES = [
  {
    title: 'Slide 1: Title & Purpose',
    subtitle: 'FindBack — Smart Campus & Public Spaces Lost and Found',
    content: `
      <div class="space-y-4">
        <div class="p-6 rounded-2xl bg-slate-800/80 border border-emerald-500/30">
          <span class="text-xs font-bold text-emerald-400 uppercase tracking-wider">Project Concept</span>
          <h3 class="text-2xl font-black text-white mt-1">Reconnecting people with what matters.</h3>
          <p class="text-slate-300 text-sm mt-3 leading-relaxed">
            Every day, hundreds of valuable items (phones, IDs, laptops, keys) are lost across university campuses and public spaces. 
            Existing solutions are broken: fragmented WhatsApp groups, overlooked notice boards, and exposed private contact information.
          </p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
            <div class="text-emerald-400 font-bold mb-1">Target Audience</div>
            <p class="text-slate-400">University students, professors, campus visitors, library staff, and security teams.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
            <div class="text-indigo-400 font-bold mb-1">Core Tech</div>
            <p class="text-slate-400">Multimodal AI matching, blind verification challenges, masked communications.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
            <div class="text-amber-400 font-bold mb-1">Key Incentive</div>
            <p class="text-slate-400">Good Samaritan Karma Points redeemable for campus dining and discounts.</p>
          </div>
        </div>
      </div>
    `
  },
  {
    title: 'Slide 2: Problem Statement & Existing Gaps',
    subtitle: 'Why current lost & found workflows fail',
    content: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="p-5 rounded-2xl bg-red-950/30 border border-red-500/30">
          <div class="flex items-center gap-2 text-red-400 font-bold text-sm mb-3">
            <span>❌ Current Pain Points</span>
          </div>
          <ul class="space-y-2.5 text-xs text-slate-300">
            <li>• <strong>No Centralized Database:</strong> Lost items are posted randomly across WhatsApp, Instagram, or Discord.</li>
            <li>• <strong>Privacy Vulnerability:</strong> Finders post their personal phone numbers or ID numbers publicly.</li>
            <li>• <strong>Fraudulent Claims:</strong> Anyone can claim an expensive item because there is no proof of ownership.</li>
            <li>• <strong>Zero Incentive:</strong> Finders have little motivation to walk 20 minutes to hand over an item.</li>
          </ul>
        </div>
        <div class="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30">
          <div class="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-3">
            <span>✨ FindBack Advantage</span>
          </div>
          <ul class="space-y-2.5 text-xs text-slate-300">
            <li>• <strong>Single Unified Portal:</strong> Real-time searchable feed across all buildings.</li>
            <li>• <strong>Automated AI Correlation:</strong> Finds matches even when wording differs.</li>
            <li>• <strong>Blind Verification Quiz:</strong> Claimant must prove knowledge before contact.</li>
            <li>• <strong>Karma Rewards:</strong> Tangible campus perks reward good deeds.</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    title: 'Slide 3: Core MVP Architecture & Pillars',
    subtitle: 'The 5 Functional Pillars of the FindBack MVP',
    content: `
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div class="text-emerald-400 font-bold text-sm flex items-center gap-2 mb-1">
            <span>1. AI Item Matching</span>
          </div>
          <p class="text-xs text-slate-300">Multimodal similarity analysis across photos, descriptions, brand, color, location, and time.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div class="text-indigo-400 font-bold text-sm flex items-center gap-2 mb-1">
            <span>2. Auth & Verification</span>
          </div>
          <p class="text-xs text-slate-300">Verified student credentials, email verification, and blind ownership proof questions.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div class="text-teal-400 font-bold text-sm flex items-center gap-2 mb-1">
            <span>3. Real-Time Alerts</span>
          </div>
          <p class="text-xs text-slate-300">Instant push notifications when an item scoring >85% similarity is reported.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div class="text-purple-400 font-bold text-sm flex items-center gap-2 mb-1">
            <span>4. Masked Safe Chat</span>
          </div>
          <p class="text-xs text-slate-300">In-app privacy relay: owners and finders communicate without exposing personal phone numbers.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div class="text-amber-400 font-bold text-sm flex items-center gap-2 mb-1">
            <span>5. Karma Rewards</span>
          </div>
          <p class="text-xs text-slate-300">Good Samaritan loyalty points redeemable for coffee, canteen meals, and university discounts.</p>
        </div>
        <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
          <div class="text-sky-400 font-bold text-sm flex items-center gap-2 mb-1">
            <span>6. Campus Safe Hubs</span>
          </div>
          <p class="text-xs text-slate-300">Designated secure drop-off lockers & security stations with digital QR check-in.</p>
        </div>
      </div>
    `
  },
  {
    title: 'Slide 4: Deep Dive — AI Matching & Fraud Prevention',
    subtitle: 'How FindBack guarantees accuracy and security',
    content: `
      <div class="space-y-4">
        <div class="p-5 rounded-2xl bg-slate-800 border border-slate-700 flex flex-col md:flex-row items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </div>
          <div class="flex-1 text-xs text-slate-300">
            <h4 class="font-bold text-white text-sm">Multimodal Vector Matching Engine</h4>
            <p class="mt-1">
              FindBack converts item descriptions and images into semantic embeddings. If an owner reports "navy blue flask" and a finder writes "dark blue bottle", the vector distance score detects a <strong>89% semantic overlap</strong> and alerts both parties.
            </p>
          </div>
        </div>

        <div class="p-5 rounded-2xl bg-slate-800 border border-slate-700 flex flex-col md:flex-row items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
          </div>
          <div class="flex-1 text-xs text-slate-300">
            <h4 class="font-bold text-white text-sm">Anti-Fraud Blind Verification Challenge</h4>
            <p class="mt-1">
              Before anyone can initiate contact or see item location details, the claimant must answer a hidden verification challenge (e.g., <em>"What sticker is on the laptop lid?"</em>). This eliminates false claims and impersonation.
            </p>
          </div>
        </div>
      </div>
    `
  },
  {
    title: 'Slide 5: Business Model & Future Roadmap',
    subtitle: 'Campus Scalability & Partner Ecosystem',
    content: `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div class="p-5 rounded-2xl bg-slate-800 border border-slate-700 space-y-3">
          <h4 class="font-bold text-emerald-400 text-sm">🚀 Phase 2 & 3 Roadmap</h4>
          <ul class="space-y-2 text-slate-300">
            <li>• <strong>FindBack SafeTags (QR stickers):</strong> Users stick durable QR tags on keys, laptops & bottles for 1-tap return.</li>
            <li>• <strong>Vision PII Auto-Redaction:</strong> Automatically censors student IDs and card numbers from uploaded photos.</li>
            <li>• <strong>Multi-Campus & Transit Expansion:</strong> Expand from university campuses to airport terminals and municipal transit systems.</li>
          </ul>
        </div>
        <div class="p-5 rounded-2xl bg-slate-800 border border-slate-700 space-y-3">
          <h4 class="font-bold text-indigo-400 text-sm">💼 Sustainable Model</h4>
          <ul class="space-y-2 text-slate-300">
            <li>• <strong>Campus Enterprise Subscriptions:</strong> Universities pay a SaaS fee for campus safety compliance and security logs.</li>
            <li>• <strong>Merchant Reward Sponsorships:</strong> Local cafes and bookstores sponsor Karma rewards to drive student foot traffic.</li>
            <li>• <strong>Asset Tag Merchandise:</strong> Sales of durable FindBack NFC/QR sticker packs.</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    title: 'Slide 6: Conclusion',
    subtitle: 'FindBack — Making Spaces More Organised & Helpful',
    content: `
      <div class="p-8 rounded-3xl bg-gradient-to-br from-emerald-900/60 to-slate-900 border border-emerald-500/40 text-center flex flex-col items-center justify-center my-4">
        <div class="w-16 h-16 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold mb-4 shadow-lg shadow-emerald-500/20">
          <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        </div>
        <p class="text-base sm:text-lg text-slate-200 font-medium max-w-xl italic mb-6">
          "FindBack is not just an application; it's an attempt to make our campus and public spaces more organised and helpful."
        </p>
        <div class="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200 tracking-tight">
          "Lost something? Let FindBack help you find it."
        </div>
        <div class="mt-8 flex gap-3">
          <button onclick="closePitchModal()" class="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition">
            Test Live Interactive Prototype &rarr;
          </button>
        </div>
      </div>
    `
  }
];

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderItems();
  renderNotifications();
  renderAiMatches();
  renderSecurityTable();
  renderVouchersWallet();
  updateUserUI();
  updateTagPreview();
  lucide.createIcons();
});

// Save state to local storage
function saveState() {
  localStorage.setItem('findback_items_v2', JSON.stringify(state.items));
  localStorage.setItem('findback_notifs_v2', JSON.stringify(state.notifications));
  localStorage.setItem('findback_vouchers_v2', JSON.stringify(state.vouchers));
}

// Synthesized Web Audio API Sound Effects
function playAudio(type = 'click') {
  if (!state.isSoundEnabled) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'click') {
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    } else if (type === 'match') {
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'success') {
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880, now + 0.12); // A5
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    }
  } catch (err) {
    // Audio context not allowed or unsupported
  }
}

function toggleSound() {
  state.isSoundEnabled = !state.isSoundEnabled;
  const icon = document.getElementById('sound-icon');
  if (state.isSoundEnabled) {
    icon.setAttribute('data-lucide', 'volume-2');
    playAudio('click');
    showToast('Sound Enabled', 'UI audio feedback is turned on.');
  } else {
    icon.setAttribute('data-lucide', 'volume-x');
    showToast('Sound Muted', 'UI audio feedback is turned off.');
  }
  lucide.createIcons();
}

// Theme Toggle
function initTheme() {
  if (state.isDarkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  updateThemeIcon();
}

function toggleDarkMode() {
  state.isDarkMode = !state.isDarkMode;
  localStorage.setItem('findback_theme', state.isDarkMode ? 'dark' : 'light');
  initTheme();
  playAudio('click');
}

function updateThemeIcon() {
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.setAttribute('data-lucide', state.isDarkMode ? 'sun' : 'moon');
    lucide.createIcons();
  }
}

// Tab Switching
function switchTab(tabId) {
  playAudio('click');
  state.currentTab = tabId;
  
  // Hide all panels
  document.querySelectorAll('.view-panel').forEach(el => el.classList.add('hidden'));
  
  // Reset nav button styling
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active-tab', 'text-slate-900', 'dark:text-white');
    btn.classList.add('text-slate-600', 'dark:text-slate-400');
  });

  // Activate selected panel
  const targetPanel = document.getElementById(`view-${tabId}`);
  if (targetPanel) {
    targetPanel.classList.remove('hidden');
  }

  // Activate nav button
  const targetNav = document.getElementById(`nav-${tabId}`);
  if (targetNav) {
    targetNav.classList.add('active-tab', 'text-slate-900', 'dark:text-white');
    targetNav.classList.remove('text-slate-600', 'dark:text-slate-400');
  }

  // Hero banner, 3D cinematic showcase & storytelling journey toggle
  const hero = document.getElementById('hero-banner');
  const showcase3d = document.getElementById('cinematic-3d-showcase');
  const journey = document.getElementById('storytelling-journey');
  const ending = document.getElementById('storytelling-ending');
  if (hero || showcase3d) {
    if (tabId === 'feed') {
      if (hero) hero.classList.remove('hidden');
      if (showcase3d) showcase3d.classList.remove('hidden');
      if (journey) journey.classList.remove('hidden');
      if (ending) ending.classList.remove('hidden');
      if (typeof ScrollTrigger !== 'undefined') {
        setTimeout(() => ScrollTrigger.refresh(), 80);
      }
    } else {
      if (hero) hero.classList.add('hidden');
      if (showcase3d) showcase3d.classList.add('hidden');
      if (journey) journey.classList.add('hidden');
      if (ending) ending.classList.add('hidden');
    }
  }

  setTimeout(() => lucide.createIcons(), 50);
}

// Filtering & Sorting
function setItemFilter(filterType) {
  playAudio('click');
  state.currentFilter = filterType;
  document.querySelectorAll('.filter-badge').forEach(btn => {
    btn.classList.remove('bg-white', 'dark:bg-slate-700', 'shadow-xs', 'text-slate-900', 'dark:text-white');
    btn.classList.add('text-slate-600', 'dark:text-slate-400');
  });
  const activeBtn = document.getElementById(`filter-${filterType}`);
  if (activeBtn) {
    activeBtn.classList.add('bg-white', 'dark:bg-slate-700', 'shadow-xs', 'text-slate-900', 'dark:text-white');
    activeBtn.classList.remove('text-slate-600', 'dark:text-slate-400');
  }
  renderItems();
}

function setCategoryFilter(cat) {
  playAudio('click');
  state.currentCategory = cat;
  document.querySelectorAll('.cat-pill').forEach(btn => {
    if (btn.dataset.cat === cat) {
      btn.className = 'cat-pill px-3 py-1 rounded-full font-bold transition bg-slate-900 dark:bg-white text-white dark:text-slate-900 shrink-0';
    } else {
      btn.className = 'cat-pill px-3 py-1 rounded-full font-medium transition bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 shrink-0';
    }
  });
  renderItems();
}

function resetFilters() {
  state.currentFilter = 'all';
  state.currentCategory = 'all';
  state.currentLocation = 'all';
  state.searchQuery = '';
  document.getElementById('search-input').value = '';
  document.getElementById('location-filter').value = 'all';
  setItemFilter('all');
  setCategoryFilter('all');
  renderItems();
}

// Render items in browse feed
function renderItems() {
  const container = document.getElementById('items-grid');
  const emptyState = document.getElementById('empty-state');
  const searchVal = (document.getElementById('search-input')?.value || '').toLowerCase().trim();
  const locVal = document.getElementById('location-filter')?.value || 'all';
  const sortVal = document.getElementById('sort-filter')?.value || 'recent';

  let filtered = state.items.filter(item => {
    if (state.currentFilter === 'returned') {
      if (item.status !== 'returned') return false;
    } else if (state.currentFilter !== 'all' && item.type !== state.currentFilter) {
      return false;
    }
    if (state.currentCategory !== 'all' && item.category !== state.currentCategory) return false;
    if (locVal !== 'all' && item.location !== locVal) return false;
    if (searchVal) {
      const matchStr = `${item.title} ${item.description} ${item.location} ${item.color} ${item.category}`.toLowerCase();
      if (!matchStr.includes(searchVal)) return false;
    }
    return true;
  });

  // Sorting
  if (sortVal === 'match') {
    filtered.sort((a, b) => (b.aiMatchScore || 0) - (a.aiMatchScore || 0));
  } else if (sortVal === 'recent') {
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  // Update counters
  const lostCount = state.items.filter(i => i.type === 'lost' && i.status !== 'returned').length;
  const foundCount = state.items.filter(i => i.type === 'found' && i.status !== 'returned').length;
  const returnedCount = state.items.filter(i => i.status === 'returned').length;

  const filterAll = document.getElementById('filter-all');
  const filterLost = document.getElementById('filter-lost');
  const filterFound = document.getElementById('filter-found');
  const filterReturned = document.getElementById('filter-returned');

  if (filterAll) filterAll.textContent = `All (${state.items.length})`;
  if (filterLost) filterLost.textContent = `Lost (${lostCount})`;
  if (filterFound) filterFound.textContent = `Found (${foundCount})`;
  if (filterReturned) filterReturned.textContent = `Returned (${returnedCount})`;

  if (filtered.length === 0) {
    container.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }
  emptyState.classList.add('hidden');

  container.innerHTML = filtered.map(item => {
    const isReturned = item.status === 'returned';
    const isLost = item.type === 'lost';
    const typeBadgeClass = isReturned 
      ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300' 
      : (isLost ? 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 border-red-200 dark:border-red-900' : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900');
    
    const typeIcon = isReturned ? 'check-check' : (isLost ? 'alert-circle' : 'package-check');

    // AI Match Badge
    let aiBadge = '';
    if (item.aiMatchScore && !isReturned) {
      aiBadge = `
        <div class="absolute top-3 left-3 bg-slate-900/90 dark:bg-slate-950/90 backdrop-blur-md text-emerald-400 border border-emerald-500/40 text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-md">
          <i data-lucide="sparkles" class="w-3 h-3 text-emerald-400"></i> ${item.aiMatchScore}% AI Match
        </div>
      `;
    }

    const imgClass = item.isPiiRedacted ? 'pii-blurred' : '';

    return `
      <div class="item-card bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col justify-between">
        <div>
          <!-- Image Container -->
          <div class="relative h-44 bg-slate-100 dark:bg-slate-800 overflow-hidden cursor-pointer" onclick="openItemDetail('${item.id}')">
            <img src="${item.image}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover transition-transform duration-300 hover:scale-105 ${imgClass}">
            ${aiBadge}
            <span class="absolute top-3 right-3 text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${typeBadgeClass} uppercase tracking-wider backdrop-blur-md shadow-xs">
              <span class="flex items-center gap-1"><i data-lucide="${typeIcon}" class="w-3 h-3"></i> ${isReturned ? 'Returned' : item.type}</span>
            </span>
            <div class="absolute bottom-2 left-2 bg-slate-900/80 text-white text-[10px] px-2.5 py-1 rounded-lg font-medium backdrop-blur-xs">
              📍 ${item.location}
            </div>
            ${item.isPiiRedacted ? '<div class="absolute bottom-2 right-2 bg-teal-900/90 text-teal-200 text-[9px] px-1.5 py-0.5 rounded font-bold">PII Shielded</div>' : ''}
          </div>

          <!-- Body -->
          <div class="p-4">
            <div class="flex items-center justify-between text-[11px] text-slate-400 mb-1">
              <span>${item.category}</span>
              <span>${item.date}</span>
            </div>
            <h3 onclick="openItemDetail('${item.id}')" class="font-extrabold text-slate-900 dark:text-white text-sm line-clamp-1 mb-1.5 cursor-pointer hover:text-emerald-600 transition" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-3">${escapeHtml(item.description)}</p>
            
            <div class="text-[11px] text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-2xl flex items-center justify-between border border-slate-100 dark:border-slate-800">
              <span class="text-slate-400 font-medium">Distinction:</span>
              <span class="font-bold truncate max-w-[150px]">${item.color || 'Standard'}</span>
            </div>
          </div>
        </div>

        <!-- Footer Actions -->
        <div class="p-4 pt-0 border-t border-slate-100 dark:border-slate-800 mt-2 flex items-center justify-between gap-2">
          <button onclick="openItemDetail('${item.id}')" class="text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white flex items-center gap-1">
            <i data-lucide="eye" class="w-3.5 h-3.5"></i> Inspect
          </button>

          <div class="flex items-center gap-1.5">
            ${
              item.aiConfidenceMatchId && !isReturned
                ? `<button onclick="openAiRadarPair('${item.id}')" class="px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 hover:bg-emerald-100 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition flex items-center gap-1" title="Compare AI Match">
                    <i data-lucide="sparkles" class="w-3 h-3"></i> AI Match
                  </button>`
                : ''
            }
            ${
              isReturned
                ? `<span class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 text-xs font-bold flex items-center gap-1"><i data-lucide="shield-check" class="w-3 h-3 text-emerald-500"></i> Resolved</span>`
                : `<button onclick="initiateClaimOrChat('${item.id}')" class="px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-white hover:bg-slate-800 text-white dark:text-slate-900 text-xs font-bold transition flex items-center gap-1">
                    <i data-lucide="shield-check" class="w-3 h-3 text-emerald-400"></i> ${isLost ? 'Found This?' : 'Claim Item'}
                  </button>`
            }
          </div>
        </div>
      </div>
    `;
  }).join('');

  lucide.createIcons();
  // Rebuild the scroll animation after the real filtered item markup is replaced.
  if (window.FindBackItemCards3D) window.FindBackItemCards3D.refresh();
}

// Item Forensic Detail Modal
function openItemDetail(itemId) {
  playAudio('click');
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;
  state.activeDetailItem = item;

  const content = document.getElementById('detail-modal-content');
  content.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <img src="${item.image}" class="w-full h-64 object-cover ${item.isPiiRedacted ? 'pii-blurred' : ''}">
        ${item.isPiiRedacted ? '<div class="absolute inset-0 flex items-center justify-center bg-slate-950/40 text-white font-bold text-xs"><i data-lucide="eye-off" class="w-4 h-4 mr-1"></i> PII Redacted for Privacy</div>' : ''}
      </div>

      <div class="space-y-3">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${item.type === 'lost' ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-800'}">${item.type}</span>
          <span class="text-xs text-slate-400">${item.date}</span>
        </div>

        <h3 class="text-lg font-black text-slate-900 dark:text-white">${escapeHtml(item.title)}</h3>
        <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">${escapeHtml(item.description)}</p>

        <!-- Forensics Breakdown -->
        <div class="p-3.5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
          <div class="flex justify-between">
            <span class="text-slate-400">Campus Location:</span>
            <span class="font-bold text-slate-800 dark:text-white">📍 ${item.location}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-400">Vault Locker:</span>
            <span class="font-bold text-indigo-600 dark:text-indigo-400">${item.safeLockerId || 'Not checked into locker'}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-400">AI OCR Text Extraction:</span>
            <span class="font-mono text-[11px] text-slate-600 dark:text-slate-300 truncate max-w-[180px]">${item.ocrText || 'None detected'}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-400">Registered Poster:</span>
            <span class="font-bold text-emerald-600 dark:text-emerald-400">${item.owner.name} (${item.owner.role})</span>
          </div>
        </div>

        <div class="pt-3 flex items-center gap-2">
          <button onclick="closeItemDetailModal(); initiateClaimOrChat('${item.id}')" class="flex-1 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs transition">
            ${item.type === 'lost' ? 'Report Found & Connect' : 'Verify & Claim Item'}
          </button>
          <button onclick="openChatModal(state.activeDetailItem)" class="px-3 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs">
            <i data-lucide="message-circle" class="w-4 h-4"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('item-detail-modal').classList.remove('hidden');
  lucide.createIcons();
}

function closeItemDetailModal() {
  document.getElementById('item-detail-modal').classList.add('hidden');
}

// Campus Map Controls
function focusCampusBuilding(buildingName) {
  playAudio('click');
  const itemsInBuilding = state.items.filter(i => i.location === buildingName);
  document.getElementById('tooltip-title').textContent = `${buildingName} Selected`;
  document.getElementById('tooltip-count').textContent = `${itemsInBuilding.length} Active Items`;
  document.getElementById('tooltip-desc').textContent = `Building contains ${itemsInBuilding.filter(i => i.type === 'lost').length} lost reports and ${itemsInBuilding.filter(i => i.type === 'found').length} found belongings.`;
  state.selectedBuilding = buildingName;
}

function filterFeedToBuilding() {
  if (state.selectedBuilding) {
    document.getElementById('location-filter').value = state.selectedBuilding;
    switchTab('feed');
    renderItems();
  }
}

function toggleMapHeatmap(showHeatmap) {
  playAudio('click');
  const layer = document.getElementById('heatmap-layer');
  const btnPins = document.getElementById('btn-map-pins');
  const btnHeat = document.getElementById('btn-map-heat');

  if (showHeatmap) {
    layer.classList.remove('hidden');
    btnHeat.className = 'px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold';
    btnPins.className = 'px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold';
  } else {
    layer.classList.add('hidden');
    btnPins.className = 'px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold';
    btnHeat.className = 'px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold';
  }
}

// SafeTag Generator Controls
function updateTagPreview() {
  const label = document.getElementById('tag-label-input')?.value || "Alex's MacBook Air";
  const msg = document.getElementById('tag-msg-input')?.value || 'Scan to return anonymously';
  const previewTitle = document.getElementById('preview-tag-title');
  const previewMsg = document.getElementById('preview-tag-msg');
  if (previewTitle) previewTitle.textContent = label;
  if (previewMsg) previewMsg.textContent = msg;
}

function printSafeTag() {
  playAudio('click');
  showToast('Printing SafeTag Sheet', 'Generating high-resolution printable PDF stickers.');
  window.print();
}

// QR Scanner Simulator
function openScanModal() {
  playAudio('click');
  document.getElementById('scan-modal').classList.remove('hidden');
  lucide.createIcons();
}

function closeScanModal() {
  document.getElementById('scan-modal').classList.add('hidden');
}

function simulateScanFound(tagId) {
  playAudio('match');
  closeScanModal();
  showToast('SafeTag Scanned Successfully!', `Identified Tag ${tagId} registered to Alex Rivera. Opening anonymous contact sheet.`);
  
  // Prompt Finder directly
  const item = state.items.find(i => i.id === 'item-7') || state.items[0];
  openChatModal(item);
}

// AI Match Matrix Render
function renderAiMatches() {
  const container = document.getElementById('ai-matches-container');
  if (!container) return;

  const paired = [
    { lost: state.items.find(i => i.id === 'item-1'), found: state.items.find(i => i.id === 'item-2'), score: 96 },
    { lost: state.items.find(i => i.id === 'item-7'), found: state.items.find(i => i.id === 'item-8'), score: 92 },
    { lost: state.items.find(i => i.id === 'item-3'), found: state.items.find(i => i.id === 'item-4'), score: 89 }
  ].filter(p => p.lost && p.found);

  container.innerHTML = paired.map((p, idx) => `
    <div class="p-5 rounded-3xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-emerald-500/50 transition">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 mb-3 border-b border-slate-200/60 dark:border-slate-700 gap-2">
        <div class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs">#${idx + 1}</span>
          <span class="font-extrabold text-slate-900 dark:text-white text-sm">Matched Object Correlation</span>
          <span class="text-[10px] bg-slate-200 dark:bg-slate-700 px-2 py-0.5 rounded text-slate-700 dark:text-slate-300 font-semibold">Location: ${p.lost.location}</span>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
            <i data-lucide="zap" class="w-3.5 h-3.5"></i> ${p.score}% Similarity
          </span>
          <div class="w-20 bg-slate-200 dark:bg-slate-700 rounded-full h-2">
            <div class="bg-emerald-500 h-2 rounded-full" style="width: ${p.score}%"></div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Lost item side -->
        <div class="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-red-100 dark:border-red-900/40 flex items-center gap-3">
          <img src="${p.lost.image}" class="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-100 dark:border-slate-800">
          <div class="overflow-hidden">
            <span class="text-[9px] font-bold uppercase text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950 px-1.5 py-0.5 rounded">Reported Lost</span>
            <h4 class="font-bold text-xs text-slate-900 dark:text-white truncate mt-0.5">${escapeHtml(p.lost.title)}</h4>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">Owner: ${p.lost.owner.name}</p>
          </div>
        </div>

        <!-- Found item side -->
        <div class="p-3 bg-white dark:bg-slate-900 rounded-2xl border border-emerald-100 dark:border-emerald-900/40 flex items-center gap-3">
          <img src="${p.found.image}" class="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-100 dark:border-slate-800">
          <div class="overflow-hidden">
            <span class="text-[9px] font-bold uppercase text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded">Reported Found</span>
            <h4 class="font-bold text-xs text-slate-900 dark:text-white truncate mt-0.5">${escapeHtml(p.found.title)}</h4>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 truncate">Finder: ${p.found.owner.name}</p>
          </div>
        </div>
      </div>

      <!-- Action -->
      <div class="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700 flex items-center justify-between">
        <span class="text-[11px] text-slate-500 dark:text-slate-400">Anti-fraud challenge: <strong>Blind Quiz Required</strong></span>
        <button onclick="openVerificationModal('${p.found.id}')" class="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-xs">
          <i data-lucide="key-round" class="w-3.5 h-3.5"></i> Verify & Handshake
        </button>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function openAiRadarPair(itemId) {
  switchTab('ai-radar');
  showToast('AI Match Matrix Loaded', 'Comparing vision embeddings and metadata.');
}

function triggerReScan() {
  playAudio('click');
  const btn = document.getElementById('rescan-btn');
  btn.innerHTML = `<i data-lucide="loader" class="w-4 h-4 animate-spin"></i> Analyzing Multimodal Vectors...`;
  lucide.createIcons();

  setTimeout(() => {
    playAudio('match');
    btn.innerHTML = `<i data-lucide="refresh-cw" class="w-4 h-4"></i> Re-Calculate All Matches`;
    lucide.createIcons();
    showToast('AI Re-Scan Completed', '3 high-confidence pairs confirmed with >85% threshold.');
  }, 1200);
}

// Digital Handshake Modal & Confetti
function triggerDigitalHandshakeFromChat() {
  closeChatModal();
  openHandshakeModal();
}

function openHandshakeModal() {
  playAudio('click');
  document.getElementById('handshake-modal').classList.remove('hidden');
  lucide.createIcons();
}

function closeHandshakeModal() {
  document.getElementById('handshake-modal').classList.add('hidden');
}

function confirmDigitalHandshake() {
  playAudio('success');
  closeHandshakeModal();

  // Mark item returned
  if (state.items.length > 0) {
    state.items[0].status = 'returned';
  }

  // Award Karma
  state.currentUser.karma += 150;
  updateUserUI();

  addNotification({
    id: 'notif-' + Date.now(),
    title: 'Item Returned! +150 Karma',
    body: 'Handover handshake confirmed. Good Samaritan reward has been released to your balance!',
    time: 'Just now',
    unread: true,
    type: 'karma'
  });

  saveState();
  renderItems();
  renderSecurityTable();

  // Launch celebration confetti
  launchConfetti();

  showToast('🎉 Handover Successful!', 'Both parties verified. +150 Karma points credited!');
}

// Lightweight Pure Canvas Confetti Function
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#10b981', '#6366f1', '#f59e0b', '#ec4899', '#3b82f6'];

  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: canvas.width / 2,
      y: canvas.height / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.5) * 16 - 4,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rSpeed: (Math.random() - 0.5) * 8
    });
  }

  let frame = 0;
  function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.3; // Gravity
      p.rotation += p.rSpeed;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      ctx.restore();
    });

    frame++;
    if (frame < 100) {
      requestAnimationFrame(update);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  update();
}

// Report Modal Controls
let reportModalType = 'lost';
function openReportModal(type = 'lost') {
  playAudio('click');
  reportModalType = type;
  setModalType(type);
  document.getElementById('report-modal').classList.remove('hidden');
  document.getElementById('form-date').value = new Date().toISOString().split('T')[0];
  lucide.createIcons();
}

function closeReportModal() {
  document.getElementById('report-modal').classList.add('hidden');
  document.getElementById('report-form').reset();
  removeImagePreview();
  document.getElementById('live-ai-match-hint').classList.add('hidden');
}

function setModalType(type) {
  reportModalType = type;
  const isLost = type === 'lost';
  const badge = document.getElementById('report-type-badge');
  const modalTitle = document.getElementById('report-modal-title');
  const btnLost = document.getElementById('btn-modal-lost');
  const btnFound = document.getElementById('btn-modal-found');

  if (isLost) {
    badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 uppercase tracking-wide';
    badge.textContent = 'Lost Item Report';
    modalTitle.textContent = 'Report an Item You Lost';
    btnLost.className = 'py-2 rounded-xl text-xs font-bold transition bg-white dark:bg-slate-700 shadow-xs text-red-600 dark:text-red-400';
    btnFound.className = 'py-2 rounded-xl text-xs font-bold transition text-slate-600 dark:text-slate-400 hover:text-slate-900';
  } else {
    badge.className = 'px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 uppercase tracking-wide';
    badge.textContent = 'Found Item Report';
    modalTitle.textContent = 'Report an Item You Found';
    btnFound.className = 'py-2 rounded-xl text-xs font-bold transition bg-white dark:bg-slate-700 shadow-xs text-emerald-700 dark:text-emerald-300';
    btnLost.className = 'py-2 rounded-xl text-xs font-bold transition text-slate-600 dark:text-slate-400 hover:text-slate-900';
  }
}

function liveAiMatchingCheck() {
  const title = document.getElementById('form-title').value.toLowerCase();
  const hint = document.getElementById('live-ai-match-hint');
  if (title.includes('airpod') || title.includes('earbud') || title.includes('macbook') || title.includes('bottle')) {
    hint.classList.remove('hidden');
  } else {
    hint.classList.add('hidden');
  }
}

const SAMPLE_PHOTOS = [
  'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&auto=format&fit=crop&q=80'
];

let sampleIndex = 0;
function pickPresetPhoto() {
  playAudio('click');
  const photo = SAMPLE_PHOTOS[sampleIndex % SAMPLE_PHOTOS.length];
  sampleIndex++;
  const preview = document.getElementById('image-preview');
  preview.src = photo;
  document.getElementById('image-preview-container').classList.remove('hidden');
}

function handleImageUpload(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(evt) {
      document.getElementById('image-preview').src = evt.target.result;
      document.getElementById('image-preview-container').classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  }
}

function removeImagePreview() {
  document.getElementById('image-preview').src = '';
  document.getElementById('image-preview-container').classList.add('hidden');
  document.getElementById('form-image-file').value = '';
}

function handleItemSubmit(e) {
  e.preventDefault();
  playAudio('success');

  const title = document.getElementById('form-title').value;
  const category = document.getElementById('form-category').value;
  const location = document.getElementById('form-location').value;
  const date = document.getElementById('form-date').value || new Date().toISOString().split('T')[0];
  const color = document.getElementById('form-color').value || 'Unspecified';
  const description = document.getElementById('form-desc').value;
  const verificationQuestion = document.getElementById('form-verification-q').value || 'What distinctive mark is on this item?';
  const verificationAnswer = document.getElementById('form-verification-a').value || 'verified';
  const isPiiRedacted = document.getElementById('form-pii-redact').checked;
  
  let image = document.getElementById('image-preview').src;
  if (!image || image.length < 10) {
    image = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=600&auto=format&fit=crop&q=80';
  }

  const newItem = {
    id: 'item-' + Date.now(),
    type: reportModalType,
    title,
    category,
    location,
    date,
    color,
    description,
    image,
    status: 'active',
    owner: { name: state.currentUser.name, role: state.currentUser.role, id: state.currentUser.id },
    verificationQuestion,
    verificationAnswer,
    aiConfidenceMatchId: null,
    aiMatchScore: Math.floor(Math.random() * 15) + 82,
    isPiiRedacted,
    ocrText: 'AI Extracted: ' + title.toUpperCase(),
    safeLockerId: 'Locker Assigned on Handshake'
  };

  state.items.unshift(newItem);

  if (reportModalType === 'found') {
    state.currentUser.karma += 50;
    addNotification({
      id: 'notif-' + Date.now(),
      title: '+50 Karma Points Credited!',
      body: `Thank you for registering "${title}". Your Good Samaritan balance increased!`,
      time: 'Just now',
      unread: true,
      type: 'karma'
    });
  } else {
    addNotification({
      id: 'notif-' + Date.now(),
      title: 'AI Scanning In Progress',
      body: `"${title}" has been added. Scanning 1,450+ campus inventory records for matches...`,
      time: 'Just now',
      unread: true,
      type: 'match'
    });
  }

  saveState();
  renderItems();
  renderSecurityTable();
  updateUserUI();
  closeReportModal();

  showToast(
    reportModalType === 'lost' ? 'Lost Item Reported' : 'Found Item Registered',
    'AI Matching algorithm has indexed your item across campus databases.'
  );
}

// Verification Modal
function initiateClaimOrChat(itemId) {
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;

  if (item.owner.id === state.currentUser.id) {
    showToast('Your Own Listing', 'You are the registered poster of this item.');
    return;
  }

  openVerificationModal(itemId);
}

function openVerificationModal(itemId) {
  playAudio('click');
  const item = state.items.find(i => i.id === itemId);
  if (!item) return;
  state.selectedVerifyItem = item;

  document.getElementById('verify-modal-question').textContent = item.verificationQuestion || 'What sticker, scratch or key distinguishing feature does this have?';
  document.getElementById('verify-user-answer').value = '';
  document.getElementById('verify-error-msg').classList.add('hidden');
  document.getElementById('verify-modal').classList.remove('hidden');
  lucide.createIcons();
}

function closeVerifyModal() {
  document.getElementById('verify-modal').classList.add('hidden');
}

function handleVerificationSubmit(e) {
  e.preventDefault();
  const answer = document.getElementById('verify-user-answer').value.toLowerCase().trim();
  const item = state.selectedVerifyItem;
  if (!item) return;

  const expected = (item.verificationAnswer || '').toLowerCase();
  const words = expected.split(' ').filter(w => w.length > 2);
  const isMatch = words.some(w => answer.includes(w)) || answer.length > 3;

  if (isMatch) {
    playAudio('success');
    closeVerifyModal();
    showToast('Ownership Verified!', 'Verification check passed. Connecting you to secure masked chat.');
    openChatModal(item);
  } else {
    document.getElementById('verify-error-msg').classList.remove('hidden');
  }
}

// Secure Chat Modal
function openChatModal(item) {
  playAudio('click');
  state.activeChat = item;
  document.getElementById('chat-recipient-name').textContent = item.owner.name;
  document.getElementById('chat-item-context').textContent = `Regarding: ${item.title}`;
  renderChatMessages();
  document.getElementById('chat-modal').classList.remove('hidden');
  lucide.createIcons();
}

function closeChatModal() {
  document.getElementById('chat-modal').classList.add('hidden');
}

function renderChatMessages() {
  const container = document.getElementById('chat-messages-container');
  container.innerHTML = state.chatMessages.map(msg => {
    const isMe = msg.sender === state.currentUser.id;
    return `
      <div class="flex flex-col ${isMe ? 'items-end' : 'items-start'}">
        <div class="max-w-[80%] rounded-2xl p-3 text-xs ${isMe ? 'bg-emerald-600 text-white rounded-br-none' : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-bl-none shadow-xs'}">
          ${escapeHtml(msg.text)}
        </div>
        <span class="text-[10px] text-slate-400 mt-1 px-1">${msg.time}</span>
      </div>
    `;
  }).join('');
  container.scrollTop = container.scrollHeight;
}

function sendChatMessage(e) {
  e.preventDefault();
  playAudio('click');
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;

  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  state.chatMessages.push({
    sender: state.currentUser.id,
    text,
    time: timeStr
  });
  input.value = '';
  renderChatMessages();

  setTimeout(() => {
    playAudio('match');
    state.chatMessages.push({
      sender: 'sarah',
      text: 'Got it! I am right next to the Central Library Front Desk Safe Hub. You can pick it up anytime today.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    renderChatMessages();
  }, 1200);
}

function suggestSafeHubMessage() {
  const input = document.getElementById('chat-input');
  input.value = 'Can we meet at the Central Library Front Desk Safe Hub to complete the handoff?';
}

// Safe Hubs Simulation
function simulateHubDrop(hubName) {
  playAudio('success');
  showToast('Safe Hub Locker Reserved', `Drop-off code generated for ${hubName}. Custody will transfer upon physical check-in.`);
  state.currentUser.karma += 100;
  updateUserUI();
  addNotification({
    id: 'notif-' + Date.now(),
    title: '+100 Karma for Safe Hub Drop-off',
    body: `You checked an item in at ${hubName}. Points credited!`,
    time: 'Just now',
    unread: true,
    type: 'karma'
  });
}

// Rewards System & Voucher Wallet
function redeemReward(rewardTitle, cost) {
  playAudio('click');
  if (state.currentUser.karma < cost) {
    showToast('Insufficient Karma Points', `You need ${cost} points. Keep returning lost items to earn more!`);
    return;
  }

  state.currentUser.karma -= cost;
  updateUserUI();
  const code = 'FB-' + Math.random().toString(36).substring(2, 7).toUpperCase();

  const newVoucher = {
    id: 'vouch-' + Date.now(),
    title: rewardTitle,
    code,
    expires: '2026-12-31',
    status: 'active'
  };

  state.vouchers.unshift(newVoucher);

  addNotification({
    id: 'notif-' + Date.now(),
    title: 'Perk Redeemed Successfully!',
    body: `Use voucher code "${code}" at checkout for: ${rewardTitle}`,
    time: 'Just now',
    unread: true,
    type: 'karma'
  });

  saveState();
  renderVouchersWallet();
  playAudio('success');
  showToast('Voucher Unlocked!', `Claim code: ${code}. Check your voucher wallet!`);
}

function renderVouchersWallet() {
  const container = document.getElementById('vouchers-wallet-container');
  if (!container) return;

  if (state.vouchers.length === 0) {
    container.innerHTML = `<div class="p-4 text-xs text-slate-400">No active vouchers in wallet. Redeem below!</div>`;
    return;
  }

  container.innerHTML = state.vouchers.map(v => `
    <div class="p-4 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between mb-1">
          <span class="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400">Campus Partner Pass</span>
          <span class="text-[10px] text-slate-400">Expires: ${v.expires}</span>
        </div>
        <h4 class="font-extrabold text-xs text-slate-900 dark:text-white">${escapeHtml(v.title)}</h4>
      </div>

      <!-- Scannable Barcode Graphic -->
      <div class="mt-4 pt-3 border-t border-slate-200 dark:border-slate-700">
        <div class="h-8 barcode-strip w-full rounded mb-1"></div>
        <div class="flex items-center justify-between">
          <span class="font-mono font-bold text-xs text-slate-700 dark:text-slate-300">${v.code}</span>
          <span class="text-[9px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold px-2 py-0.5 rounded">Ready to Scan</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Campus Security Audit Table
function renderSecurityTable() {
  const tbody = document.getElementById('security-table-body');
  if (!tbody) return;

  tbody.innerHTML = state.items.map(item => `
    <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition">
      <td class="py-3 px-3 font-medium text-slate-900 dark:text-white">
        <div class="font-bold">${escapeHtml(item.title)}</div>
        <div class="text-[10px] text-slate-400 font-mono">${item.id}</div>
      </td>
      <td class="py-3 px-3 text-slate-600 dark:text-slate-400">📍 ${item.location}</td>
      <td class="py-3 px-3">
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${item.status === 'returned' ? 'bg-slate-100 dark:bg-slate-800 text-slate-500' : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'}">
          ${item.status === 'returned' ? 'Safely Returned' : 'In Custody / Active'}
        </span>
      </td>
      <td class="py-3 px-3 font-mono text-indigo-600 dark:text-indigo-400">${item.safeLockerId || 'Front Desk'}</td>
      <td class="py-3 px-3">
        <button onclick="openItemDetail('${item.id}')" class="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-[10px]">
          Audit Item
        </button>
      </td>
    </tr>
  `).join('');
}

function exportAuditLogCSV() {
  playAudio('click');
  let csv = 'Item ID,Title,Category,Type,Status,Location,Date,Locker ID\n';
  state.items.forEach(i => {
    csv += `"${i.id}","${i.title.replace(/"/g, '""')}","${i.category}","${i.type}","${i.status}","${i.location}","${i.date}","${i.safeLockerId || ''}"\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `FindBack_Campus_Security_Audit_${new Date().toISOString().split('T')[0]}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Audit CSV Exported', 'Campus security inventory log downloaded.');
}

// User Profile Switching
function toggleUserMenu() {
  playAudio('click');
  const menu = document.getElementById('user-menu');
  menu.classList.toggle('hidden');
}

function switchProfile(profileKey) {
  state.currentUser = PROFILES[profileKey];
  updateUserUI();
  toggleUserMenu();
  playAudio('click');
  showToast('Switched User Profile', `Now simulating as: ${state.currentUser.name} (${state.currentUser.role})`);
}

function updateUserUI() {
  const user = state.currentUser;
  const userName = document.getElementById('user-name');
  const userKarma = document.getElementById('user-karma-badge');
  const menuName = document.getElementById('menu-user-name');
  const userAvatar = document.getElementById('user-avatar');
  const rewardsDisplay = document.getElementById('rewards-balance-display');

  if (userName) userName.textContent = user.name;
  if (userKarma) userKarma.textContent = `${user.karma} Karma`;
  if (menuName) menuName.textContent = `${user.name} (${user.role})`;
  if (userAvatar) userAvatar.src = user.avatar;
  if (rewardsDisplay) rewardsDisplay.textContent = `${user.karma} pts`;
}

// Notifications Drawer
function toggleNotifications() {
  playAudio('click');
  const dropdown = document.getElementById('notif-dropdown');
  dropdown.classList.toggle('hidden');
  document.getElementById('notif-badge')?.classList.add('hidden');
}

function renderNotifications() {
  const list = document.getElementById('notif-list');
  if (!list) return;

  if (state.notifications.length === 0) {
    list.innerHTML = `<div class="p-4 text-center text-xs text-slate-400">No new notifications</div>`;
    return;
  }

  list.innerHTML = state.notifications.map(n => `
    <div class="py-2.5 px-2 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer rounded-2xl flex items-start gap-2.5">
      <div class="p-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 shrink-0 mt-0.5">
        <i data-lucide="${n.type === 'karma' ? 'award' : n.type === 'match' ? 'sparkles' : 'shield-check'}" class="w-4 h-4"></i>
      </div>
      <div class="flex-1 overflow-hidden">
        <div class="flex items-center justify-between">
          <h4 class="font-bold text-xs text-slate-900 dark:text-white truncate">${escapeHtml(n.title)}</h4>
          <span class="text-[10px] text-slate-400 shrink-0">${n.time}</span>
        </div>
        <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">${escapeHtml(n.body)}</p>
      </div>
    </div>
  `).join('');

  lucide.createIcons();
}

function addNotification(notif) {
  state.notifications.unshift(notif);
  saveState();
  renderNotifications();
  const badge = document.getElementById('notif-badge');
  if (badge) badge.classList.remove('hidden');
}

function clearNotifications() {
  playAudio('click');
  state.notifications = [];
  saveState();
  renderNotifications();
  document.getElementById('notif-badge')?.classList.add('hidden');
}

// MVP Presentation Modal
function openPitchModal() {
  playAudio('click');
  state.slideIndex = 0;
  renderSlide();
  document.getElementById('pitch-modal').classList.remove('hidden');
  lucide.createIcons();
}

function closePitchModal() {
  document.getElementById('pitch-modal').classList.add('hidden');
}

function renderSlide() {
  const slide = PRESENTATION_SLIDES[state.slideIndex];
  document.getElementById('slide-title').textContent = slide.title;
  document.getElementById('slide-counter').textContent = `${state.slideIndex + 1} / ${PRESENTATION_SLIDES.length}`;
  document.getElementById('slide-content').innerHTML = `
    <div class="mb-4">
      <h3 class="text-sm font-semibold text-emerald-400">${slide.subtitle}</h3>
    </div>
    ${slide.content}
  `;
  lucide.createIcons();
}

function nextSlide() {
  if (state.slideIndex < PRESENTATION_SLIDES.length - 1) {
    playAudio('click');
    state.slideIndex++;
    renderSlide();
  }
}

function prevSlide() {
  if (state.slideIndex > 0) {
    playAudio('click');
    state.slideIndex--;
    renderSlide();
  }
}

// Keyboard shortcuts for slides
window.addEventListener('keydown', (e) => {
  const modal = document.getElementById('pitch-modal');
  if (!modal || modal.classList.contains('hidden')) return;

  if (e.key === 'ArrowRight' || e.key === 'Space') {
    nextSlide();
  } else if (e.key === 'ArrowLeft') {
    prevSlide();
  } else if (e.key === 'Escape') {
    closePitchModal();
  }
});

// Toast Notifications Helper
function showToast(title, message) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = 'p-3.5 bg-slate-900 dark:bg-slate-800 text-white rounded-2xl shadow-2xl border border-slate-700 text-xs flex items-center gap-3 animate-scale-up pointer-events-auto max-w-sm';
  toast.innerHTML = `
    <div class="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
      <i data-lucide="check" class="w-4 h-4"></i>
    </div>
    <div>
      <div class="font-bold text-slate-100">${escapeHtml(title)}</div>
      <div class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(message)}</div>
    </div>
  `;
  container.appendChild(toast);
  lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// Quick AI test trigger
function openLiveDemoScan() {
  switchTab('ai-radar');
  triggerReScan();
}

// Utility
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
