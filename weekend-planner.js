const schedules = {
  saturday: [
    { time: "05:00", end: "05:20", title: "Wake up & hydrate", note: "Drink water, open the curtains and do light stretching.", color: "#9a82ff" },
    { time: "05:20", end: "05:45", title: "Morning reset", note: "Wash up, prepare your football bag and get mentally ready.", color: "#a6d8c7" },
    { time: "05:45", end: "06:00", title: "Warm up & travel", note: "Leave for coaching and begin a gentle warm-up.", color: "#e5ca7a" },
    { time: "06:00", end: "08:00", title: "Football coaching", note: "Focus on technique, effort and listening to your coach.", color: "#ff9fc3" },
    { time: "08:00", end: "10:00", title: "Cool down & breakfast", note: "Cool down, reach home, bathe and eat a complete breakfast.", color: "#a6d8c7" },
    { time: "10:00", end: "11:00", title: "Recharge & prepare", note: "Rest briefly, then get your study space ready.", color: "#9a82ff" },
    { time: "11:00", end: "11:50", title: "Focus block 1", note: "Study your hardest subject. No phone or distractions.", color: "#ff9fc3" },
    { time: "11:50", end: "12:10", title: "Screen-free break", note: "Walk, stretch, look outside and give your eyes a rest.", color: "#e5ca7a" },
    { time: "12:10", end: "13:00", title: "Focus block 2", note: "Practice questions or revise yesterday's weak topic.", color: "#9a82ff" },
    { time: "13:00", end: "14:30", title: "Lunch & quiet rest", note: "Lunch around 1:30 pm, then relax without heavy studying.", color: "#a6d8c7" },
    { time: "14:30", end: "15:30", title: "Personal learning", note: "Revision, reading, projects or a subject you genuinely enjoy.", color: "#e5ca7a" },
    { time: "15:30", end: "17:30", title: "Hobby & free time", note: "Go outside, play, draw, game, build or enjoy time with family.", color: "#ff9fc3" },
    { time: "17:30", end: "18:30", title: "Second study block", note: "Complete homework, corrections and one final recall session.", color: "#9a82ff" },
    { time: "18:30", end: "20:30", title: "Dinner & family time", note: "Eat, unwind and stay away from stressful school work.", color: "#a6d8c7" },
    { time: "20:30", end: "21:30", title: "Preview & prepare", note: "Pack your bag, review the next day's plan and dim screens.", color: "#e5ca7a" },
    { time: "21:30", end: "22:00", title: "Sleep routine", note: "Brush, set out clothes and prepare for a proper night's sleep.", color: "#ff9fc3" }
  ],
  weekday: [
    { time: "06:30", end: "06:50", title: "Wake up & hydrate", note: "Get up slowly, drink water and start the morning calmly.", color: "#9a82ff" },
    { time: "06:50", end: "07:15", title: "Bath & get ready", note: "Freshen up and put on your school uniform.", color: "#a6d8c7" },
    { time: "07:15", end: "07:45", title: "Breakfast", note: "Eat a proper breakfast and pack what you need.", color: "#e5ca7a" },
    { time: "07:45", end: "08:00", title: "Van ready", note: "Check your bag, homework, water bottle and leave at 8:00.", color: "#ff9fc3" },
    { time: "08:00", end: "17:00", title: "School", note: "Stay focused through classes and complete work given in school.", color: "#9a82ff" },
    { time: "17:00", end: "17:15", title: "Bath", note: "Reach home, freshen up and change into comfortable clothes.", color: "#a6d8c7" },
    { time: "17:15", end: "18:00", title: "Home chores", note: "Water plants, take down hanging clothes and load the unwashed clothes.", color: "#e5ca7a" },
    { time: "18:00", end: "21:00", title: "JEE online class", note: "Attend carefully, write notes and mark doubts as they come.", color: "#ff9fc3" },
    { time: "21:00", end: "22:00", title: "Homework & finish work", note: "Complete school homework first; allow a small buffer until 10:30 or 11.", color: "#9a82ff" },
    { time: "22:00", end: "22:30", title: "Wind down", note: "Prepare for bed, keep your bag ready and stop heavy screen use.", color: "#a6d8c7" }
  ],
  friday: [
    { time: "06:30", end: "06:50", title: "Wake up & hydrate", note: "Start the day calmly and drink plenty of water.", color: "#9a82ff" },
    { time: "06:50", end: "07:15", title: "Bath & get ready", note: "Freshen up and prepare your school uniform.", color: "#a6d8c7" },
    { time: "07:15", end: "07:45", title: "Breakfast", note: "Eat well before leaving for school.", color: "#e5ca7a" },
    { time: "07:45", end: "08:00", title: "Van ready", note: "Check your bag and leave for the school van at 8:00.", color: "#ff9fc3" },
    { time: "08:00", end: "17:00", title: "School", note: "Keep Friday focused and note work that needs completion.", color: "#9a82ff" },
    { time: "17:00", end: "17:15", title: "Bath", note: "Reach home and freshen up immediately.", color: "#a6d8c7" },
    { time: "17:15", end: "18:00", title: "Home chores", note: "Water plants, collect hanging clothes and load the laundry.", color: "#e5ca7a" },
    { time: "18:00", end: "19:00", title: "JEE weekly test", note: "Begin at 6:00 and aim to complete the test within one hour.", color: "#ff9fc3" },
    { time: "19:00", end: "21:00", title: "Study or class buffer", note: "Review test mistakes or complete one priority JEE topic.", color: "#9a82ff" },
    { time: "21:00", end: "22:00", title: "Homework & other work", note: "Finish homework and use a small buffer until 10:30 or 11 if needed.", color: "#e5ca7a" },
    { time: "22:00", end: "22:30", title: "Wind down", note: "Prepare for Saturday and relax before sleep.", color: "#a6d8c7" }
  ],
  "saturday-school-half": [
    { time: "05:00", end: "05:20", title: "Wake up & hydrate", note: "Get ready for football coaching without rushing.", color: "#9a82ff" },
    { time: "05:20", end: "05:45", title: "Morning reset", note: "Dress, stretch and prepare your football gear.", color: "#a6d8c7" },
    { time: "05:45", end: "06:00", title: "Travel to coaching", note: "Reach on time and begin warming up.", color: "#e5ca7a" },
    { time: "06:00", end: "07:00", title: "Football coaching", note: "Give the session your full attention and effort.", color: "#ff9fc3" },
    { time: "07:00", end: "07:45", title: "Cool down & return", note: "Cool down, travel home and get ready for school.", color: "#a6d8c7" },
    { time: "07:45", end: "08:00", title: "School departure", note: "Pack your bag and leave for the half-day school schedule.", color: "#e5ca7a" },
    { time: "08:00", end: "13:00", title: "Half-day school", note: "Attend the morning sessions and collect all pending work.", color: "#ff9fc3" },
    { time: "13:00", end: "14:30", title: "Lunch & bath", note: "Return by 1 pm, bathe, eat and begin recovery.", color: "#a6d8c7" },
    { time: "14:30", end: "16:30", title: "Homework & school work", note: "Complete the easiest school work before it builds up.", color: "#9a82ff" },
    { time: "16:30", end: "18:30", title: "Rest, hobby & family", note: "Recover from coaching and enjoy screen-free or personal time.", color: "#e5ca7a" },
    { time: "18:30", end: "20:30", title: "Dinner & relaxation", note: "Eat and unwind; JEE online class is not scheduled today.", color: "#ff9fc3" },
    { time: "20:30", end: "21:30", title: "Weekly prep", note: "Review the weekend and prepare for the coming week.", color: "#9a82ff" },
    { time: "21:30", end: "22:00", title: "Sleep routine", note: "Put work away and get ready for proper sleep.", color: "#a6d8c7" }
  ],
  "saturday-school-full": [
    { time: "05:00", end: "05:20", title: "Wake up & hydrate", note: "Start early and drink water before football coaching.", color: "#9a82ff" },
    { time: "05:20", end: "05:45", title: "Morning reset", note: "Stretch, dress and prepare football equipment.", color: "#a6d8c7" },
    { time: "05:45", end: "06:00", title: "Travel to coaching", note: "Leave on time for the 6:00 session.", color: "#e5ca7a" },
    { time: "06:00", end: "07:00", title: "Football coaching", note: "Complete coaching, cool down and return home.", color: "#ff9fc3" },
    { time: "07:00", end: "07:45", title: "Return & get ready", note: "Cool down, bathe and prepare quickly for school.", color: "#a6d8c7" },
    { time: "07:45", end: "08:00", title: "School departure", note: "Leave with every needed school item.", color: "#e5ca7a" },
    { time: "08:00", end: "17:00", title: "Full-day school", note: "Focus through the day and remember all home assignments.", color: "#ff9fc3" },
    { time: "17:00", end: "17:15", title: "Bath", note: "Come home and freshen up before starting chores.", color: "#a6d8c7" },
    { time: "17:15", end: "18:00", title: "Home chores", note: "Water plants, collect hanging clothes and load unwashed clothes.", color: "#e5ca7a" },
    { time: "18:00", end: "19:00", title: "Dinner", note: "Eat a proper meal and begin recovering after coaching and school.", color: "#ff9fc3" },
    { time: "19:00", end: "20:30", title: "Light homework", note: "Complete one urgent task only; avoid exhausting yourself.", color: "#9a82ff" },
    { time: "20:30", end: "21:30", title: "Free recovery time", note: "Relax, talk with family or enjoy a quiet hobby.", color: "#a6d8c7" },
    { time: "21:30", end: "22:00", title: "Sleep routine", note: "Prepare clothes and bag, then sleep for proper recovery.", color: "#e5ca7a" }
  ],
  sunday: [
    { time: "05:00", end: "05:20", title: "Wake up & hydrate", note: "Begin slowly with water, fresh air and light movement.", color: "#9a82ff" },
    { time: "05:20", end: "05:45", title: "Morning reset", note: "Wash, stretch and prepare calmly for football coaching.", color: "#a6d8c7" },
    { time: "05:45", end: "06:00", title: "Warm up & travel", note: "Leave on time and reach training feeling prepared.", color: "#e5ca7a" },
    { time: "06:00", end: "08:00", title: "Football coaching", note: "Play with focus, recover your breathing and enjoy the game.", color: "#ff9fc3" },
    { time: "08:00", end: "10:00", title: "Cool down & breakfast", note: "Cool down, bathe, eat and avoid immediately lying down.", color: "#a6d8c7" },
    { time: "10:00", end: "11:00", title: "Plan the week", note: "Check homework, tests and deadlines; choose priorities.", color: "#9a82ff" },
    { time: "11:00", end: "11:50", title: "Focus block: weak area", note: "Study the topic you postponed or found hardest this week.", color: "#ff9fc3" },
    { time: "11:50", end: "12:10", title: "Break", note: "Walk around and completely change your focus.", color: "#e5ca7a" },
    { time: "12:10", end: "13:00", title: "Focus block: practice", note: "Solve questions without notes; then check your mistakes.", color: "#9a82ff" },
    { time: "13:00", end: "14:30", title: "Lunch & nap", note: "Eat lunch around 1:30 pm. Take a short rest if needed.", color: "#a6d8c7" },
    { time: "14:30", end: "15:30", title: "Finish pending homework", note: "Complete only high-value work before the next school week.", color: "#e5ca7a" },
    { time: "15:30", end: "17:30", title: "Free Sunday block", note: "Friends, family, hobby, gaming, reading or outdoor time.", color: "#ff9fc3" },
    { time: "17:30", end: "18:30", title: "Weekly revision", note: "Read notes once and make one small list for Monday.", color: "#9a82ff" },
    { time: "18:30", end: "20:30", title: "Dinner & reset", note: "Eat, help at home and organize your school bag.", color: "#a6d8c7" },
    { time: "20:30", end: "21:30", title: "Prepare for Monday", note: "Lay out clothes and books; keep the night calm.", color: "#e5ca7a" },
    { time: "21:30", end: "22:00", title: "Sleep routine", note: "Put screens away and let your body recover.", color: "#ff9fc3" }
  ]
};

const scheduleRules = {
  weekend: {
    label: "WEEKEND",
    items: [
      ["Protect sleep", "Keep the same wake-up time and try to sleep by 10 pm."],
      ["Study one thing well", "Use 50-minute focus blocks instead of studying everything at once."],
      ["Earn recovery time", "Enjoy games, hobbies and family after today's important work is done."]
    ]
  },
  weekday: {
    label: "WEEKDAY",
    items: [
      ["Prepare the night before", "Keep your bag, water bottle and uniform ready so mornings stay calm."],
      ["Protect JEE attention", "Join each 6–9 pm class ready to write notes and mark every doubt."],
      ["Finish with a buffer", "Do homework after class and stop by 10:30–11 pm without letting loose work spread later."]
    ]
  },
  friday: {
    label: "FRIDAY TEST",
    items: [
      ["Test first, then review", "Aim to complete the 6 pm test within one hour and avoid rushing."],
      ["Learn from mistakes", "Use the next block to mark wrong answers and understand why they happened."],
      ["Keep Friday controlled", "Do not turn a late test into an all-nighter; finish essentials and recover."]
    ]
  },
  "saturday-school-half": {
    label: "HALF-DAY SCHOOL",
    items: [
      ["Keep football recovery easy", "Eat, cool down and avoid rushing immediately after coaching."],
      ["Leave school work with no backup", "Note every pending task before leaving and finish the easiest priority first."],
      ["Use the afternoon wisely", "Balance homework, rest and recreation; protect sleep for tomorrow."]
    ]
  },
  "saturday-school-full": {
    label: "FULL-DAY SCHOOL",
    items: [
      ["Conserve morning energy", "Treat coaching as a warm-up: do not exhaust yourself before a full school day."],
      ["Finish only what matters", "After school, choose one urgent homework task instead of overloading the evening."],
      ["Prioritize recovery", "Eat properly, get chores done and use extra time for rest rather than screens."]
    ]
  }
};

const cursor = document.querySelector(".cursor");
const timeline = document.querySelector("#timeline");
const dayTabs = [...document.querySelectorAll(".day-tab")];
const dayLabel = document.querySelector("#dayLabel");
const progress = document.querySelector("#dayProgress");
const progressText = document.querySelector("#dayProgressText");
const rulesLabel = document.querySelector("#rulesLabel");
const rulesGrid = document.querySelector("#rulesGrid");

const dailyQuotes = [
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "You do not rise to the level of your goals. You fall to the level of your systems.", author: "James Clear" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh" },
  { text: "Education is not preparation for life; education is life itself.", author: "John Dewey" },
  { text: "It always seems impossible until it is done.", author: "Nelson Mandela" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Champions keep playing until they get it right.", author: "Billie Jean King" },
  { text: "Excellence is not being the best; it is doing your best.", author: "Unknown" },
  { text: "Rest is not idleness, and sometimes the most productive thing you can do is slow down.", author: "John Lubbock" },
  { text: "A little progress each day adds up to big results.", author: "Satya Nani" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Abraham Lincoln" },
  { text: "Start where you are. Use what you have. Do what you can.", author: "Arthur Ashe" },
  { text: "Difficult roads often lead to beautiful destinations.", author: "Unknown" },
  { text: "Consistency is what transforms average into excellence.", author: "Unknown" },
  { text: "Today's small effort is tomorrow's quiet confidence.", author: "My Rhythm" },
  { text: "Your pace can be steady without being spectacular.", author: "My Rhythm" },
  { text: "One honest focus block can change the shape of a day.", author: "My Rhythm" },
  { text: "Rest belongs in the plan, not just at the finish line.", author: "My Rhythm" },
  { text: "Start with the page in front of you, not the whole mountain.", author: "My Rhythm" },
  { text: "Progress counts even when nobody else can see it.", author: "My Rhythm" },
  { text: "Choose one thing your future self will thank you for.", author: "My Rhythm" },
  { text: "A difficult chapter is a moment, not your whole story.", author: "My Rhythm" },
  { text: "A wrong answer can point to exactly what to learn next.", author: "My Rhythm" },
  { text: "Small routines make room for big ambitions.", author: "My Rhythm" },
  { text: "Focus on the next step; the path appears as you go.", author: "My Rhythm" },
  { text: "You can reset your day without throwing it away.", author: "My Rhythm" },
  { text: "A good plan leaves enough room to breathe.", author: "My Rhythm" },
  { text: "Showing up again is a kind of strength.", author: "My Rhythm" },
  { text: "A timely break protects the effort you have already made.", author: "My Rhythm" },
  { text: "Curiosity turns confusion into a place to begin.", author: "My Rhythm" },
  { text: "Do the useful thing before chasing the perfect thing.", author: "My Rhythm" },
  { text: "One page, one problem, one breath at a time.", author: "My Rhythm" },
  { text: "Measure effort by care, not only by hours.", author: "My Rhythm" },
  { text: "Prepare gently today; give tomorrow a softer start.", author: "My Rhythm" },
  { text: "Your worth is bigger than a score or a checklist.", author: "My Rhythm" },
  { text: "Try again with a calmer plan and a clearer first step.", author: "My Rhythm" },
  { text: "Even slow progress is still carrying you forward.", author: "My Rhythm" },
  { text: "Make today's promise small enough to keep.", author: "My Rhythm" },
  { text: "Learning grows through attempts, not instant answers.", author: "My Rhythm" },
  { text: "You do not have to feel ready to begin.", author: "My Rhythm" },
  { text: "Protecting your sleep is part of your preparation.", author: "My Rhythm" },
  { text: "An unfinished task is information, not a verdict.", author: "My Rhythm" },
  { text: "Use your energy wisely, and save some for yourself.", author: "My Rhythm" },
  { text: "Take pride in the work you choose to return to.", author: "My Rhythm" },
  { text: "Every focused minute is a vote for your future.", author: "My Rhythm" },
  { text: "Take a real break before you feel you need to escape.", author: "My Rhythm" },
  { text: "A setback can change your route, not your destination.", author: "My Rhythm" },
  { text: "Let today be useful, not flawless.", author: "My Rhythm" },
  { text: "Asking for help early is part of being brave.", author: "My Rhythm" },
  { text: "Finish today with one clear idea for what comes next.", author: "My Rhythm" }
];

function localDateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function dateFromParts(year, month, day) {
  return new Date(year, month - 1, day);
}

const eventThemes = [
  { id: "new-year", name: "New Year", start: [2026, 12, 26], end: [2027, 1, 3], colors: ["#fff4b8", "#9a82ff", "#ff9fc3", "#a6d8c7", "#ffffff"], root: 174.61, notes: [1, 1.125, 1.25, 1.3333, 1.5], confettiShape: "spark" },
  { id: "diwali", name: "Diwali", start: [2026, 10, 31], end: [2026, 11, 10], colors: ["#ffd700", "#ff8c42", "#ff5c7a", "#fff3b0", "#a6d8c7"], root: 196, notes: [1, 1.2, 1.25, 1.5, 1.6667], confettiShape: "spark" },
  { id: "christmas", name: "Christmas", start: [2026, 12, 9], end: [2026, 12, 25], colors: ["#ff697d", "#73d6a4", "#fff4d6", "#f3ca70", "#ffffff"], root: 261.63, notes: [1, 1.125, 1.25, 1.3333, 1.5], confettiShape: "paper" },
  { id: "halloween", name: "Halloween", start: [2026, 10, 25], end: [2026, 10, 31], colors: ["#ff9d3d", "#a77cff", "#fff0b8", "#ff6b6b", "#20222f"], root: 146.83, notes: [1, 1.1892, 1.4142, 1.5874, 1.6818], confettiShape: "bat" },
  { id: "holi", name: "Holi", start: [2027, 3, 1], end: [2027, 3, 5], colors: ["#ff9fc3", "#9a82ff", "#a6d8c7", "#e5ca7a", "#70c8ff"], root: 220, notes: [1, 1.125, 1.3333, 1.5, 2], confettiShape: "powder" },
  { id: "republic-day", name: "Republic Day", start: [2027, 1, 24], end: [2027, 1, 26], colors: ["#ff9933", "#ffffff", "#138808", "#9a82ff", "#e5ca7a"], root: 174.61, notes: [1, 1.25, 1.3333, 1.5, 1.875], confettiShape: "paper" },
  { id: "independence-day", name: "Independence Day", start: [2027, 8, 13], end: [2027, 8, 15], colors: ["#ff9933", "#ffffff", "#138808", "#9a82ff", "#e5ca7a"], root: 174.61, notes: [1, 1.25, 1.3333, 1.5, 1.875], confettiShape: "paper" }
];

let activeEventTheme = null;

function getEventTheme(date = new Date()) {
  const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return eventThemes.find((theme) => {
    const start = dateFromParts(...theme.start);
    const end = dateFromParts(...theme.end);
    end.setHours(23, 59, 59, 999);
    return dateOnly >= start && dateOnly <= end;
  }) || null;
}

function applyEventTheme() {
  activeEventTheme = getEventTheme();
  document.body.classList.remove("theme-diwali", "theme-christmas", "theme-holi", "theme-halloween", "theme-new-year", "theme-republic-day", "theme-independence-day");
  if (!activeEventTheme) {
    document.documentElement.style.removeProperty("--event-accent");
    document.querySelector("#eventThemeLabel")?.remove();
    return;
  }
  document.body.classList.add(`theme-${activeEventTheme.id}`);
  document.documentElement.style.setProperty("--event-accent", activeEventTheme.colors[0]);
}

applyEventTheme();

const dailyQuoteStorageKey = "my-rhythm-daily-quote-cycle";
const legacyDailyQuoteCount = 15;

function dateHash(date) {
  const dateKey = localDateKey(date);
  let hash = 0;
  for (let index = 0; index < dateKey.length; index += 1) {
    hash = ((hash << 5) - hash) + dateKey.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function legacyQuoteIndex(date) {
  return dateHash(date) % legacyDailyQuoteCount;
}

function shuffleQuoteIndexes(indexes) {
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
  }
  return indexes;
}

function readDailyQuoteState() {
  const stored = localStorage.getItem(dailyQuoteStorageKey);
  if (!stored) return null;

  const [date, indexText, remainingText, countText, ...extraParts] = stored.split("|");
  if (
    extraParts.length ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date || "") ||
    !/^\d+$/.test(indexText || "") ||
    !/^\d+$/.test(countText || "") ||
    typeof remainingText !== "string"
  ) return null;

  const index = Number(indexText);
  const quoteCount = Number(countText);
  const remaining = remainingText
    ? remainingText.split(",").map((value) => /^\d+$/.test(value) ? Number(value) : -1)
    : [];
  if (
    index >= dailyQuotes.length ||
    quoteCount < 1 ||
    quoteCount > dailyQuotes.length ||
    remaining.some((value) => value < 0 || value >= dailyQuotes.length || value === index) ||
    new Set(remaining).size !== remaining.length
  ) return null;
  return { date, index, remaining, quoteCount };
}

function saveDailyQuoteState(date, index, remaining) {
  localStorage.setItem(dailyQuoteStorageKey, `${date}|${index}|${remaining.join(",")}|${dailyQuotes.length}`);
}

function quoteIndexForToday() {
  const today = localDateKey();
  const savedState = readDailyQuoteState();
  if (savedState?.date === today) return savedState.index;

  let index;
  let remaining;
  if (savedState) {
    remaining = [...savedState.remaining];
    const trackedIndexes = new Set([savedState.index, ...remaining]);
    for (let quoteIndex = savedState.quoteCount; quoteIndex < dailyQuotes.length; quoteIndex += 1) {
      if (!trackedIndexes.has(quoteIndex)) remaining.push(quoteIndex);
    }
    if (!remaining.length) {
      remaining = shuffleQuoteIndexes(dailyQuotes.map((_, quoteIndex) => quoteIndex));
      if (remaining.length > 1 && remaining[0] === savedState.index) {
        [remaining[0], remaining[1]] = [remaining[1], remaining[0]];
      }
    } else {
      shuffleQuoteIndexes(remaining);
    }
    index = remaining.shift();
  } else {
    const previousDate = new Date();
    previousDate.setDate(previousDate.getDate() - 1);
    const previousIndex = legacyQuoteIndex(previousDate);
    const legacyIndex = legacyQuoteIndex(new Date());
    const indexes = dailyQuotes.map((_, quoteIndex) => quoteIndex);

    if (legacyIndex !== previousIndex) {
      index = legacyIndex;
      remaining = indexes.filter((quoteIndex) => quoteIndex !== previousIndex && quoteIndex !== index);
    } else {
      remaining = shuffleQuoteIndexes(indexes.filter((quoteIndex) => quoteIndex !== previousIndex));
      index = remaining.shift();
    }
    shuffleQuoteIndexes(remaining);
  }

  saveDailyQuoteState(today, index, remaining);
  return index;
}

function showDailyQuote() {
  const quote = dailyQuotes[quoteIndexForToday()];
  document.querySelector("#dailyQuote").textContent = `“${quote.text}”`;
  document.querySelector("#dailyQuoteAuthor").textContent = `— ${quote.author}`;
}

function enterRhythm() {
  const welcome = document.querySelector("#welcomeScreen");
  if (!welcome || !activeProfile?.onboardingComplete || welcome.classList.contains("leaving")) return;
  welcome.classList.add("leaving");
  welcome.setAttribute("aria-hidden", "true");
  document.body.classList.remove("welcome-lock");
  window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 80);
}

function showPersonalWelcome() {
  const welcome = document.querySelector("#welcomeScreen");
  welcome.classList.remove("leaving");
  welcome.setAttribute("aria-hidden", "false");
  document.body.classList.add("welcome-lock");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

showDailyQuote();
function scheduleDailyRefresh() {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  window.setTimeout(() => {
    showDailyQuote();
    applyEventTheme();
    selectCalendarDay(selectedCalendarDate);
    if (activeEventTheme?.id !== "christmas" && holidayEgg.classList.contains("open")) closeHolidayEgg();
    scheduleDailyRefresh();
  }, midnight.getTime() - now.getTime() + 250);
}
scheduleDailyRefresh();
document.body.classList.add("welcome-lock");
document.querySelector("#welcomeEnter")?.addEventListener("click", enterRhythm);
window.addEventListener("wheel", (event) => {
  if (event.deltaY > 20 && document.querySelector("#welcomeScreen")?.classList.contains("leaving") === false) enterRhythm();
}, { passive: true });
window.addEventListener("keydown", (event) => {
  if (["Enter", "ArrowDown", "PageDown", " "].includes(event.key)) {
    enterRhythm();
  }
});
let welcomeTouchStart = 0;
window.addEventListener("touchstart", (event) => {
  welcomeTouchStart = event.touches[0]?.clientY || 0;
}, { passive: true });
window.addEventListener("touchmove", (event) => {
  const currentTouch = event.touches[0]?.clientY || 0;
  if (welcomeTouchStart - currentTouch > 35) enterRhythm();
}, { passive: true });

const weekdayNames = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const scheduleColors = ["#9a82ff", "#a6d8c7", "#e5ca7a", "#ff9fc3"];
let activeProfile = null;
let activeSchedules = {};

function minutesFromTime(value) {
  const [hours, minutes] = String(value || "").split(":").map(Number);
  return Number.isInteger(hours) && Number.isInteger(minutes) && hours >= 0 && hours < 24 && minutes >= 0 && minutes < 60
    ? hours * 60 + minutes
    : null;
}

function timeFromMinutes(value) {
  const safeValue = Math.max(0, Math.min(1439, value));
  return `${String(Math.floor(safeValue / 60)).padStart(2, "0")}:${String(safeValue % 60).padStart(2, "0")}`;
}

function createPersonalSchedules(profile) {
  const plans = {};
  const schoolDays = new Set(profile.schoolDays || []);
  const classDays = new Set(profile.classDays || []);
  const activityDays = new Set(profile.activityDays || []);
  const wake = minutesFromTime(profile.wakeTime);
  const bedtime = minutesFromTime(profile.bedtime);
  const schoolStart = minutesFromTime(profile.schoolStart);
  const schoolEnd = minutesFromTime(profile.schoolEnd);
  const classStart = minutesFromTime(profile.classStart);
  const classEnd = minutesFromTime(profile.classEnd);
  const activityStart = minutesFromTime(profile.activityStart);
  const activityEnd = minutesFromTime(profile.activityEnd);
  const studyGoal = Math.max(1, Math.min(5, Number(profile.studyHours) || 2)) * 60;

  function makeDay(dayName) {
    const hasSchool = schoolDays.has(dayName);
    const tasks = [];
    const commitmentStarts = [];
    if (classDays.has(dayName) && classStart !== null) commitmentStarts.push(classStart);
    if (profile.activityName && activityDays.has(dayName) && activityStart !== null) commitmentStarts.push(activityStart);
    const firstCommitment = commitmentStarts.filter((start) => start >= wake + 15).sort((a, b) => a - b)[0];
    const addTask = (start, end, title, note, colorIndex = tasks.length) => {
      if (start === null || end === null || start < wake || end > bedtime || end <= start) return false;
      if (tasks.some((task) => start < minutesFromTime(task.end) && end > minutesFromTime(task.time))) return false;
      tasks.push({
        time: timeFromMinutes(start),
        end: timeFromMinutes(end),
        title,
        note,
        color: scheduleColors[colorIndex % scheduleColors.length]
      });
      return true;
    };

    addTask(wake, wake + 15, "Wake up & hydrate", "Drink water, get some light and ease into the day.", 0);
    if (hasSchool && schoolStart !== null) {
      const breakfastStart = Math.max(wake + 15, schoolStart - 25);
      addTask(wake + 15, breakfastStart, "Get ready", "Freshen up, get dressed and check what you need for the day.", 1);
      addTask(breakfastStart, schoolStart, "Breakfast & final check", "Eat, pack your essentials and leave enough time to travel.", 2);
      addTask(schoolStart, schoolEnd, "School", "Focus on lessons, note assignments and ask about anything unclear.", 3);
      const nextCommitment = commitmentStarts.filter((start) => start >= schoolEnd).sort((a, b) => a - b)[0] ?? bedtime;
      addTask(schoolEnd, Math.min(schoolEnd + 30, nextCommitment), "Unwind & recharge", "Have a snack, change and take a proper break after school.", 1);
    } else {
      addTask(wake + 15, Math.min(wake + 45, firstCommitment ?? bedtime), "Morning reset & breakfast", "Freshen up, eat and choose one priority for today.", 1);
    }

    if (classDays.has(dayName) && classStart !== null && classEnd !== null) {
      addTask(classStart, classEnd, profile.className || "Extra class", "Attend your class, take notes and mark questions to revisit.", 3);
    }
    if (profile.activityName && activityDays.has(dayName) && activityStart !== null && activityEnd !== null) {
      addTask(activityStart, activityEnd, profile.activityName, "Enjoy your activity and leave a little time to reset afterwards.", 2);
    }

    const dinnerCandidates = [19 * 60, 18 * 60, 20 * 60, 17 * 60 + 30];
    const dinnerStart = dinnerCandidates.find((candidate) =>
      candidate >= wake && candidate + 45 <= bedtime - 30 &&
      !tasks.some((task) => candidate < minutesFromTime(task.end) && candidate + 45 > minutesFromTime(task.time))
    );
    if (dinnerStart !== undefined) addTask(dinnerStart, dinnerStart + 45, "Dinner & time to reset", "Eat away from your desk and take a calm break.", 1);
    addTask(bedtime - 30, bedtime, "Wind down & sleep", "Prepare for tomorrow, dim screens and protect your rest.", 0);

    const dayEnd = bedtime - 45;
    let studyCursor = Math.max(hasSchool ? schoolEnd + 45 : wake + 60, wake + 60);
    let remainingStudy = studyGoal;
    while (remainingStudy > 0 && studyCursor + 10 <= dayEnd) {
      const currentBusy = tasks.find((task) =>
        minutesFromTime(task.time) <= studyCursor && minutesFromTime(task.end) > studyCursor
      );
      if (currentBusy) {
        studyCursor = minutesFromTime(currentBusy.end) + 10;
        continue;
      }
      const nextBusyStart = tasks.reduce((earliest, task) => {
        const start = minutesFromTime(task.time);
        return start >= studyCursor ? Math.min(earliest, start) : earliest;
      }, dayEnd + 1);
      if (studyCursor + 10 > nextBusyStart) {
        const nextBusy = tasks.find((task) => minutesFromTime(task.time) === nextBusyStart);
        if (!nextBusy) break;
        studyCursor = minutesFromTime(nextBusy.end) + 10;
        continue;
      }

      const duration = Math.min(50, remainingStudy, nextBusyStart - studyCursor, dayEnd - studyCursor);
      if (duration < 10) {
        studyCursor = nextBusyStart;
        continue;
      }
      addTask(studyCursor, studyCursor + duration, remainingStudy === studyGoal ? "Focused study" : "Study & practice",
        "Work on one priority, take short screen-free breaks and note what to continue next.", 0);
      remainingStudy -= duration;
      studyCursor += duration + 10;
    }

    tasks.sort((left, right) => minutesFromTime(left.time) - minutesFromTime(right.time));
    const filled = [];
    let cursor = wake;
    tasks.forEach((task) => {
      const start = minutesFromTime(task.time);
      if (start > cursor) {
        filled.push({
          time: timeFromMinutes(cursor),
          end: timeFromMinutes(start),
          title: "Flexible time",
          note: "Use this open space for a break, travel or anything your day needs.",
          color: scheduleColors[filled.length % scheduleColors.length]
        });
      }
      filled.push(task);
      cursor = minutesFromTime(task.end);
    });
    if (cursor < bedtime) {
      filled.push({
        time: timeFromMinutes(cursor),
        end: timeFromMinutes(bedtime),
        title: "Free time & rest",
        note: "Relax, spend time with people you care about and get ready for tomorrow.",
        color: scheduleColors[filled.length % scheduleColors.length]
      });
    }
    return filled;
  }

  plans.days = {};
  weekdayNames.forEach((dayName) => {
    const key = dayName === "saturday" || dayName === "sunday" ? dayName : dayName === "friday" ? "friday" : "weekday";
    const dayPlan = makeDay(dayName);
    plans.days[dayName] = dayPlan;
    if (!plans[key]) plans[key] = dayPlan;
  });
  plans["saturday-school-half"] = plans.saturday;
  plans["saturday-school-full"] = plans.saturday;
  return plans;
}

function createGuestSchedules() {
  return createPersonalSchedules({
    wakeTime: "07:00",
    bedtime: "22:00",
    schoolStart: "08:30",
    schoolEnd: "15:00",
    classStart: "18:00",
    classEnd: "19:30",
    activityStart: "16:00",
    activityEnd: "17:00",
    studyHours: 2,
    schoolDays: ["monday", "tuesday", "wednesday", "thursday", "friday"],
    classDays: [],
    activityDays: []
  });
}

let currentDay = "saturday";
let selectedCalendarDate = new Date();
let calendarWeekStart = startOfWeek(new Date());
activeSchedules = createGuestSchedules();

function startOfWeek(date) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const mondayOffset = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - mondayOffset);
  return start;
}

function scheduleForDate(date) {
  const weekday = date.getDay();
  if (activeProfile?.schoolDays) {
    if (weekday === 0) return "sunday";
    if (weekday === 6) return "saturday";
    return weekday === 5 ? "friday" : "weekday";
  }
  if (weekday === 0) return "sunday";
  if (weekday === 5) return "friday";
  if (weekday === 6) return "saturday";
  return "weekday";
}

function currentSchedulePlan() {
  if (activeProfile?.schoolDays && activeSchedules.days) {
    return activeSchedules.days[weekdayNames[selectedCalendarDate.getDay()]] || activeSchedules[currentDay] || [];
  }
  return activeSchedules[currentDay] || activeSchedules.weekday || [];
}

function formatWeekRange(start) {
  const end = new Date(start);
  end.setDate(end.getDate() + 6);
  const startLabel = start.toLocaleDateString([], { month: "short", day: "numeric" });
  const endLabel = end.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
  return `${startLabel} — ${endLabel}`;
}

function selectCalendarDay(date, scrollToSchedule = false) {
  selectedCalendarDate = new Date(date);
  currentDay = scheduleForDate(selectedCalendarDate);
  dayTabs.forEach((item) => {
    const active = item.dataset.day === currentDay;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  dayLabel.textContent = `${selectedCalendarDate.toLocaleDateString([], { weekday: "long" }).toUpperCase()} / ${selectedCalendarDate.toLocaleDateString([], { day: "2-digit", month: "short" }).toUpperCase()}`;
  renderSchedule();
  renderRules();
  renderCalendar();
  if (scrollToSchedule) document.querySelector("#schedule")?.scrollIntoView({ behavior: "smooth" });
}

function renderCalendar() {
  const todayKey = localDateKey();
  const eventPrefix = activeEventTheme ? `${activeEventTheme.name.toUpperCase()} · ` : "";
  document.querySelector("#weekLabel").textContent = `${eventPrefix}WEEK OF ${formatWeekRange(calendarWeekStart)}`;
  const daysContainer = document.querySelector("#weekDays");
  daysContainer.innerHTML = "";
  for (let index = 0; index < 7; index += 1) {
    const date = new Date(calendarWeekStart);
    date.setDate(date.getDate() + index);
    const dateKey = localDateKey(date);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "week-day";
    if (rhythmStorage.getItem(`my-rhythm-completed-${dateKey}`) === "done") button.classList.add("completed");
    if (dateKey === todayKey) button.classList.add("today");
    if (dateKey === localDateKey(selectedCalendarDate)) button.classList.add("active");
    button.setAttribute("aria-label", date.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric", year: "numeric" }));
    button.innerHTML = `<span>${date.toLocaleDateString([], { weekday: "short" })}</span><strong>${date.getDate()}</strong>`;
    button.addEventListener("click", () => selectCalendarDay(date, true));
    daysContainer.appendChild(button);
  }
}

document.querySelector("#previousWeek")?.addEventListener("click", () => {
  calendarWeekStart.setDate(calendarWeekStart.getDate() - 7);
  renderCalendar();
});
document.querySelector("#nextWeek")?.addEventListener("click", () => {
  calendarWeekStart.setDate(calendarWeekStart.getDate() + 7);
  renderCalendar();
});

let cursorX = 0;
let cursorY = 0;
let cursorTargetX = 0;
let cursorTargetY = 0;
let cursorFramePending = false;
let cursorPositioned = false;
const cursorEasing = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.42;

function animateCursor() {
  const deltaX = cursorTargetX - cursorX;
  const deltaY = cursorTargetY - cursorY;
  cursorX += deltaX * cursorEasing;
  cursorY += deltaY * cursorEasing;
  cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;

  if (Math.abs(deltaX) < 0.4 && Math.abs(deltaY) < 0.4) {
    cursorX = cursorTargetX;
    cursorY = cursorTargetY;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    cursorFramePending = false;
    return;
  }
  requestAnimationFrame(animateCursor);
}

window.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;

  cursorTargetX = event.clientX;
  cursorTargetY = event.clientY;
  cursor.classList.add("ready");
  if (!cursorPositioned) {
    cursorX = cursorTargetX;
    cursorY = cursorTargetY;
    cursorPositioned = true;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    return;
  }
  if (cursorFramePending) return;

  cursorFramePending = true;
  requestAnimationFrame(animateCursor);
}, { passive: true });
function hideCursor() {
  cursor.classList.remove("ready");
  cursorPositioned = false;
}
document.addEventListener("mouseleave", hideCursor);
window.addEventListener("blur", hideCursor);
document.querySelectorAll("a, button").forEach((element) => {
  element.addEventListener("mouseenter", () => cursor.classList.add("active"));
  element.addEventListener("mouseleave", () => cursor.classList.remove("active"));
});

const holidayEgg = document.querySelector("#holidayEgg");
let holidayEggPreviousFocus = null;
let holidayKeyBuffer = "";

function openHolidayEgg() {
  if (holidayEgg.classList.contains("open")) return;

  holidayEggPreviousFocus = document.activeElement;
  holidayEgg.classList.add("open");
  holidayEgg.setAttribute("aria-hidden", "false");
  document.querySelector("#holidayEggClose").focus();
}

function closeHolidayEgg() {
  holidayEgg.classList.remove("open");
  holidayEgg.setAttribute("aria-hidden", "true");
  if (holidayEggPreviousFocus instanceof HTMLElement && holidayEggPreviousFocus !== document.body) {
    holidayEggPreviousFocus.focus();
  }
}

document.querySelector("#holidayEggClose")?.addEventListener("click", closeHolidayEgg);
holidayEgg.addEventListener("click", (event) => {
  if (event.target === holidayEgg) closeHolidayEgg();
});
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && holidayEgg.classList.contains("open")) {
    closeHolidayEgg();
    return;
  }
  if (holidayEgg.classList.contains("open")) return;
  if (activeEventTheme?.id !== "christmas") return;

  const target = event.target;
  if (target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select"))) {
    holidayKeyBuffer = "";
    return;
  }
  if (event.key.length !== 1 || !/^[a-z]$/i.test(event.key)) return;

  holidayKeyBuffer = `${holidayKeyBuffer}${event.key.toUpperCase()}`.slice(-5);
  if (holidayKeyBuffer === "SANTA") openHolidayEgg();
});

function storageKey(day, index) {
  const planDay = activeProfile?.schoolDays
    ? weekdayNames[selectedCalendarDate.getDay()]
    : day;
  return `weekend-plan-${localDateKey(selectedCalendarDate)}-${planDay}-${index}`;
}

function canFinishTask(endTime) {
  const selectedKey = localDateKey(selectedCalendarDate);
  const todayKey = localDateKey();
  if (selectedKey < todayKey) return true;
  if (selectedKey > todayKey) return false;

  const [hours, minutes] = endTime.split(":").map(Number);
  const now = new Date();
  return now.getHours() > hours || (now.getHours() === hours && now.getMinutes() >= minutes);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

let rhythmAuth = null;
let rhythmDb = null;
let rhythmUser = null;
let rhythmUnsubscribe = null;
let activeStorageUid = null;

const rhythmStorage = {
  prefix() {
    return activeStorageUid ? `my-rhythm-user:${activeStorageUid}:` : "my-rhythm-guest:";
  },
  getItem(key) {
    return localStorage.getItem(`${this.prefix()}${key}`);
  },
  setItem(key, value) {
    localStorage.setItem(`${this.prefix()}${key}`, String(value));
  },
  removeItem(key) {
    localStorage.removeItem(`${this.prefix()}${key}`);
  }
};

const syncedKeyPrefixes = [
  "weekend-plan-",
  "my-rhythm-completed-",
  "my-rhythm-music-usage-",
  "my-rhythm-week-celebrated-"
];
// Accounts created before this release keep the existing setup, even without an old Firestore document.
const scheduleOnboardingRelease = Date.UTC(2026, 11, 9, 0, 41, 26);

function isPreOnboardingAccount(user) {
  const createdAt = Date.parse(user.metadata?.creationTime || "");
  return Number.isFinite(createdAt) && createdAt < scheduleOnboardingRelease;
}

function isSyncedRhythmKey(key) {
  return syncedKeyPrefixes.some((prefix) => key.startsWith(prefix)) ||
    key === "my-rhythm-music-volume" ||
    key === "my-rhythm-rescue-plan";
}

function reportCloudError(error) {
  console.error("My Rhythm cloud sync failed:", error);
  const message = document.querySelector("#authMessage");
  if (message) message.textContent = `Cloud sync failed: ${error.message || "Please check your connection and try again."}`;
}

function renderActiveRhythm() {
  selectCalendarDay(selectedCalendarDate);
  const musicVolume = document.querySelector("#musicVolume");
  if (musicVolume) musicVolume.value = rhythmStorage.getItem("my-rhythm-music-volume") ?? "55";
  const rescueResult = document.querySelector("#rescueResult");
  if (rescueResult) rescueResult.innerHTML = rhythmStorage.getItem("my-rhythm-rescue-plan") || "";
  if (typeof updateMusicLimitUI === "function") updateMusicLimitUI();
}

function setActiveProfile(profile, profileSchedules) {
  activeProfile = profile;
  activeSchedules = profileSchedules || createGuestSchedules();
  const displayName = profile?.displayName || "";
  document.querySelector("#welcomeName").textContent = displayName ? `${displayName}.` : "your rhythm.";
  document.querySelector("#welcomeEnter").hidden = !profile?.onboardingComplete;
  document.querySelector("#accountName").textContent = displayName || (rhythmUser ? rhythmUser.email?.split("@")[0] || "Account" : "Sign in");
  document.querySelectorAll(".day-tab[data-day='saturday-school-half'], .day-tab[data-day='saturday-school-full']").forEach((tab) => {
    tab.classList.toggle("onboarding-tab-hidden", !profile?.legacyAccount);
  });
}

function showScheduleOnboarding() {
  const screen = document.querySelector("#onboardingScreen");
  screen.classList.add("open");
  screen.setAttribute("aria-hidden", "false");
  document.querySelector("#onboardingMessage").textContent = "";
  document.querySelector("#setupName").value = rhythmUser?.displayName || "";
}

function closeScheduleOnboarding() {
  const screen = document.querySelector("#onboardingScreen");
  screen.classList.remove("open");
  screen.setAttribute("aria-hidden", "true");
}

function isFirebaseConfigured() {
  const config = window.MY_RHYTHM_FIREBASE_CONFIG;
  return config && typeof firebase !== "undefined" && config.apiKey && config.projectId;
}

function initializeCloudSync() {
  if (!isFirebaseConfigured()) {
    document.querySelector("#authMessage").textContent = "Cloud sync is not configured yet. This device will continue using local progress.";
    return;
  }

  if (!firebase.apps.length) firebase.initializeApp(window.MY_RHYTHM_FIREBASE_CONFIG);
  rhythmAuth = firebase.auth();
  rhythmDb = firebase.firestore();
  rhythmAuth.onAuthStateChanged((user) => {
    if (rhythmUnsubscribe) rhythmUnsubscribe();
    rhythmUnsubscribe = null;
    rhythmUser = user;
    const name = document.querySelector("#accountName");
    const signOutButton = document.querySelector("#authSignOut");
    if (user) {
      activeStorageUid = user.uid;
      setActiveProfile(null, createGuestSchedules());
      signOutButton.classList.add("visible");
      document.querySelector("#authMessage").textContent = "Loading your private rhythm…";
      startCloudSnapshot();
    } else {
      activeStorageUid = null;
      setActiveProfile(null, createGuestSchedules());
      closeScheduleOnboarding();
      name.textContent = "Sign in";
      signOutButton.classList.remove("visible");
      renderActiveRhythm();
    }
  });
}

function collectSyncedRhythm() {
  const state = {};
  const prefix = rhythmStorage.prefix();
  Object.keys(localStorage).forEach((key) => {
    if (!key.startsWith(prefix)) return;
    const rhythmKey = key.slice(prefix.length);
    if (isSyncedRhythmKey(rhythmKey)) state[rhythmKey] = localStorage.getItem(key);
  });
  return state;
}

function mergeRhythmStates(localState, cloudState) {
  const merged = { ...localState };
  Object.entries(cloudState || {}).forEach(([key, cloudValue]) => {
    if (key.startsWith("weekend-plan-") || key.startsWith("my-rhythm-completed-")) {
      if (localState[key] === "done" || cloudValue === "done") merged[key] = "done";
      else if (!(key in localState)) merged[key] = cloudValue ?? "";
    } else if (!(key in localState) || localState[key] === null || localState[key] === "") {
      merged[key] = cloudValue;
    }
  });
  return merged;
}

async function saveRhythmToCloud() {
  if (!rhythmUser || !rhythmDb || !activeProfile?.onboardingComplete) return;
  await rhythmDb.collection("rhythm-users").doc(rhythmUser.uid).set({
    profile: activeProfile,
    schedule: activeSchedules,
    state: collectSyncedRhythm(),
    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
  }, { merge: true });
}

function startCloudSnapshot() {
  if (!rhythmUser || !rhythmDb) return;
  if (rhythmUnsubscribe) rhythmUnsubscribe();
  const user = rhythmUser;
  rhythmUnsubscribe = rhythmDb.collection("rhythm-users").doc(user.uid).onSnapshot((snapshot) => {
    if (rhythmUser?.uid !== user.uid) return;
    const data = snapshot.data() || {};

    if (!data.profile && (snapshot.exists || isPreOnboardingAccount(user))) {
      const legacyProfile = {
        displayName: user.displayName || "Kavin",
        onboardingComplete: true,
        legacyAccount: true
      };
      setActiveProfile(legacyProfile, data.schedule || schedules);
      const mergedLegacyState = mergeRhythmStates(collectSyncedRhythm(), data.state || {});
      Object.entries(mergedLegacyState).forEach(([key, value]) => {
        if (value === null) rhythmStorage.removeItem(key);
        else rhythmStorage.setItem(key, value);
      });
      renderActiveRhythm();
      saveRhythmToCloud().catch(reportCloudError);
      return;
    }

    if (!data.profile?.onboardingComplete || !data.schedule) {
      setActiveProfile(null, createGuestSchedules());
      renderActiveRhythm();
      showScheduleOnboarding();
      return;
    }

    closeScheduleOnboarding();
    setActiveProfile(data.profile, data.schedule);
    document.querySelector("#authMessage").textContent = "Signed in. Your private rhythm is syncing across devices.";
    const merged = mergeRhythmStates(collectSyncedRhythm(), data.state || {});
    Object.entries(merged).forEach(([key, value]) => {
      if (value === null) rhythmStorage.removeItem(key);
      else rhythmStorage.setItem(key, value);
    });
    renderActiveRhythm();
    if (JSON.stringify(merged) !== JSON.stringify(data.state || {})) {
      saveRhythmToCloud().catch(reportCloudError);
    }
  }, reportCloudError);
}

const authScreen = document.querySelector("#authScreen");
function openAuthScreen() {
  authScreen.classList.add("open");
  authScreen.setAttribute("aria-hidden", "false");
}
document.querySelector("#accountButton")?.addEventListener("click", openAuthScreen);
document.querySelector("#welcomeAccount")?.addEventListener("click", openAuthScreen);
document.querySelector("#authClose")?.addEventListener("click", () => {
  authScreen.classList.remove("open");
  authScreen.setAttribute("aria-hidden", "true");
});

document.querySelector("#authSignIn")?.addEventListener("click", async () => {
  if (!isFirebaseConfigured()) return;
  try {
    await rhythmAuth.signInWithEmailAndPassword(document.querySelector("#authEmail").value, document.querySelector("#authPassword").value);
    authScreen.classList.remove("open");
  } catch (error) {
    document.querySelector("#authMessage").textContent = error.message;
  }
});

document.querySelector("#authSignUp")?.addEventListener("click", async () => {
  if (!isFirebaseConfigured()) return;
  try {
    await rhythmAuth.createUserWithEmailAndPassword(document.querySelector("#authEmail").value, document.querySelector("#authPassword").value);
    authScreen.classList.remove("open");
  } catch (error) {
    document.querySelector("#authMessage").textContent = error.message;
  }
});

document.querySelector("#authGoogle")?.addEventListener("click", async () => {
  if (!isFirebaseConfigured()) return;
  try {
    await rhythmAuth.signInWithPopup(new firebase.auth.GoogleAuthProvider());
    authScreen.classList.remove("open");
  } catch (error) {
    document.querySelector("#authMessage").textContent = error.message;
  }
});

document.querySelector("#authSignOut")?.addEventListener("click", async () => {
  if (rhythmAuth) await rhythmAuth.signOut();
});
document.querySelector("#onboardingSignOut")?.addEventListener("click", async () => {
  if (rhythmAuth) await rhythmAuth.signOut();
});

document.querySelector("#scheduleSetupForm")?.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = document.querySelector("#onboardingMessage");
  const submit = event.currentTarget.querySelector(".onboarding-submit");
  if (!rhythmUser || !rhythmDb) {
    message.textContent = "Sign in first so your schedule can be saved privately to your account.";
    return;
  }

  const form = new FormData(event.currentTarget);
  const name = String(form.get("name") || "").trim();
  const wakeTime = String(form.get("wake") || "");
  const bedtime = String(form.get("sleep") || "");
  const schoolStart = String(form.get("schoolStart") || "");
  const schoolEnd = String(form.get("schoolEnd") || "");
  const classDays = form.getAll("classDays").map(String);
  const className = String(form.get("className") || "").trim();
  const classStart = String(form.get("classStart") || "");
  const classEnd = String(form.get("classEnd") || "");
  const activityName = String(form.get("activity") || "").trim();
  const activityDays = form.getAll("activityDays").map(String);
  const activityStart = String(form.get("activityStart") || "");
  const activityEnd = String(form.get("activityEnd") || "");
  const wakeMinutes = minutesFromTime(wakeTime);
  const bedtimeMinutes = minutesFromTime(bedtime);
  const schoolStartMinutes = minutesFromTime(schoolStart);
  const schoolEndMinutes = minutesFromTime(schoolEnd);
  const classStartMinutes = minutesFromTime(classStart);
  const classEndMinutes = minutesFromTime(classEnd);
  const activityStartMinutes = minutesFromTime(activityStart);
  const activityEndMinutes = minutesFromTime(activityEnd);
  const schoolDays = form.getAll("schoolDays").map(String);

  if (!name || wakeMinutes === null || bedtimeMinutes === null || bedtimeMinutes <= wakeMinutes) {
    message.textContent = "Enter your name, and choose a bedtime later than your wake-up time.";
    return;
  }
  if (schoolStartMinutes === null || schoolEndMinutes === null || schoolEndMinutes <= schoolStartMinutes) {
    message.textContent = "Your school end time must be later than its start time.";
    return;
  }
  if (schoolDays.length && (schoolStartMinutes < wakeMinutes + 15 || schoolEndMinutes > bedtimeMinutes - 30)) {
    message.textContent = "Fit your school hours between your wake-up and wind-down times.";
    return;
  }
  if (classDays.length && (classStartMinutes === null || classEndMinutes === null || classEndMinutes <= classStartMinutes ||
    classStartMinutes < wakeMinutes + 15 || classEndMinutes > bedtimeMinutes - 30)) {
    message.textContent = "Set extra classes after your wake-up routine and before your wind-down time.";
    return;
  }
  if (activityName && activityDays.length && (activityStartMinutes === null || activityEndMinutes === null ||
    activityEndMinutes <= activityStartMinutes || activityStartMinutes < wakeMinutes + 15 || activityEndMinutes > bedtimeMinutes - 30)) {
    message.textContent = "Set your activity after your wake-up routine and before your wind-down time.";
    return;
  }
  const commitments = {};
  const addCommitment = (days, start, end, label) => {
    days.forEach((day) => {
      commitments[day] ||= [];
      commitments[day].push({ start, end, label });
    });
  };
  addCommitment(schoolDays, schoolStartMinutes, schoolEndMinutes, "school");
  addCommitment(classDays, classStartMinutes, classEndMinutes, "class");
  if (activityName) addCommitment(activityDays, activityStartMinutes, activityEndMinutes, "activity");
  const overlapDay = Object.entries(commitments).find(([, items]) =>
    items.some((item, index) => items.slice(index + 1).some((other) =>
      item.start < other.end && item.end > other.start
    ))
  )?.[0];
  if (overlapDay) {
    message.textContent = `Your school, class or activity times overlap on ${overlapDay}. Please adjust them.`;
    return;
  }

  const profile = {
    displayName: name.slice(0, 32),
    onboardingComplete: true,
    schoolDays,
    wakeTime,
    bedtime,
    schoolStart,
    schoolEnd,
    classDays,
    className: className.slice(0, 48),
    classStart,
    classEnd,
    activityName: activityName.slice(0, 48),
    activityDays,
    activityStart,
    activityEnd,
    studyHours: Number(form.get("studyHours")) || 2
  };
  const schedule = createPersonalSchedules(profile);
  submit.disabled = true;
  message.textContent = "Building and saving your private schedule…";
  try {
    await rhythmDb.collection("rhythm-users").doc(rhythmUser.uid).set({
      profile,
      schedule,
      state: collectSyncedRhythm(),
      updatedAt: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
    setActiveProfile(profile, schedule);
    closeScheduleOnboarding();
    renderActiveRhythm();
    showPersonalWelcome();
    document.querySelector("#authMessage").textContent = "Your personal schedule is ready and saved to your account.";
  } catch (error) {
    message.textContent = `Could not save your schedule: ${error.message || "Please try again."}`;
  } finally {
    submit.disabled = false;
  }
});

initializeCloudSync();

function renderSchedule() {
  timeline.innerHTML = "";
  const plan = currentSchedulePlan();
  plan.forEach((task, index) => {
    const row = document.createElement("article");
    row.className = "task-row";
    row.style.setProperty("--task-color", task.color);
    const isDone = rhythmStorage.getItem(storageKey(currentDay, index)) === "done";
    const isFinishable = canFinishTask(task.end);
    if (isDone) row.classList.add("done");
    const safeTitle = escapeHtml(task.title);
    const safeNote = escapeHtml(task.note);
    row.innerHTML = `
      <div class="task-dot"></div>
      <time class="task-time" datetime="${task.time}">
        <span class="time-start">${task.time}</span>
        <span class="time-end">${task.end}</span>
      </time>
      <div class="task-copy"><h3>${safeTitle}</h3><p>${safeNote}</p></div>
      <button class="task-check" type="button" aria-label="Mark ${safeTitle} ${isDone ? "incomplete" : "complete"}"${isFinishable || isDone ? "" : ` disabled title="Available after ${task.end}"`}">✓</button>`;
    row.querySelector(".task-check").addEventListener("click", () => {
      if (!row.classList.contains("done") && !canFinishTask(task.end)) return;
      row.classList.toggle("done");
      const done = row.classList.contains("done");
      rhythmStorage.setItem(storageKey(currentDay, index), done ? "done" : "");
      if (done) celebrateTask(row);
      updateProgress(done);
      saveRhythmToCloud().catch(reportCloudError);
    });
    timeline.appendChild(row);
  });
  updateProgress();
}

function celebrateTask(row) {
  row.classList.remove("just-completed");
  void row.offsetWidth;
  row.classList.add("just-completed");
  window.setTimeout(() => row.classList.remove("just-completed"), 700);

  const button = row.querySelector(".task-check");
  const rect = button.getBoundingClientRect();
  const colors = ["#9a82ff", "#ff9fc3", "#a6d8c7", "#e5ca7a", "#eeeadd"];
  playCelebrationSound("task");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const themeColors = activeEventTheme?.colors || colors;
  for (let index = 0; index < 12; index += 1) {
    const particle = document.createElement("i");
    const angle = (Math.PI * 2 * index) / 12;
    const distance = 42 + Math.random() * 28;
    particle.className = "completion-particle";
    particle.style.left = `${rect.left + rect.width / 2}px`;
    particle.style.top = `${rect.top + rect.height / 2}px`;
    particle.style.background = themeColors[index % themeColors.length];
    particle.style.setProperty("--particle-x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--particle-y", `${Math.sin(angle) * distance}px`);
    document.body.appendChild(particle);
    particle.addEventListener("animationend", () => particle.remove(), { once: true });
  }
}

function celebrateDay() {
  playCelebrationSound("day");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const colors = activeEventTheme?.colors || ["#9a82ff", "#ff9fc3", "#a6d8c7", "#e5ca7a", "#eeeadd"];
    for (let index = 0; index < 54; index += 1) {
      const confetti = document.createElement("i");
      confetti.className = "day-confetti";
      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.background = colors[index % colors.length];
      confetti.style.setProperty("--confetti-delay", `${Math.random() * .45}s`);
      confetti.style.setProperty("--confetti-duration", `${2.4 + Math.random() * 1.8}s`);
      confetti.style.setProperty("--confetti-drift", `${-100 + Math.random() * 200}px`);
      document.body.appendChild(confetti);
      confetti.addEventListener("animationend", () => confetti.remove(), { once: true });
    }
  }

  const toast = document.createElement("div");
  toast.className = "completion-toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `<span>Rhythm complete</span><strong>Day finished beautifully.</strong>`;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.classList.add("visible"), 20);
  window.setTimeout(() => {
    toast.classList.remove("visible");
    window.setTimeout(() => toast.remove(), 500);
  }, 3600);
}

function getWeekStartKey(date = calendarWeekStart) {
  return localDateKey(startOfWeek(date));
}

function celebrateWeek() {
  const celebrationKey = `my-rhythm-week-celebrated-${getWeekStartKey()}`;
  if (rhythmStorage.getItem(celebrationKey) === "done") return;

  for (let index = 0; index < 7; index += 1) {
    const date = new Date(calendarWeekStart);
    date.setDate(date.getDate() + index);
    if (rhythmStorage.getItem(`my-rhythm-completed-${localDateKey(date)}`) !== "done") return;
  }

  rhythmStorage.setItem(celebrationKey, "done");
  playCelebrationSound("week");
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const colors = activeEventTheme?.colors || ["#9a82ff", "#ff9fc3", "#a6d8c7", "#e5ca7a", "#eeeadd"];
    for (let index = 0; index < 90; index += 1) {
      const confetti = document.createElement("i");
      confetti.className = "day-confetti";
      confetti.style.left = `${Math.random() * 100}vw`;
      confetti.style.background = colors[index % colors.length];
      confetti.style.setProperty("--confetti-delay", `${Math.random() * .4}s`);
      confetti.style.setProperty("--confetti-duration", `${3 + Math.random() * 2}s`);
      confetti.style.setProperty("--confetti-drift", `${-140 + Math.random() * 280}px`);
      document.body.appendChild(confetti);
      confetti.addEventListener("animationend", () => confetti.remove(), { once: true });
    }
  }

  const existingToast = document.querySelector(".completion-toast");
  existingToast?.remove();
  const toast = document.createElement("div");
  toast.className = "completion-toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `<span>Week complete</span><strong>You showed up every day. Keep becoming stronger.</strong>`;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.classList.add("visible"), 20);
  window.setTimeout(() => {
    toast.classList.remove("visible");
    window.setTimeout(() => toast.remove(), 500);
  }, 5000);
}

function updateProgress(celebrate = false) {
  const doneCount = [...document.querySelectorAll(".task-row.done")].length;
  const total = currentSchedulePlan().length;
  const percent = Math.round(doneCount / total * 100);
  progress.style.width = `${percent}%`;
  if (percent === 100) {
    rhythmStorage.setItem(`my-rhythm-completed-${localDateKey(selectedCalendarDate)}`, "done");
    renderCalendar();
    if (celebrate) {
      celebrateDay();
      celebrateWeek();
    }
  } else {
    rhythmStorage.removeItem(`my-rhythm-completed-${localDateKey(selectedCalendarDate)}`);
    renderCalendar();
  }
  const streak = calculateRhythmStreak();
  progressText.textContent = `${percent}% complete${streak ? ` • ${streak} day streak` : ""}`;
}

let celebrationContext = null;

function playCelebrationSound(kind = "task") {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  celebrationContext ||= new AudioContextClass();
  if (celebrationContext.state === "suspended") celebrationContext.resume();

  const themeRoot = activeEventTheme?.root || 220;
  const patterns = {
    task: [themeRoot, themeRoot * 1.25],
    day: [themeRoot, themeRoot * 1.25, themeRoot * 1.5, themeRoot * 2],
    week: [themeRoot / 2, themeRoot * 0.75, themeRoot, themeRoot * 1.25, themeRoot * 1.5, themeRoot * 2]
  };
  const notes = patterns[kind] || patterns.task;
  notes.forEach((frequency, index) => {
    const start = celebrationContext.currentTime + index * (kind === "week" ? 0.09 : 0.06);
    const oscillator = celebrationContext.createOscillator();
    const overtone = celebrationContext.createOscillator();
    const gain = celebrationContext.createGain();
    oscillator.type = activeEventTheme?.id === "diwali" ? "triangle" : "sine";
    overtone.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    overtone.frequency.setValueAtTime(frequency * 2, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(kind === "week" ? 0.07 : 0.045, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);
    oscillator.connect(gain);
    overtone.connect(gain);
    gain.connect(celebrationContext.destination);
    oscillator.start(start);
    overtone.start(start);
    oscillator.stop(start + 0.52);
    overtone.stop(start + 0.52);
  });
}

function updateLiveClock() {
  const clock = document.querySelector("#liveClock");
  if (!clock) return;
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
}
updateLiveClock();
window.setInterval(updateLiveClock, 1000);

function calculateRhythmStreak() {
  let streak = 0;
  const cursorDate = new Date();
  while (true) {
    const key = localDateKey(cursorDate);
    if (rhythmStorage.getItem(`my-rhythm-completed-${key}`) !== "done") break;
    streak += 1;
    cursorDate.setDate(cursorDate.getDate() - 1);
  }
  return streak;
}

function renderRules() {
  if (!activeProfile?.legacyAccount) {
    rulesLabel.innerHTML = "YOUR <span>RHYTHM</span>";
    rulesGrid.innerHTML = [
      ["Make it realistic", "Your schedule is built around the times and commitments you shared. Leave room for travel and unexpected changes."],
      ["Focus, then reset", "Use focused study blocks, take short breaks and adjust the plan whenever your real day changes."],
      ["Protect your rest", "Keep a consistent wind-down routine. A sustainable plan works better than a perfect but exhausting one."]
    ].map((item, index) => `
      <article>
        <span>${String(index + 1).padStart(2, "0")}</span>
        <h3>${item[0]}</h3>
        <p>${item[1]}</p>
      </article>
    `).join("");
    return;
  }
  let ruleKey = "weekend";
  if (currentDay === "weekday" || currentDay === "friday") ruleKey = currentDay;
  if (currentDay === "saturday-school-half" || currentDay === "saturday-school-full") ruleKey = currentDay;

  const ruleSet = scheduleRules[ruleKey];
  rulesLabel.innerHTML = `${ruleSet.label} <span>RULES</span>`;
  rulesGrid.innerHTML = ruleSet.items.map((item, index) => `
    <article>
      <span>${String(index + 1).padStart(2, "0")}</span>
      <h3>${item[0]}</h3>
      <p>${item[1]}</p>
    </article>
  `).join("");
}

dayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const scheduleDay = tab.dataset.day;
    if (scheduleDay === "saturday-school-half" || scheduleDay === "saturday-school-full") {
      currentDay = scheduleDay;
      dayTabs.forEach((item) => {
        item.classList.toggle("active", item === tab);
        item.setAttribute("aria-selected", String(item === tab));
      });
      const saturday = new Date(calendarWeekStart);
      saturday.setDate(saturday.getDate() + 5);
      selectedCalendarDate = saturday;
      dayLabel.textContent = scheduleDay === "saturday-school-half" ? "SATURDAY / HALF DAY" : "SATURDAY / FULL DAY";
      renderSchedule();
      renderRules();
      renderCalendar();
      return;
    }
    let matchingDate = null;
    for (let index = 0; index < 7; index += 1) {
      const date = new Date(calendarWeekStart);
      date.setDate(date.getDate() + index);
      if (scheduleForDate(date) === scheduleDay) {
        if (scheduleDay !== "weekday" || (selectedCalendarDate.getDay() >= 1 && selectedCalendarDate.getDay() <= 4)) {
          matchingDate = date;
          if (localDateKey(date) === localDateKey(selectedCalendarDate)) break;
        }
      }
    }
    if (scheduleDay === "weekday" && selectedCalendarDate.getDay() >= 1 && selectedCalendarDate.getDay() <= 4) {
      matchingDate = new Date(selectedCalendarDate);
    }
    if (matchingDate) selectCalendarDay(matchingDate, false);
  });
});

const musicToggle = document.querySelector("#musicToggle");
let ambientContext = null;
let ambientTimer = null;
let ambientPlaying = false;
let ambientMaster = null;
let musicLimitTimer = null;
let lastMusicTick = Date.now();
const dailyMusicLimitSeconds = 2 * 60 * 60;

const ambientMelodies = [
  { name: "Quiet courage", root: 130.81, notes: [1, 1.125, 1.25, 1.5] },
  { name: "Morning focus", root: 146.83, notes: [1, 1.125, 1.3333, 1.5] },
  { name: "Soft determination", root: 164.81, notes: [1, 1.2, 1.3333, 1.5] },
  { name: "Dreamy progress", root: 110, notes: [1, 1.125, 1.25, 1.5, 1.3333] },
  { name: "Calm after effort", root: 174.61, notes: [1, 1.125, 1.3333, 1.5] }
];

function todayMelody() {
  return activeEventTheme ?
    { name: `${activeEventTheme.name} glow`, root: activeEventTheme.root, notes: activeEventTheme.notes } :
    ambientMelodies[[...localDateKey()].reduce((total, character) => total + character.charCodeAt(0), 0) % ambientMelodies.length];
}

function createAmbientTone(frequency, duration = 9, volume = 0.018) {
  if (!ambientContext || !ambientMaster) return;
  const now = ambientContext.currentTime;
  const oscillator = ambientContext.createOscillator();
  const overtone = ambientContext.createOscillator();
  const gain = ambientContext.createGain();
  const filter = ambientContext.createBiquadFilter();
  const shimmer = ambientContext.createOscillator();
  const shimmerGain = ambientContext.createGain();

  oscillator.type = "sine";
  overtone.type = "triangle";
  shimmer.type = "sine";
  oscillator.frequency.value = frequency;
  overtone.frequency.value = frequency * 1.5;
  shimmer.frequency.value = frequency * 2;
  filter.type = "lowpass";
  filter.frequency.value = 1100;
  shimmerGain.gain.value = 0.004;

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 1.6);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(filter);
  overtone.connect(filter);
  shimmer.connect(shimmerGain);
  shimmerGain.connect(filter);
  filter.connect(gain);
  gain.connect(ambientMaster);
  oscillator.start(now);
  overtone.start(now);
  shimmer.start(now);
  oscillator.stop(now + duration + 0.1);
  overtone.stop(now + duration + 0.1);
  shimmer.stop(now + duration + 0.1);
}

function playAmbientPattern() {
  if (!ambientPlaying) return;
  const melody = todayMelody();
  const step = Math.floor(ambientContext.currentTime / 5.2) % melody.notes.length;
  createAmbientTone(melody.root * melody.notes[step]);
}

function musicUsageKey() {
  return `my-rhythm-music-usage-${localDateKey()}`;
}

function getMusicUsageSeconds() {
  return Number(rhythmStorage.getItem(musicUsageKey()) || 0);
}

function saveMusicUsageSeconds(seconds) {
  rhythmStorage.setItem(musicUsageKey(), String(Math.min(dailyMusicLimitSeconds, Math.max(0, seconds))));
}

function isMusicLimitReached() {
  return getMusicUsageSeconds() >= dailyMusicLimitSeconds;
}

function formatMusicRemaining(seconds) {
  const remaining = Math.max(0, dailyMusicLimitSeconds - seconds);
  const totalMinutes = Math.ceil(remaining / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 || minutes > 0 ? `${hours}h ${String(minutes).padStart(2, "0")}m remaining today` : "Daily 2-hour music limit reached";
}

function updateMusicLimitUI() {
  const status = document.querySelector("#musicLimitStatus");
  const usedSeconds = getMusicUsageSeconds();
  const reached = usedSeconds >= dailyMusicLimitSeconds;
  if (status) {
    status.textContent = formatMusicRemaining(usedSeconds);
    status.classList.toggle("exhausted", reached);
  }
  document.querySelector("#musicSettings")?.classList.toggle("music-limit-reached", reached);
  document.querySelectorAll(".spotify-player-block").forEach((block) => {
    let lock = block.querySelector(".music-limit-lock");
    if (reached && !lock) {
      lock = document.createElement("div");
      lock.className = "music-limit-lock";
      lock.textContent = "Today's 2-hour music limit has ended. Playback returns at midnight.";
      block.appendChild(lock);
    } else if (!reached && lock) {
      lock.remove();
    }
  });
  if (reached) enforceMusicLimit();
}

function enforceMusicLimit() {
  if (ambientPlaying) stopAmbientMusic();
  document.querySelectorAll(".spotify-embed").forEach((embed) => {
    embed.removeAttribute("src");
  });
}

function isMusicPlaybackActive() {
  return ambientPlaying || (musicSettings?.classList.contains("open") && !document.hidden);
}

function tickMusicLimit() {
  const now = Date.now();
  const elapsed = Math.min(60, Math.floor((now - lastMusicTick) / 1000));
  lastMusicTick = now;
  if (elapsed <= 0 || document.hidden) return;
  if (isMusicPlaybackActive() && !isMusicLimitReached()) {
    saveMusicUsageSeconds(getMusicUsageSeconds() + elapsed);
    updateMusicLimitUI();
    saveRhythmToCloud().catch(reportCloudError);
  }
}

async function startAmbientMusic() {
  if (isMusicLimitReached()) {
    updateMusicLimitUI();
    throw new Error("Today's 2-hour music limit has been reached.");
  }
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) throw new Error("Web Audio is not supported by this browser.");

  if (!ambientContext) {
    ambientContext = new AudioContextClass();
    ambientMaster = ambientContext.createGain();
    const savedVolume = Number(rhythmStorage.getItem("my-rhythm-music-volume") ?? 55) / 100;
    ambientMaster.gain.value = savedVolume;
    ambientMaster.connect(ambientContext.destination);
  }
  if (ambientContext.state === "suspended") {
    await ambientContext.resume();
  }

  ambientPlaying = true;
  playAmbientPattern();
  ambientTimer = window.setInterval(playAmbientPattern, 5200);
}

function stopAmbientMusic() {
  ambientPlaying = false;
  window.clearInterval(ambientTimer);
}

musicToggle?.addEventListener("click", async () => {
  try {
    if (ambientPlaying) {
      stopAmbientMusic();
    } else {
      await startAmbientMusic();
    }

    musicToggle.classList.toggle("playing", ambientPlaying);
    musicToggle.setAttribute("aria-pressed", String(ambientPlaying));
    musicToggle.setAttribute("aria-label", ambientPlaying ? "Pause ambient music" : "Play ambient music");
    musicToggle.querySelector(".music-label").textContent = ambientPlaying ? "Music on" : "Play rhythm";
  } catch (error) {
    console.error(error);
    musicToggle.querySelector(".music-label").textContent = "Audio unavailable";
  }
});

const musicSettingsToggle = document.querySelector("#musicSettingsToggle");
const musicSettings = document.querySelector("#musicSettings");
const musicVolume = document.querySelector("#musicVolume");
const musicMood = document.querySelector("#musicMood");

musicMood.textContent = todayMelody().name;
const savedVolume = Number(rhythmStorage.getItem("my-rhythm-music-volume") ?? 55);
musicVolume.value = String(savedVolume);

musicSettingsToggle?.addEventListener("click", () => {
  const open = musicSettings.classList.toggle("open");
  musicSettings.setAttribute("aria-hidden", String(!open));
  document.querySelectorAll(".spotify-embed").forEach((embed) => {
    if (open && !isMusicLimitReached() && embed.dataset.src) {
      embed.src = embed.dataset.src;
    } else {
      embed.removeAttribute("src");
    }
  });
  updateMusicLimitUI();
});

musicVolume?.addEventListener("input", () => {
  rhythmStorage.setItem("my-rhythm-music-volume", musicVolume.value);
  if (ambientMaster) ambientMaster.gain.setTargetAtTime(Number(musicVolume.value) / 100, ambientContext.currentTime, 0.08);
});

lastMusicTick = Date.now();
updateMusicLimitUI();
if (!musicLimitTimer) musicLimitTimer = window.setInterval(tickMusicLimit, 1000);

const focusToggle = document.querySelector("#focusToggle");
const focusPanel = document.querySelector("#focusPanel");
const focusTime = document.querySelector("#focusTime");
const focusShortTime = document.querySelector("#focusShortTime");
const focusStart = document.querySelector("#focusStart");
const focusReset = document.querySelector("#focusReset");
let focusSeconds = 25 * 60;
let focusInterval = null;

function renderFocusTime() {
  const minutes = Math.floor(focusSeconds / 60);
  const seconds = focusSeconds % 60;
  const label = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  focusTime.textContent = label;
  focusShortTime.textContent = label;
  document.title = focusInterval ? `${label} • My Rhythm` : "My Rhythm";
}

focusToggle?.addEventListener("click", () => {
  const open = focusPanel.classList.toggle("open");
  focusPanel.setAttribute("aria-hidden", String(!open));
});

focusStart?.addEventListener("click", () => {
  if (focusInterval) {
    window.clearInterval(focusInterval);
    focusInterval = null;
    focusStart.textContent = "Start";
    document.title = "My Rhythm";
    return;
  }
  focusStart.textContent = "Pause";
  focusInterval = window.setInterval(() => {
    focusSeconds -= 1;
    if (focusSeconds <= 0) {
      window.clearInterval(focusInterval);
      focusInterval = null;
      focusSeconds = 25 * 60;
      focusStart.textContent = "Start";
      document.title = "My Rhythm";
    }
    renderFocusTime();
  }, 1000);
  renderFocusTime();
});

focusReset?.addEventListener("click", () => {
  window.clearInterval(focusInterval);
  focusInterval = null;
  focusSeconds = 25 * 60;
  focusStart.textContent = "Start";
  renderFocusTime();
});

const rescueToggle = document.querySelector("#rescueToggle");
const rescuePanel = document.querySelector("#rescuePanel");
const rescueBackdrop = document.querySelector("#rescueBackdrop");
const rescueClose = document.querySelector("#rescueClose");
const rescueReason = document.querySelector("#rescueReason");
const rescueCreate = document.querySelector("#rescueCreate");
const rescueResult = document.querySelector("#rescueResult");
let rescueTime = 60;
let rescuePriority = "school";
let rescueClassStatus = "normal";

function openRescuePanel() {
  rescuePanel.classList.add("open");
  rescueBackdrop.classList.add("open");
  rescuePanel.setAttribute("aria-hidden", "false");
  rescueReason.focus();
}

function closeRescuePanel() {
  rescuePanel.classList.remove("open");
  rescueBackdrop.classList.remove("open");
  rescuePanel.setAttribute("aria-hidden", "true");
}

rescueToggle.addEventListener("click", openRescuePanel);
rescueClose.addEventListener("click", closeRescuePanel);
rescueBackdrop.addEventListener("click", closeRescuePanel);

document.querySelectorAll("#timeOptions button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#timeOptions button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    rescueTime = Number(button.dataset.time);
  });
});

document.querySelectorAll("#priorityOptions button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#priorityOptions button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    rescuePriority = button.dataset.priority;
  });
});

document.querySelectorAll("#classStatusOptions button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#classStatusOptions button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    rescueClassStatus = button.dataset.status;
  });
});

function escapeRescueText(value) {
  const element = document.createElement("div");
  element.textContent = value;
  return element.innerHTML;
}

function formatClock(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
}

function createRescuePlan() {
  const reason = rescueReason.value.trim();
  const text = reason.toLowerCase();
  let priority = rescuePriority;
  let classStatus = rescueClassStatus;

  if (/class canceled|class cancelled/.test(text)) classStatus = "canceled";
  else if (/holiday|one week leave|week leave|classes leave|no class|classes off/.test(text)) classStatus = "leave";

  if (/tired|sick|ill|injury|headache|pain|exhaust/.test(text)) priority = "health";
  else if (/test|exam|homework|school|assignment/.test(text) && !/football/.test(text)) priority = "school";
  else if (/revision|revise/.test(text)) priority = "revision";
  else if (/jee|vedantu|question|math|physics|chemistry/.test(text)) priority = "jee";
  else if (/chore|plant|laundry|washing|clothes/.test(text)) priority = "chores";
  else if (/free time|extra time|excess time|nothing to do|diwali/.test(text)) priority = "extra";

  const start = new Date();
  start.setSeconds(0, 0);
  start.setMinutes(Math.ceil(start.getMinutes() / 15) * 15);

  let selected;
  let durations;

  if (rescueTime >= 180) {
    const breakMinutes = Math.round(rescueTime * 0.08 / 5) * 5;
    const studyMinutes = Math.round((rescueTime - breakMinutes * 2) * 0.34 / 5) * 5;
    const finalMinutes = rescueTime - studyMinutes * 2 - breakMinutes * 2;

    if (classStatus === "leave" || classStatus === "canceled" || priority === "extra") {
      selected = [
        ["Replace a missed class", "Continue your current class topic or review a previous lesson for one structured block."],
        ["Screen-free reset", "Drink water, stretch, walk or have a healthy snack."],
        ["Practice questions", "Attempt 8–12 questions from a current subject. Mark doubts instead of instantly checking solutions."],
        ["Move and recharge", "Take a proper break. Avoid social media scrolling and protect your attention."],
        ["Complete the remaining priority", "Use the final block for homework, revision, a difficult topic or one useful buffer task."]
      ];
      durations = [studyMinutes, breakMinutes, studyMinutes, breakMinutes, finalMinutes];
      if (priority !== "extra" && priority !== "jee") priority = "extra";
    } else if (priority === "school") {
      selected = [
        ["Urgent school work", "Complete one deadline, test preparation or correction task before starting anything else."],
        ["Quick reset", "Stand, drink water and look away from screens."],
        ["School revision block", "Study notes and recall the topic before checking the book."],
        ["Break and reset", "Eat, stretch or take a short walk."],
        ["Advance tomorrow", "Use the remaining time for homework, weak chapters or packing the next day's bag."]
      ];
      durations = [studyMinutes, breakMinutes, studyMinutes, breakMinutes, finalMinutes];
    } else if (priority === "revision") {
      selected = [
        ["Active recall", "Close the book and write what you remember from the first priority topic."],
        ["Recovery break", "Drink water and rest your eyes."],
        ["Revision sprint", "Review mistakes, formulas or definitions, then attempt one mixed set."],
        ["Reset break", "Walk, stretch or eat lightly."],
        ["Final consolidation", "Make a compact recap and schedule weak topics for the next few days."]
      ];
      durations = [studyMinutes, breakMinutes, studyMinutes, breakMinutes, finalMinutes];
    } else {
      selected = [
        ["Focused class or exam block", "Study an important topic and write a short concept summary."],
        ["Recovery break", "Drink water, stretch and leave the desk."],
        ["Problem-solving block", "Attempt progressively harder questions without checking solutions immediately."],
        ["Reset break", "Eat or walk so the next block is not rushed."],
        ["Homework and doubt buffer", "Finish urgent homework or record and solve the questions you found today."]
      ];
      durations = [studyMinutes, breakMinutes, studyMinutes, breakMinutes, finalMinutes];
    }
  } else {
    const firstMinute = Math.max(30, Math.min(rescueTime * 0.55, rescueTime - 15));
    const breakMinute = Math.max(5, Math.round(rescueTime * 0.08 / 5) * 5);
    const remaining = rescueTime - firstMinute - breakMinute;
    const plans = {
      school: [
        ["Start with the deadline", "Complete one urgent homework or revision task first. Use notes only after 10 minutes of trying."],
        ["Quick recovery", "Drink water, stretch, and look away from screens."],
        ["Finish or submit", "Complete corrections, pack the required books, and write tomorrow's first task on paper."]
      ],
      jee: [
        ["Solve one weak topic", "Open a topic you find difficult and attempt 3–5 focused questions without notes."],
        ["Correct the mistakes", "Check solutions, mark the exact mistake, and write one short rule to remember."],
        ["Lock the progress", "Solve one final question and make a two-minute recap for tomorrow."]
      ],
      revision: [
        ["Recall first", "Cover the notes and write down everything you remember from one topic."],
        ["Check the gaps", "Compare with notes and mark weak ideas rather than rereading passively."],
        ["Test yourself", "Answer five questions or explain the topic aloud from memory."]
      ],
      extra: [
        ["Use the free slot wisely", "Replace a missed class with one difficult topic, or finish the most urgent task."],
        ["Reset your energy", "Take 10 minutes away from screens and reset your desk."],
        ["Advance the week", "Finish pending work, practice weak questions, or prepare tomorrow's materials."]
      ],
      health: [
        ["Recover first", "Eat something light, hydrate, and take 10 minutes away from study and screens."],
        ["Gentle reset", "Do slow stretching or take a quiet walk. Stop immediately if anything hurts."],
        ["Safe mini-task", "Complete only the most urgent 20-minute task, then protect sleep."]
      ],
      chores: [
        ["Do the fastest chore", "Water the plants, collect clothes, or start washing—choose the one that blocks tomorrow."],
        ["Clean reset", "Put the room and school bag back in order for five minutes."],
        ["Return to priority", "Use the remaining time for the most important school task."]
      ]
    };
    selected = plans[priority];
    durations = [firstMinute, breakMinute, remaining];
  }

  let cursorTime = new Date(start);
  const steps = selected.map((step, index) => {
    const finish = new Date(cursorTime.getTime() + durations[index] * 60000);
    const result = `<article class="rescue-step"><time>${formatClock(cursorTime)}–${formatClock(finish)}</time><div><strong>${step[0]}</strong><p>${step[1]}</p></div></article>`;
    cursorTime = finish;
    return result;
  }).join("");

  const statusText = classStatus === "leave"
    ? "Class leave"
    : classStatus === "canceled"
      ? "Class canceled"
      : "Classes running";
  const reasonText = reason
    ? `Because: “${escapeRescueText(reason)}” · ${statusText}`
    : `A fresh plan based on today's changes. · ${statusText}`;
  rescueResult.innerHTML = `
    <div class="rescue-plan">
      <div class="rescue-plan-head"><h3>Your rescue plan</h3><span>${rescueTime} MINUTES</span></div>
      <p style="font-size:11px;line-height:1.6;opacity:.48;margin:0 0 12px">${reasonText}</p>
      ${steps}
    </div>`;
  rhythmStorage.setItem("my-rhythm-rescue-plan", rescueResult.innerHTML);
}

rescueCreate.addEventListener("click", createRescuePlan);
rescueReason.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) createRescuePlan();
});
const savedRescuePlan = rhythmStorage.getItem("my-rhythm-rescue-plan");
if (savedRescuePlan) rescueResult.innerHTML = savedRescuePlan;

const canvas = document.querySelector("#sky");
const context = canvas.getContext("2d");
let stars = [];

function resizeSky() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const colors = [
    "238,234,221",
    "154,130,255",
    "255,159,195",
    "166,216,199",
    "229,202,122"
  ];
  stars = Array.from({ length: 180 }, (_, index) => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    vx: (Math.random() - .5) * (index % 9 === 0 ? .32 : .14),
    vy: (Math.random() - .5) * (index % 7 === 0 ? .28 : .12),
    radius: index % 19 === 0 ? Math.random() * 1.8 + 1 : Math.random() * .75 + .25,
    alpha: Math.random() * .5 + .18,
    color: colors[index % colors.length],
    pulse: Math.random() * Math.PI * 2,
    pulseSpeed: Math.random() * .018 + .008
  }));
}

function drawSky() {
  context.clearRect(0, 0, innerWidth, innerHeight);
  stars.forEach((star) => {
    star.x += star.vx; star.y += star.vy;
    star.pulse += star.pulseSpeed;
    if (star.x < 0 || star.x > innerWidth) star.vx *= -1;
    if (star.y < 0 || star.y > innerHeight) star.vy *= -1;
    const flicker = star.alpha + Math.sin(star.pulse) * .12;
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(${star.color},${Math.max(.08, flicker)})`;
    if (star.radius > 1.4) {
      context.shadowBlur = 12;
      context.shadowColor = `rgba(${star.color},.45)`;
    } else {
      context.shadowBlur = 0;
    }
    context.fill();
  });
  context.shadowBlur = 0;
  requestAnimationFrame(drawSky);
}

window.addEventListener("resize", resizeSky);
resizeSky();
drawSky();
selectCalendarDay(new Date());
renderCalendar();

window.setInterval(() => {
  if (localDateKey(selectedCalendarDate) === localDateKey()) renderSchedule();
}, 60 * 1000);
