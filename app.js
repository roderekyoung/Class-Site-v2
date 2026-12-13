const STORAGE_KEY = "bernal_elar_demo_v7";
const THEME_KEY = "bernal_elar_theme_v1";
const AUTH_KEY = "bernal_elar_teacher_session";

const NINE_WEEKS = [
  "1st Nine Weeks",
  "2nd Nine Weeks",
  "3rd Nine Weeks",
  "4th Nine Weeks",
];

const ASSIGNMENT_CATEGORIES = [
  "All",
  "Classwork",
  "Homework",
  "Quiz",
  "Test",
  "Project",
];

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDj3sJmOpZpp7hjBFYkAGTHqDlbIaWK-As",
  authDomain: "class-site-v2.firebaseapp.com",
  projectId: "class-site-v2",
  storageBucket: "class-site-v2.firebasestorage.app",
  messagingSenderId: "610905343892",
  appId: "1:610905343892:web:c01cd17b46071f4502f181",
  measurementId: "G-X25LXQB2F9",
};

let fbApp = null;
let fbAuth = null;
let fbDb = null;
const cloudSyncedIds = {
  assignments: new Set(),
  news: new Set(),
  events: new Set(),
};

function isCloudEnabled() {
  return Boolean(
    fbDb &&
      fbAuth &&
      window.location.protocol !== "file:"
  );
}

const DEFAULT_DATA = {
  authorizedEmails: ["young.elar@bernalms.edu"],
  auditLog: [],
  school: "Bernal Middle School",
  room: "Room 214",
  teacher: "Mr. Young",
  email: "young.elar@bernalms.edu",
  conference: "3rd Period (10:15 – 11:00 AM)",
  tutoring: "Tue & Thu • 7:45 – 8:20 AM",
  nowReading: "Ender's Game",
  nowReadingDetail: "Chapters 4–6 • Theme & Internal Conflict",
  homeSubheading:
    "Everything families and students need in one clear spot—what we're reading, what's due next, and how to stay connected with Mr. Young.",
  homePhoto: "",
  newsBannerTitle: "The ELAR Weekly",
  newsBannerSubtitle: "Weekly classroom dispatches, flyers, and updates from Room 214.",
  currentQuarter: "2nd Nine Weeks",
  pinnedNote:
    "Bring your charged Chromebook and independent reading book daily. Ch. 1–4 Reading Check is this Friday!",
  dailyReminder:
    "15 minutes of independent reading every day — bring your spiral, charged Chromebook, and library book.",
  weeklyFocus:
    "Analyzing how dialogue and tough choices reveal character motivation in Ender's Game, plus writing text-evidence paragraphs.",
  wordOfWeek: {
    word: "Resilience",
    definition: "Recovering quickly from setbacks or adapting under pressure.",
  },
  classWins:
    "88% of students hit their weekly independent reading goal last week! Shoutout to every period for focused Socratic discussions.",
  reminders: [
    { label: "Thursday", text: "Library book check-out & renewal" },
    { label: "Daily", text: "15 minutes of independent reading" },
    { label: "Supplies", text: "Charged Chromebook + ELAR spiral" },
  ],
  teacherProfile: {
    photo: "",
    aboutMe:
      "Welcome to 8th Grade ELAR! I'm Mr. Young, and I believe every student can grow into a confident reader and clear, expressive writer when given great stories, practical tools, and an encouraging classroom community.",
    education: [
      "B.A. in English Language Arts & Literature",
      "Texas Certified Educator — ELAR (Grades 4–8)",
      "Ongoing training in Adolescent Literacy & Writing Workshop",
    ],
    teachingMethods: [
      "Interactive reading & annotation strategies students can apply to any text",
      "Small-group discussions and Socratic seminars where every voice counts",
      "Step-by-step writing feedback (Claim–Evidence–Reasoning & revision conferences)",
    ],
    whatToExpect: [
      "15 minutes of daily independent reading to build stamina and enjoyment",
      "Clear assignment breakdowns with examples and rubrics posted online",
      "High expectations paired with consistent support, retakes, and morning tutoring",
    ],
    funFacts: [
      "Favorite class novel to teach: Ender's Game",
      "Always has a coffee mug nearby and a stack of new book recommendations",
      "Loves sci-fi, audiobooks on long drives, and cheering on Bernal students",
    ],
    contactNote:
      "Email is the fastest way to reach me during the school day. I reply within 24 school hours—and students are always welcome to drop by morning tutoring without an appointment.",
  },
  parentResources: {
    subtitle: "How to reach me, stay up to date, and support your student's learning.",
    contactIntro:
      "Please feel free to reach out anytime with questions, concerns, or anything that could help me better support your student.",
    whatStudentsNeed: [
      "Charged Chromebook and charger every day",
      "ELAR spiral notebook, folder, and pen/pencil",
      "Independent reading book (brought daily)",
      "Check the class platform & Assignments tab regularly for missing work",
    ],
    supportAtHome: [
      "Ask what the class is currently reading or learning in ELAR",
      "Encourage a regular, quiet time and place for homework and reading",
      "Check the class platform together to track upcoming due dates",
      "Support with guiding questions, while letting students do their own thinking and writing",
    ],
    ifStudentNeedsHelp: [
      "Speak directly with Mr. Young in class or send a quick message",
      "Check the class platform and this site's Assignments tab for directions and examples",
      "Ask about missing work, retakes, and make-up opportunities right away",
      "Stop by morning tutoring (no appointment needed)",
    ],
    helpfulLinks: [
      { label: "District Calendar", note: "Add district link", url: "" },
      { label: "Student / Parent Portal", note: "Add portal link", url: "" },
      { label: "Class Platform (e.g., Google Classroom / Canvas)", note: "Add platform link", url: "" },
      { label: "Bernal Library Resources", note: "Add library link", url: "" },
      { label: "School Contact Information", note: "Add school contact link", url: "" },
    ],
    policies: [
      "Early pick-up & attendance changes go through the Bernal MS front office.",
      "Students have 3 school days per excused absence to turn in missed work without penalty.",
      "Retakes and quiz corrections are open during morning tutoring (Tue & Thu, 7:45 AM).",
    ],
    conferences:
      "Parent conferences are available during 3rd Period (10:15 – 11:00 AM) or before school by email request.",
    wishList: [
      "Facial tissues & hand sanitizer for flu season",
      "3×3 pastel sticky notes for novel annotations",
      "Standard #2 pencils and highlighters",
    ],
    wishlistUrl: "https://www.amazon.com/hz/wishlist/ls/XVETXXFGBBTS",
  },
  quarterOverviews: {
    "1st Nine Weeks": {
      title: "Narrative Writing & Story Elements",
      summary:
        "Students analyze plot structure, point of view, and conflict in short fiction, then craft a polished personal narrative with dialogue and sensory detail.",
    },
    "2nd Nine Weeks": {
      title: "Literary Analysis & Ender's Game",
      summary:
        "We are reading Ender's Game while practicing close reading, theme tracking, and Claim–Evidence–Reasoning (CER) paragraphs backed by text evidence.",
    },
    "3rd Nine Weeks": {
      title: "Argumentative Reading & Persuasive Speaking",
      summary:
        "Students evaluate claims, logical reasoning, and counterarguments across nonfiction articles before presenting a researched persuasive speech.",
    },
    "4th Nine Weeks": {
      title: "Poetry, Synthesis & Book Clubs",
      summary:
        "We wrap up 8th grade by exploring poetic devices, comparing themes across genres, and collaborating in student-led book clubs.",
    },
  },
  assignments: [
    {
      id: "a1-1",
      title: "Personal Narrative Brainstorm & Outline",
      quarter: "1st Nine Weeks",
      category: "Classwork",
      dueDate: "2026-09-04",
      points: 100,
      status: "completed",
      what: "Graphic organizer mapping out setting, conflict, and turning point.",
      required: "Completed outline chart in ELAR spiral.",
      example: "Focus on one small moment instead of a whole summer.",
    },
    {
      id: "a1-2",
      title: "Plot & Conflict Quick Check",
      quarter: "1st Nine Weeks",
      category: "Quiz",
      dueDate: "2026-09-18",
      points: 50,
      status: "completed",
      what: "10-question check over plot elements and point of view.",
      required: "Completed study guide notes.",
      example: "Identify internal vs. external conflict with text proof.",
    },
    {
      id: "a1-3",
      title: "Personal Narrative Final Draft",
      quarter: "1st Nine Weeks",
      category: "Project",
      dueDate: "2026-10-02",
      points: 100,
      status: "completed",
      what: "Polished 2-page personal narrative with sensory details and dialogue.",
      required: "Rough draft, peer review notes, and final typed copy.",
      example: "Check the dialogue punctuation anchor chart before submitting.",
    },
    {
      id: "a2-1",
      title: "Weekly Reading Log #12",
      quarter: "2nd Nine Weeks",
      category: "Homework",
      dueDate: "2026-12-14",
      points: 25,
      status: "completed",
      what: "Track 60 total minutes of independent reading outside class.",
      required: "Book title, pages read, and a 2-sentence reflection.",
      example: "Logged in Google Classroom under Week 15.",
    },
    {
      id: "a2-2",
      title: "Ender's Game Ch. 1–4 Annotation Check",
      quarter: "2nd Nine Weeks",
      category: "Classwork",
      dueDate: "2026-12-16",
      points: 100,
      status: "upcoming",
      what: "In-class check of sticky-note annotations and character traits.",
      required: "At least 2 annotations per chapter.",
      example: "Mark moments where Ender faces unfair expectations.",
    },
    {
      id: "a2-3",
      title: "Ender's Game Ch. 1–4 Reading Check",
      quarter: "2nd Nine Weeks",
      category: "Quiz",
      dueDate: "2026-12-18",
      points: 50,
      status: "upcoming",
      what: "Short 8-question comprehension & theme quiz in class.",
      required: "Completed Ch. 1–4 sticky-note annotations.",
      example: "Explain one way Ender adapts to Battle School pressure using text evidence.",
    },
    {
      id: "a2-4",
      title: "CER Paragraph: Character Motivation",
      quarter: "2nd Nine Weeks",
      category: "Homework",
      dueDate: "2026-12-22",
      points: 50,
      status: "upcoming",
      what: "One Claim-Evidence-Reasoning paragraph on Ender's decision in Ch. 5.",
      required: "1 strong claim, 1 cited quote, 2–3 sentences of reasoning.",
      example: "Example starter: 'Ender hides his frustration because...'",
    },
    {
      id: "a2-5",
      title: "Mid-Novel Literary Analysis Test",
      quarter: "2nd Nine Weeks",
      category: "Test",
      dueDate: "2027-01-08",
      points: 100,
      status: "upcoming",
      what: "Unit test covering theme, inference, and text evidence in Ch. 1–7.",
      required: "Review guide + vocabulary list.",
      example: "Includes 12 multiple-choice questions and 1 short constructed response.",
    },
    {
      id: "a3-1",
      title: "Argumentative Claim & Counterclaim Practice",
      quarter: "3rd Nine Weeks",
      category: "Classwork",
      dueDate: "2027-01-22",
      points: 100,
      status: "upcoming",
      what: "Partner workshop identifying strong claims and logical rebuttals.",
      required: "Annotated mentor article.",
      example: "Explain why a counterclaim makes your essay stronger.",
    },
    {
      id: "a3-2",
      title: "Persuasive Speech & Slide Deck",
      quarter: "3rd Nine Weeks",
      category: "Project",
      dueDate: "2027-02-19",
      points: 100,
      status: "upcoming",
      what: "3-minute persuasive presentation supported by two credible sources.",
      required: "Outline, works cited slide, and rubric checklist.",
      example: "Pick a community or school topic you genuinely care about.",
    },
    {
      id: "a4-1",
      title: "Poetry & Figurative Language Check",
      quarter: "4th Nine Weeks",
      category: "Quiz",
      dueDate: "2027-04-02",
      points: 50,
      status: "upcoming",
      what: "Analyze tone, metaphor, and sound devices across two short poems.",
      required: "TP-CASTT notes from class.",
      example: "Focus on how imagery shifts from stanza 1 to stanza 3.",
    },
    {
      id: "a4-2",
      title: "End-of-Year Book Club Showcase",
      quarter: "4th Nine Weeks",
      category: "Project",
      dueDate: "2027-05-14",
      points: 100,
      status: "upcoming",
      what: "Small-group multimedia book trailer and theme reflection.",
      required: "Group storyboard + individual reflection paragraph.",
      example: "Highlight the central theme without spoiling the ending.",
    },
  ],
  news: [
    {
      id: "n1",
      date: "Week of Dec 14",
      isoDate: "2026-12-14",
      title: "Diving Deeper into Ender's Game",
      body: "Students finished Chapters 1–3 and had awesome Socratic discussions about leadership vs. empathy. This week we move into Battle School (Ch. 4–6).",
      photo: "",
      photoCaption: "",
    },
    {
      id: "n2",
      date: "Week of Dec 7",
      isoDate: "2026-12-07",
      title: "Independent Reading Momentum",
      body: "88% of students hit their weekly reading target! Ask your student what book they're reading next.",
      photo: "",
      photoCaption: "",
    },
  ],
  events: [
    { id: "e1", date: "2026-12-15", title: "Morning Tutoring (7:45 AM)", kind: "event" },
    { id: "e2", date: "2026-12-17", title: "Library Day & Book Swap", kind: "event" },
    { id: "e3", date: "2026-12-23", title: "Winter Break — No School", kind: "noschool" },
    { id: "e4", date: "2026-12-24", title: "Winter Break — No School", kind: "noschool" },
    { id: "e5", date: "2026-12-25", title: "Winter Break — No School", kind: "noschool" },
    { id: "e6", date: "2027-01-04", title: "Staff Prep — No School", kind: "noschool" },
    { id: "e7", date: "2027-01-05", title: "3rd Nine Weeks Begins", kind: "deadline" },
  ],
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    return { ...structuredClone(DEFAULT_DATA), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function stripUndefined(value) {
  if (Array.isArray(value)) return value.map(stripUndefined);
  if (value && typeof value === "object") {
    const out = {};
    Object.keys(value).forEach((k) => {
      if (value[k] !== undefined) out[k] = stripUndefined(value[k]);
    });
    return out;
  }
  return value === undefined ? null : value;
}

async function saveState(data, skipCloudSync = false) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  if (!skipCloudSync && isCloudEnabled() && teacherSession && teacherSession.mode === "firebase") {
    if (!fbAuth?.currentUser) {
      manageSyncError = "Your Google sign-in expired. Please sign out and sign back in.";
      return;
    }
    isSyncingToCloud = true;
    try {
      await syncStateToCloud(data);
      manageSyncError = "";
    } catch (err) {
      console.error("Cloud sync failed:", err);
      manageSyncError = `Cloud sync failed (${err?.code || err?.message || "unknown error"}). Changes are saved locally on this device only.`;
    } finally {
      isSyncingToCloud = false;
    }
  }
}

async function syncCollection(colName, items, idFn) {
  const colRef = fbDb.collection(colName);
  const existingSnap = await colRef.get();
  const currentIds = new Set();
  const batch = fbDb.batch();

  items.forEach((item, index) => {
    const docId = String(idFn(item, index));
    currentIds.add(docId);
    batch.set(colRef.doc(docId), stripUndefined({ ...item, id: docId, sortIndex: index }));
  });

  existingSnap.docs.forEach((docSnap) => {
    if (!currentIds.has(docSnap.id)) {
      batch.delete(docSnap.ref);
    }
  });

  await batch.commit();
  cloudSyncedIds[colName] = currentIds;
}

async function syncStateToCloud(data) {
  if (!isCloudEnabled()) return;
  const activeEmail = (fbAuth?.currentUser?.email || "").trim().toLowerCase();
  if (!activeEmail || !getAuthorizedEmails().includes(activeEmail)) {
    throw new Error("Unauthorized Google account");
  }
  const configPayload = stripUndefined({
    school: data.school ?? "",
    room: data.room ?? "",
    teacher: data.teacher ?? "",
    email: data.email ?? "",
    conference: data.conference ?? "",
    tutoring: data.tutoring ?? "",
    nowReading: data.nowReading ?? "",
    nowReadingDetail: data.nowReadingDetail ?? "",
    homeSubheading: data.homeSubheading ?? "",
    homePhoto: data.homePhoto || "",
    newsBannerTitle: data.newsBannerTitle ?? "",
    newsBannerSubtitle: data.newsBannerSubtitle ?? "",
    currentQuarter: data.currentQuarter || "2nd Nine Weeks",
    pinnedNote: data.pinnedNote ?? "",
    dailyReminder: data.dailyReminder ?? "",
    weeklyFocus: data.weeklyFocus ?? "",
    wordOfWeek: data.wordOfWeek || DEFAULT_DATA.wordOfWeek,
    classWins: data.classWins ?? "",
    reminders: data.reminders || [],
    teacherProfile: data.teacherProfile || DEFAULT_DATA.teacherProfile,
    parentResources: data.parentResources || DEFAULT_DATA.parentResources,
    quarterOverviews: data.quarterOverviews || DEFAULT_DATA.quarterOverviews,
  });

  await fbDb.collection("site").doc("config").set(configPayload);
  await fbDb
    .collection("admin")
    .doc("access")
    .set({
      authorizedEmails: (data.authorizedEmails || DEFAULT_DATA.authorizedEmails).map((e) =>
        e.trim().toLowerCase()
      ),
    });

  await syncCollection("assignments", data.assignments || [], (a) => a.id);
  await syncCollection("news", data.news || [], (n, idx) => n.id || `news-${idx}`);
  await syncCollection("events", data.events || [], (ev, idx) => ev.id || `ev-${idx}`);
}

function applyCloudUpdateAndRender() {
  saveState(state, true);
  if (currentTab !== "manage") {
    renderAll();
  }
}

function subscribeCloudPublicData() {
  if (!isCloudEnabled()) return;

  fbDb.collection("site").doc("config").onSnapshot(
    (snap) => {
      if (isSyncingToCloud || !snap.exists) return;
      const cfg = snap.data();
      state = { ...state, ...cfg };
      activeQuarter = state.currentQuarter || activeQuarter;
      applyCloudUpdateAndRender();
    },
    (err) => console.warn("Site config listener error:", err)
  );

  fbDb.collection("assignments").onSnapshot(
    (snap) => {
      if (isSyncingToCloud || snap.empty && !cloudSyncedIds.assignments.size) {
        if (snap.empty && cloudSyncedIds.assignments.size) {
          state.assignments = [];
          cloudSyncedIds.assignments = new Set();
          applyCloudUpdateAndRender();
        }
        return;
      }
      state.assignments = snap.docs
        .map((d) => d.data())
        .sort((a, b) => (a.sortIndex ?? 0) - (b.sortIndex ?? 0));
      cloudSyncedIds.assignments = new Set(snap.docs.map((d) => d.id));
      applyCloudUpdateAndRender();
    },
    (err) => console.warn("Assignments listener error:", err)
  );

  fbDb.collection("news").onSnapshot(
    (snap) => {
      if (isSyncingToCloud) return;
      if (snap.empty && !cloudSyncedIds.news.size) return;
      state.news = snap.docs
        .map((d) => d.data())
        .sort((a, b) => (a.sortIndex ?? 0) - (b.sortIndex ?? 0));
      cloudSyncedIds.news = new Set(snap.docs.map((d) => d.id));
      applyCloudUpdateAndRender();
    },
    (err) => console.warn("News listener error:", err)
  );

  fbDb.collection("events").onSnapshot(
    (snap) => {
      if (isSyncingToCloud) return;
      if (snap.empty && !cloudSyncedIds.events.size) return;
      state.events = snap.docs
        .map((d) => d.data())
        .sort((a, b) => (a.sortIndex ?? 0) - (b.sortIndex ?? 0));
      cloudSyncedIds.events = new Set(snap.docs.map((d) => d.id));
      applyCloudUpdateAndRender();
    },
    (err) => console.warn("Events listener error:", err)
  );
}

async function loadCloudPublicData() {
  if (!isCloudEnabled()) return;
  try {
    const [configSnap, assignSnap, newsSnap, eventsSnap] = await Promise.all([
      fbDb.collection("site").doc("config").get({ source: "server" }).catch(() =>
        fbDb.collection("site").doc("config").get()
      ),
      fbDb.collection("assignments").get({ source: "server" }).catch(() =>
        fbDb.collection("assignments").get()
      ),
      fbDb.collection("news").get({ source: "server" }).catch(() =>
        fbDb.collection("news").get()
      ),
      fbDb.collection("events").get({ source: "server" }).catch(() =>
        fbDb.collection("events").get()
      ),
    ]);

    if (configSnap.exists) {
      const cfg = configSnap.data();
      state = {
        ...state,
        ...cfg,
        assignments: assignSnap.docs
          .map((d) => d.data())
          .sort((a, b) => (a.sortIndex ?? 0) - (b.sortIndex ?? 0)),
        news: newsSnap.docs
          .map((d) => d.data())
          .sort((a, b) => (a.sortIndex ?? 0) - (b.sortIndex ?? 0)),
        events: eventsSnap.docs
          .map((d) => d.data())
          .sort((a, b) => (a.sortIndex ?? 0) - (b.sortIndex ?? 0)),
      };
      cloudSyncedIds.assignments = new Set(assignSnap.docs.map((d) => d.id));
      cloudSyncedIds.news = new Set(newsSnap.docs.map((d) => d.id));
      cloudSyncedIds.events = new Set(eventsSnap.docs.map((d) => d.id));
      activeQuarter = state.currentQuarter || activeQuarter;
      saveState(state, true);
      if (currentTab !== "manage") renderAll();
    }
  } catch (err) {
    console.warn("Could not load Firestore public data:", err);
  }
}

async function loadCloudAdminData() {
  if (!isCloudEnabled()) return;
  const [accessSnap, auditSnap] = await Promise.all([
    fbDb.collection("admin").doc("access").get(),
    fbDb.collection("auditLog").orderBy("createdAtMs", "desc").limit(100).get(),
  ]);
  if (accessSnap.exists && Array.isArray(accessSnap.data().authorizedEmails)) {
    state.authorizedEmails = accessSnap.data().authorizedEmails;
  }
  state.auditLog = auditSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
  saveState(state, true);
}

async function writeCloudAuditEntry(email, name, status, detail) {
  if (!isCloudEnabled()) return;
  try {
    await fbDb.collection("auditLog").add({
      email: (email || "").trim().toLowerCase(),
      name: name || "",
      status,
      detail: detail || "",
      timestamp: new Date().toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
      createdAtMs: Date.now(),
    });
  } catch (err) {
    console.warn("Audit log write skipped:", err);
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(AUTH_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(session) {
  if (session) localStorage.setItem(AUTH_KEY, JSON.stringify(session));
  else localStorage.removeItem(AUTH_KEY);
}

let state = loadState();
let teacherSession = loadSession();
let currentTab = "home";
let previousTab = "home";
let activeQuarter = state.currentQuarter || "2nd Nine Weeks";
let assignmentCategory = "All";
let expandedAssignmentId = null;
let activeManageTab = "home";
let manageSavedNotice = null;
let manageSyncError = "";
let authDeniedMessage = "";
let isSyncingToCloud = false;
let pendingTransitionDir = null; // "left" | "right" | null
let pendingHomePhotoData = null;

const TAB_ORDER = ["home", "about", "assignments", "news", "calendar", "parents", "manage"];
let pendingTeacherPhotoData = null;
let pendingNewsPhotoData = "";
let pendingBlankCopyData = "";
let pendingBlankCopyName = "";
let countdownIntervalId = null;
let activeSpotlightSection = null;
const openStickyIds = new Set(["sn-contact"]);
let activeModalTriggerEl = null;
let openModalAssignmentId = null;

const TODAY_DATE = new Date();
let calendarUserSelectedMode = false;
let calendarMode = window.innerWidth <= 768 ? "week" : "month"; // "month" | "week" | "biweekly"
let calendarCursor = new Date(TODAY_DATE.getFullYear(), TODAY_DATE.getMonth(), 1);
let weekStart = getSundayOfWeek(TODAY_DATE);
let biweeklyStart = getSundayOfWeek(TODAY_DATE);
let selectedCalendarDate = toIsoDate(TODAY_DATE);

// Northside ISD 2026-2027 Academic Calendar (approved 12/09/25), from nisd.net/schools/calendars
const NISD_2026_2027_CALENDAR = [
  { date: "2026-08-03", endDate: "2026-08-07", kind: "noschool", title: "Teacher work days", note: "Professional days for staff before the first day of school." },
  { date: "2026-08-10", kind: "event", title: "First day of school", note: "1st grading period and 1st semester begin." },
  { date: "2026-09-07", kind: "noschool", title: "Labor Day (no school)", note: "Northside ISD Holiday" },
  { date: "2026-10-08", kind: "deadline", title: "1st grading period ends" },
  { date: "2026-10-09", kind: "noschool", title: "Student holiday", note: "Student holiday / teacher exchange day." },
  { date: "2026-10-12", kind: "noschool", title: "Student holiday", note: "Student holiday / teacher exchange day." },
  { date: "2026-10-13", kind: "noschool", title: "Student holiday · 2nd grading period begins", note: "Student holiday / teacher planning day. 2nd grading period begins." },
  { date: "2026-11-03", kind: "noschool", title: "Student holiday", note: "Student holiday / staff development." },
  { date: "2026-11-23", endDate: "2026-11-27", kind: "noschool", title: "Thanksgiving break", note: "Northside ISD Holiday" },
  { date: "2026-12-18", kind: "deadline", title: "2nd grading period & 1st semester end" },
  { date: "2026-12-21", endDate: "2027-01-01", kind: "noschool", title: "Winter break", note: "Northside ISD Holiday" },
  { date: "2027-01-04", kind: "noschool", title: "Student holiday · 3rd grading period & 2nd semester begin", note: "Student holiday / teacher planning day. 3rd grading period and 2nd semester begin." },
  { date: "2027-01-18", kind: "noschool", title: "Martin Luther King Jr. Day (no school)" },
  { date: "2027-02-12", kind: "noschool", title: "Holiday (Presidents' Day weekend, no school)" },
  { date: "2027-02-15", kind: "noschool", title: "Presidents' Day (no school)" },
  { date: "2027-02-16", kind: "noschool", title: "Bad weather makeup day / student holiday", note: "Bad weather makeup day if needed; otherwise a student holiday / staff development day." },
  { date: "2027-03-05", kind: "deadline", title: "3rd grading period ends" },
  { date: "2027-03-08", endDate: "2027-03-12", kind: "noschool", title: "Spring break", note: "Northside ISD Holiday" },
  { date: "2027-03-15", kind: "noschool", title: "Student holiday · 4th grading period begins", note: "Student holiday / teacher planning day. 4th grading period begins." },
  { date: "2027-03-26", kind: "noschool", title: "Good Friday (no school)" },
  { date: "2027-03-29", kind: "noschool", title: "Easter Monday (no school)" },
  { date: "2027-04-23", kind: "noschool", title: "Battle of Flowers holiday (no school)" },
  { date: "2027-05-26", kind: "event", title: "Last day of school", note: "4th grading period and 2nd semester end." },
  { date: "2027-05-27", kind: "event", title: "Teacher work day" },
  { date: "2027-05-31", kind: "noschool", title: "Memorial Day (no school)" },
  { date: "2027-06-18", kind: "noschool", title: "Juneteenth observed (no school)" },
  { date: "2027-07-05", kind: "noschool", title: "Independence Day observed (no school)" },
].map((e, i) => ({ id: "nisd-" + i, ...e }));

function toIsoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getSundayOfWeek(d) {
  const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  copy.setDate(copy.getDate() - copy.getDay());
  return copy;
}

function formatDueDate(isoDate) {
  if (!isoDate) return "TBD";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const dateObj = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  if (Number.isNaN(dateObj.getTime())) return isoDate;
  return dateObj.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function sortChronologically(list) {
  return [...list].sort((a, b) =>
    (a.dueDate || "9999-12-31").localeCompare(b.dueDate || "9999-12-31")
  );
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "Meet Your Teacher" },
  { id: "assignments", label: "Assignments" },
  { id: "news", label: "Weekly News" },
  { id: "calendar", label: "Calendar" },
  { id: "parents", label: "Parent Resources" },
];

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerpNum = (a, b, t) => a + (b - a) * t;
const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

let eclipseProgress = 0; // 0 = dark (moon), 1 = light (sun)
let eclipseRafId = 0;

function setEclipseVisual(u) {
  const tt = document.getElementById("theme-toggle-btn");
  if (!tt) return;
  eclipseProgress = u;
  tt.style.setProperty("--p", u.toFixed(4));
  const glow = Math.sin(Math.PI * u);
  tt.style.setProperty("--g", glow.toFixed(4));

  const icon = tt.querySelector(".tt-icon");
  if (icon) {
    const MOON = [255, 246, 220];
    const SUN = [74, 53, 18];
    const rgb = MOON.map((m, i) => Math.round(lerpNum(m, SUN[i], u)));
    icon.style.color = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`;
  }

  const cut = document.getElementById("ttcut");
  const disc = document.getElementById("ttdisc");
  const g = document.getElementById("ttg");
  const rays = document.querySelectorAll("#ttrays [data-r]");

  if (cut) {
    cut.setAttribute("cx", lerpNum(16.5, 26.5, u).toFixed(2));
    cut.setAttribute("cy", lerpNum(7.5, 2.5, u).toFixed(2));
    cut.setAttribute("r", lerpNum(5.8, 0, clamp01(u * 1.15)).toFixed(2));
  }
  if (disc) {
    disc.setAttribute("r", lerpNum(6.5, 4.9, u).toFixed(2));
  }
  if (g) {
    g.setAttribute("transform", `rotate(${(u * 90).toFixed(1)} 12 12)`);
  }
  rays.forEach((line, idx) => {
    const start = 0.32 + idx * 0.035;
    const rp = clamp01((u - start) / (1 - start));
    line.style.opacity = rp.toFixed(3);
    line.setAttribute("y1", lerpNum(4.5, 1.4, rp).toFixed(2));
    line.setAttribute("y2", lerpNum(4.8, 3.8, rp).toFixed(2));
  });
}

function animateEclipseTo(target) {
  if (eclipseRafId) cancelAnimationFrame(eclipseRafId);
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setEclipseVisual(target);
    return;
  }
  const startVal = eclipseProgress;
  const startTime = performance.now();
  const DUR = 1400;
  const tick = (now) => {
    const raw = clamp01((now - startTime) / DUR);
    const eased = easeOutExpo(raw);
    setEclipseVisual(lerpNum(startVal, target, eased));
    if (raw < 1) {
      eclipseRafId = requestAnimationFrame(tick);
    } else {
      eclipseRafId = 0;
    }
  };
  eclipseRafId = requestAnimationFrame(tick);
}

function applyTheme(theme, withSweep = false) {
  const next = theme === "light" ? "light" : "dark";
  const targetU = next === "light" ? 1 : 0;
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle-btn");

  const commit = () => {
    root.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    if (btn) {
      btn.setAttribute("aria-checked", next === "dark" ? "true" : "false");
    }
  };

  if (!withSweep) {
    commit();
    setEclipseVisual(targetU);
    return;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && typeof document.startViewTransition === "function") {
    root.setAttribute("data-sweep", next === "light" ? "rtl" : "ltr");
    root.classList.add("theme-vt");
    const bar = document.createElement("div");
    bar.className = "sweepbar";
    document.body.appendChild(bar);
    const vt = document.startViewTransition(() => {
      commit();
    });
    animateEclipseTo(targetU);
    vt.finished.finally(() => {
      root.classList.remove("theme-vt");
      root.removeAttribute("data-sweep");
      bar.remove();
    });
  } else {
    root.classList.add("theme-fade");
    commit();
    animateEclipseTo(targetU);
    setTimeout(() => root.classList.remove("theme-fade"), 700);
  }
}

function sweepClockHand() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const line = document.querySelector(".clockhand .line");
  const head = document.querySelector(".clockhand .head");
  if (!line || !head) return;
  line.animate(
    [
      { transform: "scaleX(0)", opacity: 0.9 },
      { transform: "scaleX(1)", opacity: 1 },
      { transform: "scaleX(1)", opacity: 0 },
    ],
    { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
  );
  head.animate(
    [
      { left: "0%", opacity: 0.95 },
      { left: "100%", opacity: 1 },
      { left: "100%", opacity: 0 },
    ],
    { duration: 560, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
  );
}

function updateScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const pct = clamp01(window.scrollY / max) * 100;
  bar.style.width = `${pct.toFixed(1)}%`;
}

function renderManageButtons() {
  ["header-manage-btn", "footer-manage-btn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.textContent = "Manage";
    btn.classList.toggle("is-active", currentTab === "manage");
    btn.style.borderColor = currentTab === "manage" ? "var(--gold)" : "";
  });
}

function navigateToTab(nextTab) {
  if (!nextTab || nextTab === currentTab) return;
  const oldIdx = TAB_ORDER.indexOf(currentTab);
  const newIdx = TAB_ORDER.indexOf(nextTab);
  pendingTransitionDir = newIdx >= oldIdx ? "right" : "left";
  currentTab = nextTab;
  document.getElementById("mobile-nav")?.classList.remove("is-open");
  sweepClockHand();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function positionDesktopNavIndicator() {
  const desktopNav = document.getElementById("desktop-nav");
  if (!desktopNav) return;
  const indicator = desktopNav.querySelector(".nav-pill-indicator");
  const activeBtn = desktopNav.querySelector(".nav-btn.is-active");
  if (!indicator) return;
  if (!activeBtn || desktopNav.offsetParent === null) {
    indicator.style.opacity = "0";
    return;
  }
  indicator.style.opacity = "1";
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
}

function renderNav() {
  const desktopNav = document.getElementById("desktop-nav");
  const mobileNav = document.getElementById("mobile-nav");

  if (!desktopNav.querySelector(".nav-btn")) {
    const desktopHtml =
      `<span class="nav-pill-indicator" aria-hidden="true"></span>` +
      NAV_ITEMS.map(
        (item) => `
          <button type="button" class="nav-btn" data-tab="${item.id}">
            ${item.label}
          </button>
        `
      ).join("");
    desktopNav.innerHTML = desktopHtml;

    mobileNav.innerHTML = NAV_ITEMS.map(
      (item) => `
        <button type="button" class="nav-btn" data-tab="${item.id}">
          ${item.label}
        </button>
      `
    ).join("");

    [desktopNav, mobileNav].forEach((navEl) => {
      navEl.querySelectorAll("[data-tab]").forEach((btn) => {
        btn.addEventListener("click", () => navigateToTab(btn.dataset.tab));
      });
    });
  }

  [desktopNav, mobileNav].forEach((navEl) => {
    navEl.querySelectorAll("[data-tab]").forEach((btn) => {
      const isActive = btn.dataset.tab === currentTab;
      btn.classList.toggle("is-active", isActive);
      if (isActive) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  });

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  if (mobileMenuBtn) {
    mobileMenuBtn.setAttribute("aria-expanded", mobileNav.classList.contains("is-open") ? "true" : "false");
  }

  requestAnimationFrame(positionDesktopNavIndicator);
}

function getDueEndTimestampMs(isoDate) {
  if (!isoDate) return null;
  const parts = isoDate.split("-");
  if (parts.length !== 3) return null;
  const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 23, 59, 59, 999);
  return Number.isNaN(dt.getTime()) ? null : dt.getTime();
}

function getNextCountdownAssignment() {
  const nowMs = Date.now();
  const ordered = sortChronologically(state.assignments || []);
  const futureMatch = ordered.find((a) => {
    const dueMs = getDueEndTimestampMs(a.dueDate);
    return dueMs && dueMs > nowMs;
  });
  return futureMatch || ordered.find((a) => a.status === "upcoming") || ordered[0] || null;
}

function updateLiveCountdownEl() {
  const el = document.getElementById("ela-countdown");
  if (!el) return;
  const targetMs = Number(el.dataset.dueMs);
  if (!targetMs || Number.isNaN(targetMs)) {
    el.innerHTML = `<span class="mini-item-meta">No active due date</span>`;
    return;
  }
  const diff = Math.max(0, targetMs - Date.now());
  if (diff === 0) {
    el.innerHTML = `<span class="due-soon-pill">Due Today</span>`;
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  el.innerHTML = `${days}d ${String(hours).padStart(2, "0")}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
}

function startLiveCountdown() {
  if (countdownIntervalId) {
    clearInterval(countdownIntervalId);
    countdownIntervalId = null;
  }
  const el = document.getElementById("ela-countdown");
  if (!el) return;
  updateLiveCountdownEl();
  countdownIntervalId = setInterval(updateLiveCountdownEl, 1000);
}

function buildHeroSilk() {
  const svg = document.getElementById("home-silk");
  if (!svg) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const waves = [
    {
      d: "M0 240 C 320 150, 620 330, 960 220 C 1220 140, 1340 240, 1440 210 L1440 760 L0 760 Z",
      d2: "M0 265 C 340 310, 640 165, 980 250 C 1210 310, 1340 195, 1440 245 L1440 760 L0 760 Z",
      opacity: "0.08",
      dur: "18s",
    },
    {
      d: "M0 360 C 360 280, 720 440, 1080 340 C 1260 290, 1360 360, 1440 335 L1440 760 L0 760 Z",
      d2: "M0 340 C 360 420, 720 270, 1080 375 C 1260 420, 1360 310, 1440 365 L1440 760 L0 760 Z",
      opacity: "0.06",
      dur: "24s",
    },
    {
      d: "M0 490 C 380 420, 760 560, 1140 460 C 1290 420, 1380 480, 1440 455",
      d2: "M0 470 C 380 540, 760 410, 1140 500 C 1290 540, 1380 435, 1440 485",
      opacity: "0.18",
      stroke: true,
      dur: "20s",
    },
  ];

  svg.innerHTML = waves
    .map((w) =>
      w.stroke
        ? `<path d="${w.d}" fill="none" stroke="var(--gold)" stroke-width="1.4" opacity="${w.opacity}">
            ${reduced ? "" : `<animate attributeName="d" values="${w.d};${w.d2};${w.d}" dur="${w.dur}" repeatCount="indefinite" />`}
           </path>`
        : `<path d="${w.d}" fill="var(--gold)" opacity="${w.opacity}">
            ${reduced ? "" : `<animate attributeName="d" values="${w.d};${w.d2};${w.d}" dur="${w.dur}" repeatCount="indefinite" />`}
           </path>`
    )
    .join("");
}

function playHeroIntro() {
  const ticksG = document.getElementById("hero-ticks");
  if (ticksG && !ticksG.childElementCount) {
    let ticksHtml = "";
    for (let i = 0; i < 60; i++) {
      const major = i % 5 === 0;
      const r1 = major ? 190 : 194;
      const r2 = 200;
      const deg = i * 6;
      ticksHtml += `<line x1="210" y1="${210 - r1}" x2="210" y2="${210 - r2}" stroke="var(--gold)" stroke-width="${major ? "2" : "1"}" opacity="${major ? "0.65" : "0.28"}" transform="rotate(${deg} 210 210)"/>`;
    }
    ticksG.innerHTML = ticksHtml;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ringCircle = document.getElementById("hero-ring-c");
  if (ringCircle) {
    const r = Number(ringCircle.getAttribute("r") || 188);
    const circ = 2 * Math.PI * r;
    ringCircle.style.strokeDasharray = String(circ);
    if (reduced) {
      ringCircle.style.strokeDashoffset = "0";
    } else {
      ringCircle.style.strokeDashoffset = String(circ);
      ringCircle.animate(
        [{ strokeDashoffset: String(circ) }, { strokeDashoffset: "0" }],
        { duration: 1150, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
    }
  }

  const h1 = document.getElementById("hero-title");
  if (h1) {
    const words = [
      { text: "8th", hl: false },
      { text: "Grade", hl: false },
      { text: "English", hl: false },
      { text: "Language", hl: false },
      { text: "Arts", hl: false },
      { text: "&amp;", hl: false },
      { text: "Reading", hl: true },
    ];
    h1.innerHTML = words
      .map((w, idx) => {
        const inner = w.hl ? `<span class="hl" id="hero-reading-hl">${w.text}</span>` : w.text;
        return `<span class="w" style="transition-delay:${reduced ? 0 : idx * 55}ms">${inner}</span>`;
      })
      .join(" ");

    requestAnimationFrame(() => {
      h1.querySelectorAll(".w").forEach((el) => el.classList.add("in"));
      const hlEl = document.getElementById("hero-reading-hl");
      if (hlEl) {
        if (reduced) hlEl.classList.add("in");
        else setTimeout(() => hlEl.classList.add("in"), 420);
      }
    });
  }

  const root = document.getElementById("app-main");
  if (root) {
    const rises = root.querySelectorAll(".rise");
    rises.forEach((el, idx) => {
      if (reduced) el.classList.add("in");
      else setTimeout(() => el.classList.add("in"), 90 + idx * 70);
    });
  }
}

function initCardCountUpsAndTilt() {
  const cards = document.querySelectorAll(".nav-feature-card");
  if (!cards.length) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const animateNum = (card) => {
    if (card.dataset.counted === "1") return;
    card.dataset.counted = "1";
    const numEl = card.querySelector(".n");
    const target = Number(card.dataset.n || 1);
    if (!numEl) return;
    if (reduced) {
      numEl.textContent = String(target).padStart(2, "0");
      return;
    }
    let step = 0;
    const totalSteps = 12;
    const timer = setInterval(() => {
      step++;
      const cur = Math.max(1, Math.round((step / totalSteps) * target));
      numEl.textContent = String(cur).padStart(2, "0");
      if (step >= totalSteps) {
        numEl.textContent = String(target).padStart(2, "0");
        clearInterval(timer);
      }
    }, 35);
  };

  if ("IntersectionObserver" in window && !reduced) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateNum(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    cards.forEach((c) => obs.observe(c));
  } else {
    cards.forEach(animateNum);
  }

  if (!reduced) {
    cards.forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
}

function initPointerGlow() {
  const glowTargets = document.querySelectorAll(
    ".hcard, .mcard, .ncard, .overview, .notice, .nav-feature-card, .today-strip"
  );
  glowTargets.forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
      el.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    });
  });
}

function renderPlaceholderAvatar() {
  return `
    <div class="ph-inner">
      <div class="ph-avatar-icon" aria-hidden="true">
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="24" r="12" stroke="currentColor" stroke-width="2.4"/>
          <path d="M12 54c2.8-10 11.2-15 20-15s17.2 5 20 15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
        </svg>
      </div>
      <span class="ph-txt">Placeholder Photo</span>
    </div>
  `;
}

function renderHome() {
  const orderedUpcoming = sortChronologically(
    state.assignments.filter((a) => a.status === "upcoming")
  );
  const nextAssignment = getNextCountdownAssignment() || orderedUpcoming[0];
  const nextDueMs = nextAssignment ? getDueEndTimestampMs(nextAssignment.dueDate) : "";
  const dailyReminderText =
    state.dailyReminder ||
    state.pinnedNote ||
    (state.reminders && state.reminders[0] ? `${state.reminders[0].label}: ${state.reminders[0].text}` : "");

  const homeSubtext =
    state.homeSubheading !== undefined
      ? state.homeSubheading
      : DEFAULT_DATA.homeSubheading;

  return `
    <section class="hero" aria-label="Classroom introduction">
      <svg class="silk" id="home-silk" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true"></svg>
      <div class="hero-in">
        <div class="hero-copy">
          <div class="eyebrow rise">
            <span>${escapeHtml(state.school)} • ${escapeHtml(state.room)}</span>
          </div>
          <h1 id="hero-title" aria-label="8th Grade English Language Arts &amp; Reading">
            8th Grade English Language Arts &amp; <span class="hl">Reading</span>
          </h1>
          ${homeSubtext ? `<p class="lede rise">${escapeHtml(homeSubtext)}</p>` : ""}
          <div class="btns rise">
            <button type="button" class="btn p" data-tab="assignments">
              This week's assignments →
            </button>
            <button type="button" class="btn s" data-tab="about">
              Meet Your Teacher
            </button>
          </div>
        </div>

        <div class="hero-visual">
          <div class="ringwrap">
            <svg class="ring" viewBox="0 0 420 420" aria-hidden="true">
              <circle cx="210" cy="210" r="188" fill="none" stroke="rgba(197,179,88,0.16)" stroke-width="1"/>
              <g id="hero-ticks"></g>
              <circle id="hero-ring-c" cx="210" cy="210" r="188" fill="none" stroke="var(--gold)" stroke-width="2.2" stroke-linecap="round" transform="rotate(-90 210 210)"/>
              <g class="orbit">
                <circle cx="210" cy="22" r="5" fill="var(--gold2)"/>
              </g>
            </svg>
            <div class="hero-circle-photo" id="homePhotoWrap">
              ${
                state.homePhoto
                  ? `<img src="${escapeHtml(state.homePhoto)}" alt="${escapeHtml(state.teacher)}" />`
                  : renderPlaceholderAvatar()
              }
            </div>
          </div>

          <div class="hcard h-next" data-tab="assignments" role="button" tabindex="0">
            <div class="hero-kicker"><span class="dot" aria-hidden="true"></span>Next Up</div>
            <b>${nextAssignment ? escapeHtml(nextAssignment.title) : "Nothing due yet"}</b>
            <span class="hero-meta">
              ${
                nextAssignment
                  ? `Due ${escapeHtml(formatDueDate(nextAssignment.dueDate))} • Click for details`
                  : "No upcoming assignments posted"
              }
            </span>
          </div>

          <div class="hcard h-read" data-tab="news" role="button" tabindex="0">
            <div class="hero-kicker"><span class="dot d2" aria-hidden="true"></span>Now Reading</div>
            <b>${escapeHtml(state.nowReading || "No book posted yet")}</b>
            <span class="hero-meta">${escapeHtml(state.nowReadingDetail || "Class novel study")}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="today-strip" aria-label="Today in ELA">
      <div class="today-h">
        <span class="tclock" aria-hidden="true"></span>
        <span>Today in ELA</span>
      </div>

      <div class="tcell">
        <div class="tk">1 • This Week's Focus</div>
        <strong>${escapeHtml(state.weeklyFocus || "No weekly focus posted yet.")}</strong>
      </div>

      <div class="tcell">
        <div class="tk">2 • Next Due Assignment</div>
        <strong>${nextAssignment ? escapeHtml(nextAssignment.title) : "All caught up!"}</strong>
        <div
          class="count"
          id="ela-countdown"
          data-due-ms="${nextDueMs ? String(nextDueMs) : ""}"
          aria-live="off"
        ></div>
      </div>

      <div class="tcell">
        <div class="tk">3 • Daily Reminder</div>
        <strong>${escapeHtml(dailyReminderText || "Bring your charged Chromebook & book daily.")}</strong>
      </div>
    </section>
  `;
}

function renderAssignments() {
  const quarterItems = sortChronologically(
    state.assignments.filter((a) => a.quarter === activeQuarter)
  );
  const filtered = quarterItems.filter((a) =>
    assignmentCategory === "All" ? true : a.category === assignmentCategory
  );
  const overview =
    (state.quarterOverviews && state.quarterOverviews[activeQuarter]) ||
    DEFAULT_DATA.quarterOverviews[activeQuarter];

  return `
    <div class="page-shell">
      <div class="page-header rise">
        <h1 class="page-title">Assignments</h1>
        <p class="page-desc">Browse by Nine Weeks and category in chronological order. Click any row or press Enter to open details and blank copies.</p>
      </div>

      <div class="qtabs" role="group" aria-label="Nine Weeks">
        ${NINE_WEEKS.map(
          (quarter) => `
            <button
              type="button"
              aria-pressed="${activeQuarter === quarter}"
              class="qtab ${activeQuarter === quarter ? "is-active" : ""}"
              data-quarter="${quarter}"
            >
              ${quarter}
            </button>
          `
        ).join("")}
      </div>

      <section class="overview">
        <b>${escapeHtml(activeQuarter)} · This Nine Weeks</b>
        <h2>${escapeHtml(overview.title)}</h2>
        <p>${escapeHtml(overview.summary || "No overview posted for this Nine Weeks yet.")}</p>
      </section>

      <div class="filter-legend" role="group" aria-label="Filter assignments by type">
        ${ASSIGNMENT_CATEGORIES.map((category) => {
          const slug = category.toLowerCase();
          return `
            <button
              type="button"
              aria-pressed="${assignmentCategory === category}"
              class="f ${assignmentCategory === category ? "on" : ""}"
              data-category="${category}"
            >
              ${category !== "All" ? `<span class="cat-dot cat-${slug}" aria-hidden="true"></span>` : ""}
              <span>${category}</span>
            </button>
          `;
        }).join("")}
      </div>

      ${
        filtered.length
          ? `<div class="atable-wrap">
              <table class="atable" aria-label="Assignments for ${escapeHtml(activeQuarter)}">
                <thead>
                  <tr>
                    <th scope="col">Type</th>
                    <th scope="col">Assignment</th>
                    <th scope="col">Points</th>
                    <th scope="col">Due Date</th>
                    <th scope="col">Blank Copy / Details</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered
                    .map((a, idx) => {
                      const cat = a.category || "Classwork";
                      const slug = cat.toLowerCase();
                      const hasFile = Boolean(a.blankCopyData || a.blankCopyUrl);
                      return `
                        <tr
                          class="r r-${escapeHtml(cat)}"
                          style="animation-delay:${Math.min(idx, 10) * 45}ms"
                          tabindex="0"
                          role="button"
                          aria-label="Open details for ${escapeHtml(a.title)}"
                          data-open-assignment-modal="${escapeHtml(a.id)}"
                        >
                          <td>
                            <span class="type-pill type-${slug}">${escapeHtml(cat)}</span>
                          </td>
                          <td>
                            <div class="atable-title">${escapeHtml(a.title)}</div>
                            ${a.what ? `<div class="atable-sub">${escapeHtml(a.what)}</div>` : ""}
                          </td>
                          <td class="pts">${escapeHtml(String(a.points ?? 100))} pts</td>
                          <td class="atable-due">${escapeHtml(formatDueDate(a.dueDate))}</td>
                          <td>
                            <span class="atable-action">
                              ${hasFile ? "Blank Copy &amp; Details →" : "View Details →"}
                            </span>
                          </td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>`
          : `<div class="mcard">
              <h2 class="tidbit-title">No ${assignmentCategory === "All" ? "" : escapeHtml(assignmentCategory) + " "}assignments in ${escapeHtml(activeQuarter)} yet</h2>
              <p class="tidbit-body">Check another category above or switch to a different Nine Weeks tab.</p>
            </div>`
      }
    </div>
  `;
}

function renderBulletOrEmpty(items) {
  if (!items || !items.length) {
    return `<p class="tidbit-body">Nothing posted yet.</p>`;
  }
  return `<ul class="bullet-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderAbout() {
  const p = state.teacherProfile || DEFAULT_DATA.teacherProfile;

  return `
    <div class="page-shell">
      <div class="page-header rise">
        <h1 class="page-title">Meet Your Teacher</h1>
        <p class="page-desc">${escapeHtml(state.teacher)} • 8th Grade ELAR at ${escapeHtml(state.school)}${state.room ? ` (${escapeHtml(state.room)})` : ""}</p>
      </div>

      <section class="meet-hero-row">
        <div class="meet-photo rise">
          ${
            p.photo
              ? `<img src="${escapeHtml(p.photo)}" alt="${escapeHtml(state.teacher)}" />`
              : `<div class="ph-label">${renderPlaceholderAvatar()}</div>`
          }
        </div>

        <div class="intro-card mcard rise">
          <div class="status-label">Nice to Meet You</div>
          <h2 class="teacher-about-title">Welcome to 8th Grade ELAR with ${escapeHtml(state.teacher)}</h2>
          <p class="teacher-about-body">
            ${escapeHtml(p.aboutMe || "Welcome to our classroom! I'm excited to read, write, and grow together with every student this year.")}
          </p>
          <div class="accent-bar" aria-hidden="true"></div>
        </div>
      </section>

      <section class="meet-grid">
        <article class="mcard rise">
          <span class="section-num-badge">01 • About Me</span>
          <h2 class="tidbit-title">A Little About ${escapeHtml(state.teacher)}</h2>
          <p class="tidbit-body">${escapeHtml(p.aboutMe || "Bio coming soon.")}</p>
          <div class="accent-bar" aria-hidden="true"></div>
        </article>

        <article class="mcard rise">
          <span class="section-num-badge">02 • Education</span>
          <h2 class="tidbit-title">Background &amp; Credentials</h2>
          ${renderBulletOrEmpty(p.education)}
          <div class="accent-bar" aria-hidden="true"></div>
        </article>

        <article class="mcard rise">
          <span class="section-num-badge">03 • How I Teach</span>
          <h2 class="tidbit-title">Teaching Methods</h2>
          ${renderBulletOrEmpty(p.teachingMethods)}
          <div class="accent-bar" aria-hidden="true"></div>
        </article>

        <article class="mcard rise">
          <span class="section-num-badge">04 • What to Expect</span>
          <h2 class="tidbit-title">Inside Our Classroom</h2>
          ${renderBulletOrEmpty(p.whatToExpect)}
          <div class="accent-bar" aria-hidden="true"></div>
        </article>

        <article class="mcard wide rise">
          <span class="section-num-badge">05 • A Few Fun Facts</span>
          <h2 class="tidbit-title">Beyond the Gradebook</h2>
          ${renderBulletOrEmpty(p.funFacts)}
          <div class="accent-bar" aria-hidden="true"></div>
        </article>
      </section>
    </div>
  `;
}

function getMondayIso(isoOrDate) {
  let base = new Date(TODAY_DATE.getFullYear(), TODAY_DATE.getMonth(), TODAY_DATE.getDate());
  if (isoOrDate instanceof Date) {
    base = new Date(isoOrDate.getFullYear(), isoOrDate.getMonth(), isoOrDate.getDate());
  } else if (typeof isoOrDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(isoOrDate)) {
    const parts = isoOrDate.split("-").map(Number);
    base = new Date(parts[0], parts[1] - 1, parts[2]);
  }
  const day = base.getDay();
  const offset = day === 0 ? 1 : 1 - day;
  base.setDate(base.getDate() + offset);
  return toIsoDate(base);
}

function formatWeekOfLabel(rawDate, isoDate) {
  if (typeof rawDate === "string" && /^week of\s+/i.test(rawDate.trim())) {
    return rawDate.trim();
  }
  let targetIso = isoDate;
  if (!targetIso && typeof rawDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rawDate.trim())) {
    targetIso = rawDate.trim();
  }
  if (!targetIso && (rawDate === "This Week" || !rawDate)) {
    targetIso = getMondayIso(TODAY_DATE);
  } else if (!targetIso && rawDate === "Class Wins") {
    return "Week of Dec 7";
  }
  if (targetIso) {
    const mondayIso = getMondayIso(targetIso);
    const [y, m, d] = mondayIso.split("-").map(Number);
    const monDate = new Date(y, m - 1, d);
    const formatted = monDate.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    return `Week of ${formatted}`;
  }
  return `Week of ${formatDueDate(rawDate)}`;
}

function getSortedNews() {
  return [...(state.news || [])]
    .map((n, index) => ({ ...n, _origIdx: index }))
    .sort((a, b) => {
      const isoCmp = String(b.isoDate || "").localeCompare(String(a.isoDate || ""));
      if (isoCmp !== 0) return isoCmp;
      const createdCmp = Number(b.createdAt || 0) - Number(a.createdAt || 0);
      if (createdCmp !== 0) return createdCmp;
      return a._origIdx - b._origIdx;
    });
}

function renderNews() {
  const chronologicalNews = getSortedNews();
  const bannerTitle =
    state.newsBannerTitle !== undefined
      ? state.newsBannerTitle
      : DEFAULT_DATA.newsBannerTitle;
  const bannerSubtitle =
    state.newsBannerSubtitle !== undefined
      ? state.newsBannerSubtitle
      : DEFAULT_DATA.newsBannerSubtitle;

  return `
    <div class="page-shell">
      ${
        bannerTitle || bannerSubtitle
          ? `<header class="gazette-masthead rise">
              ${bannerTitle ? `<h1 class="gazette-masthead-title">${escapeHtml(bannerTitle)}</h1>` : ""}
              ${
                bannerSubtitle
                  ? `<p class="page-desc" style="margin: 0 auto;">${escapeHtml(bannerSubtitle)}</p>`
                  : ""
              }
            </header>`
          : ""
      }

      <div class="two-col-grid">
        ${chronologicalNews
          .map(
            (n, idx) => {
              const newsId = n.id || `news-idx-${idx}`;
              const weekLabel = formatWeekOfLabel(n.date, n.isoDate);
              const isNewest = idx === 0;
              return `
              <article
                class="ncard rise"
                role="button"
                tabindex="0"
                aria-label="Open full Weekly News post: ${escapeHtml(n.title)}"
                data-open-news-modal="${escapeHtml(newsId)}"
              >
                <div class="news-card-top">
                  <div class="news-badge-group">
                    <span class="tidbit-tag" style="margin-bottom:0;">${escapeHtml(weekLabel)}</span>
                    ${isNewest ? `<span class="news-new-pill">NEW</span>` : ""}
                  </div>
                </div>
                ${
                  n.photo
                    ? `<div class="news-photo-wrap">
                        <img src="${escapeHtml(n.photo)}" alt="${escapeHtml(n.photoCaption || n.title)}" />
                        ${
                          n.photoCaption
                            ? `<div class="news-photo-caption">${escapeHtml(n.photoCaption)}</div>`
                            : ""
                        }
                      </div>`
                    : ""
                }
                <div>
                  <h2 class="tidbit-title">${escapeHtml(n.title)}</h2>
                  <p class="tidbit-body">${escapeHtml(n.body)}</p>
                  <div class="news-read-more">Click to read full details →</div>
                </div>
              </article>
            `;
            }
          )
          .join("") || `<div class="mcard"><p class="tidbit-body">No Weekly News posts yet. Check back Monday!</p></div>`}
      </div>
    </div>
  `;
}

const CALENDAR_LEGEND = [
  { kind: "assignment", label: "Assignments" },
  { kind: "test", label: "Tests" },
  { kind: "event", label: "School events" },
  { kind: "deadline", label: "Deadlines" },
  { kind: "noschool", label: "No school / Holidays" },
];

function isDueWithin48Hours(isoDate, kind) {
  if (!isoDate || (kind !== "assignment" && kind !== "test")) return false;
  const dueMs = getDueEndTimestampMs(isoDate);
  if (!dueMs) return false;
  const nowMs = Date.now();
  const startOfToday = new Date(TODAY_DATE.getFullYear(), TODAY_DATE.getMonth(), TODAY_DATE.getDate()).getTime();
  return dueMs >= startOfToday && dueMs - nowMs <= 48 * 3600 * 1000 + 86400000;
}

function expandEventRange(ev, source) {
  const startParts = (ev.date || "").split("-");
  if (startParts.length !== 3) return [];
  const startDate = new Date(
    Number(startParts[0]),
    Number(startParts[1]) - 1,
    Number(startParts[2])
  );
  const endParts = (ev.endDate || ev.date).split("-");
  const endDate =
    endParts.length === 3
      ? new Date(Number(endParts[0]), Number(endParts[1]) - 1, Number(endParts[2]))
      : startDate;
  const label =
    (CALENDAR_LEGEND.find((l) => l.kind === (ev.kind || "event")) || {}).label ||
    "School events";
  const metaParts = [label];
  if (ev.time) metaParts.push(ev.time);

  const items = [];
  for (
    let cursor = new Date(startDate);
    cursor <= endDate;
    cursor.setDate(cursor.getDate() + 1)
  ) {
    items.push({
      id: ev.id || ev.title,
      date: toIsoDate(cursor),
      title: ev.title,
      kind: ev.kind || "event",
      source,
      meta: metaParts.join(" • "),
      note: ev.note || "",
    });
  }
  return items;
}

function getCombinedCalendarEvents() {
  const fromAssignments = (state.assignments || []).map((a) => {
    let kind = "assignment";
    if (a.category === "Test" || a.category === "Quiz") kind = "test";
    else if (a.category === "Project") kind = "deadline";
    return {
      id: a.id,
      date: a.dueDate,
      title: a.title,
      kind,
      source: "assignment",
      meta: `${a.category} • ${a.points ?? 100} pts`,
      note: a.what || "",
    };
  });

  const fromEvents = (state.events || []).flatMap((ev) => expandEventRange(ev, "event"));
  const fromNisd = NISD_2026_2027_CALENDAR.flatMap((ev) => expandEventRange(ev, "nisd"));

  return [...fromNisd, ...fromEvents, ...fromAssignments];
}

function renderCalendar() {
  const todayIso = toIsoDate(TODAY_DATE);
  const allEvents = getCombinedCalendarEvents();
  const eventsByDate = {};
  allEvents.forEach((ev) => {
    if (!ev.date) return;
    if (!eventsByDate[ev.date]) eventsByDate[ev.date] = [];
    eventsByDate[ev.date].push(ev);
  });

  const cells = [];
  let periodLabel = "";

  if (calendarMode === "month") {
    const year = calendarCursor.getFullYear();
    const month = calendarCursor.getMonth();
    periodLabel = calendarCursor.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startGrid = getSundayOfWeek(firstDay);
    const endGrid = new Date(
      lastDay.getFullYear(),
      lastDay.getMonth(),
      lastDay.getDate() + (6 - lastDay.getDay())
    );

    for (let d = new Date(startGrid); d <= endGrid; d.setDate(d.getDate() + 1)) {
      cells.push({
        date: new Date(d),
        iso: toIsoDate(d),
        isOutside: d.getMonth() !== month,
      });
    }
  } else {
    const numDays = calendarMode === "week" ? 7 : 14;
    const baseStart = calendarMode === "week" ? weekStart : biweeklyStart;
    const start = new Date(baseStart);
    const end = new Date(baseStart);
    end.setDate(end.getDate() + numDays - 1);

    const startFmt = start.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const endFmt = end.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    periodLabel = `${startFmt} – ${endFmt}`;

    for (let i = 0; i < numDays; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      cells.push({
        date: d,
        iso: toIsoDate(d),
        isOutside: false,
      });
    }
  }

  const selectedEvents = eventsByDate[selectedCalendarDate] || [];

  return `
    <div class="page-shell">
      <div class="page-header rise">
        <h1 class="page-title">Calendar</h1>
        <p class="page-desc">Class assignments and tests merged with the Northside ISD 2026–2027 holiday calendar. Items due within 48 hours pulse in gold.</p>
      </div>

      <div class="cal-toolbar">
        <div class="cal-toggle" role="group" aria-label="Calendar view">
          <button
            type="button"
            class="cal-tog ${calendarMode === "month" ? "on" : ""}"
            aria-pressed="${calendarMode === "month"}"
            data-cal-mode="month"
          >
            Month
          </button>
          <button
            type="button"
            class="cal-tog ${calendarMode === "week" ? "on" : ""}"
            aria-pressed="${calendarMode === "week"}"
            data-cal-mode="week"
          >
            This Week
          </button>
          <button
            type="button"
            class="cal-tog ${calendarMode === "biweekly" ? "on" : ""}"
            aria-pressed="${calendarMode === "biweekly"}"
            data-cal-mode="biweekly"
          >
            Next 2 Weeks
          </button>
        </div>

        <div class="cal-monthnav">
          <button type="button" class="btn-outline-sm" id="cal-today-btn">Today</button>
          <button type="button" class="cal-mbtn" id="cal-prev-btn" aria-label="Previous period">&lt;</button>
          <h2>${escapeHtml(periodLabel)}</h2>
          <button type="button" class="cal-mbtn" id="cal-next-btn" aria-label="Next period">&gt;</button>
        </div>
      </div>

      <div class="cal-legend">
        ${CALENDAR_LEGEND.map(
          (item) => `
            <span class="cal-leg">
              <i class="k-${item.kind}" aria-hidden="true"></i>
              <span>${item.label}</span>
            </span>
          `
        ).join("")}
      </div>

      ${
        calendarMode === "month"
          ? `<div class="cal-wrap rise">
              <div class="cal-grid">
                ${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
                  .map((day) => `<div class="cal-dow">${day}</div>`)
                  .join("")}
                ${cells
                  .map((cell) => {
                    const dayEvents = eventsByDate[cell.iso] || [];
                    const isToday = cell.iso === todayIso;
                    const isSelected = cell.iso === selectedCalendarDate;
                    const hasNear = dayEvents.some((ev) => isDueWithin48Hours(ev.date, ev.kind));
                    return `
                      <button
                        type="button"
                        class="cal-day ${cell.isOutside ? "is-out" : ""} ${isToday ? "is-today" : ""} ${isSelected ? "is-selected" : ""} ${hasNear ? "near" : ""}"
                        data-cal-date="${cell.iso}"
                      >
                        <span class="cal-num">${cell.date.getDate()}</span>
                        <div class="cal-items">
                          ${dayEvents
                            .slice(0, 3)
                            .map((ev, evIdx) => {
                              const urgentClass = isDueWithin48Hours(ev.date, ev.kind) ? "near" : "";
                              const tilts = ["-1.4deg", "1.1deg", "-0.6deg"];
                              const tilt = tilts[evIdx % tilts.length];
                              return `
                                <div
                                  class="cal-pin-note t-${escapeHtml(ev.kind)} ${urgentClass}"
                                  style="--r:${tilt};--k:${evIdx}"
                                  title="${escapeHtml(ev.title)}"
                                >
                                  <span class="cal-ptitle">${escapeHtml(ev.title)}</span>
                                </div>
                              `;
                            })
                            .join("")}
                          ${
                            dayEvents.length > 3
                              ? `<div class="mini-item-meta">+${dayEvents.length - 3} more</div>`
                              : ""
                          }
                        </div>
                      </button>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            <section class="mcard cal-day-detail">
              <div class="section-header-row" style="margin-bottom: 10px;">
                <h3 class="tidbit-title" style="margin:0;">${escapeHtml(formatDueDate(selectedCalendarDate))}</h3>
                <span class="section-sub">${selectedEvents.length} item${selectedEvents.length === 1 ? "" : "s"}</span>
              </div>
              ${
                selectedEvents.length
                  ? `<ul class="mini-list">
                      ${selectedEvents
                        .map((ev) => {
                          const urgent = isDueWithin48Hours(ev.date, ev.kind);
                          return `
                            <li class="mini-list-item ${urgent ? "near is-due-soon-48h" : ""}" style="${urgent ? "padding:10px;border-radius:10px;" : ""}">
                              <div>
                                <div class="mini-item-name">
                                  ${escapeHtml(ev.title)}
                                  ${urgent ? `<span class="due-soon-pill">Due &lt; 48h</span>` : ""}
                                </div>
                                <div class="mini-item-meta">${escapeHtml(ev.meta)}</div>
                                ${ev.note ? `<div class="tidbit-body" style="margin-top:4px;font-size:0.83rem;">${escapeHtml(ev.note)}</div>` : ""}
                              </div>
                              ${
                                ev.source === "assignment"
                                  ? `<button type="button" class="btn-outline-sm" data-open-assignment-modal="${escapeHtml(ev.id)}">View Details →</button>`
                                  : `<span class="cal-dot" style="margin-top:6px;"></span>`
                              }
                            </li>
                          `;
                        })
                        .join("")}
                    </ul>`
                  : `<p class="tidbit-body">Nothing scheduled for this day.</p>`
              }
            </section>`
          : `<div class="timeline rise" aria-label="${calendarMode === "week" ? "This Week Timeline" : "Next Two Weeks Timeline"}">
              ${cells
                .map((cell) => {
                  const dayEvents = eventsByDate[cell.iso] || [];
                  const isToday = cell.iso === todayIso;
                  const dayName = cell.date.toLocaleDateString("en-US", { weekday: "short" });
                  const dayLabel = cell.date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
                  return `
                    <article class="tday ${isToday ? "today-d" : ""}">
                      <h3>${isToday ? `Today · ${dayName}` : dayName} <span>${dayLabel}</span></h3>
                      <div>
                        ${
                          dayEvents.length
                            ? dayEvents
                                .map((ev, evIdx) => {
                                  const urgent = isDueWithin48Hours(ev.date, ev.kind);
                                  const interactive = ev.source === "assignment";
                                  const tilts = ["-1deg", "0.9deg", "-0.5deg"];
                                  const tilt = tilts[evIdx % tilts.length];
                                  return `
                                    <div
                                      class="ev cal-pin-note t-${escapeHtml(ev.kind)} ${urgent ? "near" : ""} ${interactive ? "is-clickable" : ""}"
                                      style="--r:${tilt};--k:${evIdx}"
                                      ${interactive ? `tabindex="0" role="button" data-open-assignment-modal="${escapeHtml(ev.id)}"` : ""}
                                    >
                                      ${escapeHtml(ev.title)}${urgent ? ` · Due < 48h` : ""}
                                      <small>${escapeHtml(ev.meta)}${ev.note ? ` • ${escapeHtml(ev.note)}` : ""}</small>
                                    </div>
                                  `;
                                })
                                .join("")
                            : `<small style="color:var(--muted);">No events scheduled</small>`
                        }
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>`
      }
    </div>
  `;
}

function renderParents() {
  const pr = state.parentResources || DEFAULT_DATA.parentResources;
  const hasContactContent = Boolean(
    pr.contactIntro || state.email || state.conference || state.tutoring
  );
  const policiesList = Array.isArray(pr.policies)
    ? pr.policies
    : pr.policies
      ? [pr.policies]
      : [];
  const needList = Array.isArray(pr.whatStudentsNeed) ? pr.whatStudentsNeed : [];
  const helpHomeList = [
    ...(Array.isArray(pr.supportAtHome) ? pr.supportAtHome : []),
    ...(Array.isArray(pr.ifStudentNeedsHelp) ? pr.ifStudentNeedsHelp : []),
  ];
  const populatedLinks = (Array.isArray(pr.helpfulLinks) ? pr.helpfulLinks : []).filter(
    (l) => l && l.url && l.url.trim()
  );
  const conferencesText = (pr.conferences || "").trim();
  const wishListItems = Array.isArray(pr.wishList) ? pr.wishList : [];
  const wishlistUrl = typeof pr.wishlistUrl === "string"
    ? pr.wishlistUrl.trim()
    : (DEFAULT_DATA.parentResources.wishlistUrl || "");

  const sections = [];

  if (hasContactContent) {
    sections.push({
      id: "pr-contact",
      stickyId: "sn-contact",
      num: "01",
      tag: "Contact",
      title: `Reach ${state.teacher}`,
      tldr: `Email ${state.email || "Mr. Young"} during the school day; replies arrive within 24 school hours.`,
      pastel: "pastel-butter",
      bodyHtml: `
        ${pr.contactIntro ? `<p class="tidbit-body" style="margin-bottom: 12px;">${escapeHtml(pr.contactIntro)}</p>` : ""}
        <ul class="mini-list">
          ${
            state.email
              ? `<li class="mini-list-item">
                  <div>
                    <div class="mini-item-name">School Email</div>
                    <div class="mini-item-meta">${escapeHtml(state.email)}</div>
                  </div>
                  <button type="button" class="copy-email-btn" data-copy-email>Copy</button>
                </li>`
              : ""
          }
          ${
            state.conference
              ? `<li class="mini-list-item">
                  <span class="mini-item-name">Conference Period</span>
                  <span class="mini-item-meta">${escapeHtml(state.conference)}</span>
                </li>`
              : ""
          }
          ${
            state.tutoring
              ? `<li class="mini-list-item">
                  <span class="mini-item-name">Tutoring Hours</span>
                  <span class="mini-item-meta">${escapeHtml(state.tutoring)}</span>
                </li>`
              : ""
          }
        </ul>
      `,
    });
  }

  if (policiesList.length) {
    sections.push({
      id: "pr-policies",
      stickyId: "sn-policies",
      num: "02",
      tag: "Pick-up / Class Policies",
      title: "Attendance, Make-Up Work & Retakes",
      tldr: `Early dismissal runs through the front office, and excused absences allow 3 days for make-up work.`,
      pastel: "pastel-mint",
      bodyHtml: renderBulletOrEmpty(policiesList),
    });
  }

  if (needList.length) {
    sections.push({
      id: "pr-supplies",
      stickyId: "sn-supplies",
      num: "03",
      tag: "Supply List",
      title: "Everyday Classroom Essentials",
      tldr: `Students bring a charged Chromebook, ELAR spiral notebook, pen/pencil, and independent reading book daily.`,
      pastel: "pastel-sky",
      bodyHtml: renderBulletOrEmpty(needList),
    });
  }

  if (helpHomeList.length) {
    sections.push({
      id: "pr-home",
      stickyId: "sn-home",
      num: "04",
      tag: "Helping at Home",
      title: "Supporting Your Student & When They Need Help",
      tldr: `Ask what we are reading, set a quiet homework spot, and check the Assignments tab together.`,
      pastel: "pastel-rose",
      bodyHtml: renderBulletOrEmpty(helpHomeList),
    });
  }

  if (populatedLinks.length) {
    sections.push({
      id: "pr-links",
      stickyId: "sn-links",
      num: "05",
      tag: "Helpful Links",
      title: "Quick Family Portals",
      tldr: `One-tap access to district, library, gradebook, and classroom platforms.`,
      pastel: "pastel-lavender",
      bodyHtml: `
        <div class="helpful-links-stack">
          ${populatedLinks
            .map(
              (link) => `
                <a class="helpful-link-item" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
                  <span>${escapeHtml(link.label)}</span>
                  <span class="helpful-link-meta">Open ↗</span>
                </a>
              `
            )
            .join("")}
        </div>
      `,
    });
  }

  if (conferencesText) {
    sections.push({
      id: "pr-conferences",
      stickyId: "sn-conferences",
      num: "06",
      tag: "Conferences",
      title: "Schedule a Parent Conference",
      tldr: `Book a 3rd-period or before-school conference via email whenever you'd like to check in.`,
      pastel: "pastel-peach",
      bodyHtml: `<p class="tidbit-body">${escapeHtml(conferencesText)}</p>`,
    });
  }

  return `
    <div class="page-shell parent-resources-shell">
      <div class="page-header">
        <h1 class="page-title">Parent Resources</h1>
        <p class="page-desc">${escapeHtml(pr.subtitle || "How to reach me, stay up to date, and support your student's learning.")}</p>
      </div>

      <div class="parents-editorial-layout">
        <div class="parents-main-list">
          ${
            sections.length || wishListItems.length || wishlistUrl
              ? `<ul class="rlist">
                  ${sections
                    .map(
                      (sec) => `
                        <li
                          id="${sec.id}"
                          class="${activeSpotlightSection === sec.id ? "is-spotlighted" : ""}"
                        >
                          <span class="rn" aria-hidden="true">${sec.num}</span>
                          <div class="parent-sec-body">
                            <span class="tidbit-tag" style="margin-bottom:4px;">${escapeHtml(sec.tag)}</span>
                            <h2>${escapeHtml(sec.title)}</h2>
                            ${sec.bodyHtml}
                          </div>
                        </li>
                      `
                    )
                    .join("")}
                  ${
                    wishListItems.length || wishlistUrl
                      ? `<li
                          id="pr-wishlist"
                          class="wish ${activeSpotlightSection === "pr-wishlist" ? "is-spotlighted" : ""}"
                        >
                          <span class="rn" aria-hidden="true">+</span>
                          <div class="parent-sec-body">
                            <span class="tidbit-tag" style="margin-bottom:4px;">Optional Support</span>
                            <h2>Classroom Wish List</h2>
                            ${wishListItems.length ? renderBulletOrEmpty(wishListItems) : ""}
                            ${
                              wishlistUrl
                                ? `<div style="margin-top: 14px;">
                                    <a class="btn p" href="${escapeHtml(wishlistUrl)}" target="_blank" rel="noopener noreferrer">
                                      Open Amazon Classroom Wishlist ↗
                                    </a>
                                  </div>`
                                : ""
                            }
                          </div>
                        </li>`
                      : ""
                  }
                </ul>`
              : `<div class="mcard"><p class="tidbit-body">Parent resources are being updated—check back soon!</p></div>`
          }
        </div>

        <aside class="margin-notes-sidebar" aria-label="Margin notes: one-sentence summaries">
          <div class="tidbit-tag" style="margin-bottom:2px;">Margin Notes • Quick TL;DR</div>
          ${sections
            .map((sec) => {
              const isOpen = openStickyIds.has(sec.stickyId);
              const bodyId = `${sec.stickyId}-body`;
              return `
                <div class="sticky-note-card ${sec.pastel}">
                  <button
                    type="button"
                    class="sticky-note-trigger"
                    data-sticky-target="${sec.id}"
                    data-sticky-id="${sec.stickyId}"
                    aria-expanded="${isOpen}"
                    aria-controls="${bodyId}"
                  >
                    <span>${sec.num}. ${escapeHtml(sec.tag)}</span>
                    <span aria-hidden="true">${isOpen ? "−" : "+"}</span>
                  </button>
                  ${
                    isOpen
                      ? `<div class="sticky-note-body" id="${bodyId}">${escapeHtml(sec.tldr)}</div>`
                      : ""
                  }
                </div>
              `;
            })
            .join("")}
        </aside>
      </div>
    </div>
  `;
}

function openAssignmentModal(assignmentId, triggerEl) {
  const assignment = (state.assignments || []).find((a) => a.id === assignmentId);
  const backdrop = document.getElementById("assignment-modal-backdrop");
  const titleEl = document.getElementById("assignment-modal-title");
  const typeEl = document.getElementById("assignment-modal-type");
  const bodyEl = document.getElementById("assignment-modal-body");
  const closeBtn = document.getElementById("assignment-modal-close-btn");
  if (!assignment || !backdrop || !titleEl || !typeEl || !bodyEl) return;

  activeModalTriggerEl = triggerEl || document.activeElement;
  openModalAssignmentId = assignment.id;
  const typeSlug = (assignment.category || "Classwork").toLowerCase();
  typeEl.className = `type-pill type-${typeSlug}`;
  typeEl.textContent = assignment.category || "Classwork";
  titleEl.textContent = assignment.title;

  let blankCopyHtml = "";
  if (assignment.blankCopyData) {
    const isImage = assignment.blankCopyData.startsWith("data:image/");
    const isPdf = assignment.blankCopyData.startsWith("data:application/pdf");
    blankCopyHtml = `
      <div class="doc">
        <div class="strip-kicker">Blank Copy</div>
        ${
          isImage
            ? `<img src="${escapeHtml(assignment.blankCopyData)}" alt="Blank copy preview for ${escapeHtml(assignment.title)}" />`
            : isPdf
              ? `<iframe src="${escapeHtml(assignment.blankCopyData)}" title="Blank copy PDF preview"></iframe>`
              : `<p class="tidbit-body" style="margin-bottom:10px;">File ready: <strong>${escapeHtml(assignment.blankCopyName || "assignment-blank-copy")}</strong></p>`
        }
        <a
          class="doc-btn"
          href="${escapeHtml(assignment.blankCopyData)}"
          download="${escapeHtml(assignment.blankCopyName || "assignment-blank-copy")}"
        >
          Download ${escapeHtml(assignment.blankCopyName || "Blank Copy")} ↓
        </a>
      </div>
    `;
  } else if (assignment.blankCopyUrl) {
    blankCopyHtml = `
      <div class="doc">
        <div class="strip-kicker">Blank Copy Link</div>
        <p class="tidbit-body" style="margin-bottom:12px;">Open the digital handout or Google Doc blank copy below.</p>
        <a
          class="doc-btn"
          href="${escapeHtml(assignment.blankCopyUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          Open Blank Copy ↗
        </a>
      </div>
    `;
  } else {
    blankCopyHtml = `
      <div class="doc">
        <div class="strip-kicker">Blank Copy</div>
        <div class="none">No digital file attached yet—pick up a paper copy in ${escapeHtml(state.room || "class")} or check Google Classroom.</div>
      </div>
    `;
  }

  bodyEl.innerHTML = `
    <div class="mbody">
      ${blankCopyHtml}
      <div class="modal-info-col">
        <div class="facts">
          <div>
            <small>Nine Weeks</small>
            <b>${escapeHtml(assignment.quarter || "")}</b>
          </div>
          <div>
            <small>Due Date</small>
            <b>${escapeHtml(formatDueDate(assignment.dueDate))}</b>
          </div>
          <div>
            <small>Points</small>
            <b>${escapeHtml(String(assignment.points ?? 100))} pts</b>
          </div>
        </div>
        <div class="about">
          <h4>What It's About</h4>
          <p>${escapeHtml(assignment.what || "Details coming soon.")}</p>
          <h4 style="margin-top: 14px;">Requirements</h4>
          <p>${escapeHtml(assignment.required || "Follow class instructions.")}</p>
        </div>
      </div>
    </div>
  `;

  backdrop.hidden = false;
  backdrop.classList.add("is-open");
  if (closeBtn) closeBtn.focus();
}

function openNewsModal(newsId, triggerEl) {
  const sortedNews = getSortedNews();
  const postIdx = sortedNews.findIndex((n, idx) => (n.id || `news-idx-${idx}`) === newsId);
  const post = postIdx >= 0 ? sortedNews[postIdx] : sortedNews[0];
  const backdrop = document.getElementById("assignment-modal-backdrop");
  const titleEl = document.getElementById("assignment-modal-title");
  const typeEl = document.getElementById("assignment-modal-type");
  const bodyEl = document.getElementById("assignment-modal-body");
  const closeBtn = document.getElementById("assignment-modal-close-btn");
  if (!post || !backdrop || !titleEl || !typeEl || !bodyEl) return;

  const weekLabel = formatWeekOfLabel(post.date, post.isoDate);
  const isNewest = postIdx <= 0;
  activeModalTriggerEl = triggerEl || document.activeElement;
  openModalAssignmentId = newsId;
  typeEl.className = "type-pill type-classwork";
  typeEl.textContent = isNewest ? `${weekLabel} • NEW` : weekLabel;
  titleEl.textContent = post.title;

  const mediaCol = post.photo
    ? `<div class="doc">
         <div class="strip-kicker">Classroom Photo / Flyer</div>
         <img src="${escapeHtml(post.photo)}" alt="${escapeHtml(post.photoCaption || post.title)}" />
         ${post.photoCaption ? `<p class="tidbit-body" style="margin-top:8px;">${escapeHtml(post.photoCaption)}</p>` : ""}
       </div>`
    : `<div class="doc">
         <div class="strip-kicker">The ELAR Weekly Dispatch</div>
         <div class="none">
           <strong style="display:block;color:var(--gold2);margin-bottom:6px;">${escapeHtml(state.school)}</strong>
           ${escapeHtml(state.teacher)} • ${escapeHtml(state.currentQuarter || activeQuarter)}
         </div>
       </div>`;

  bodyEl.innerHTML = `
    <div class="mbody">
      ${mediaCol}
      <div class="modal-info-col">
        <div class="facts">
          <div>
            <small>Week</small>
            <b>${escapeHtml(weekLabel)}</b>
          </div>
          <div>
            <small>Author</small>
            <b>${escapeHtml(state.teacher)}</b>
          </div>
          <div>
            <small>Quarter</small>
            <b>${escapeHtml(state.currentQuarter || activeQuarter)}</b>
          </div>
        </div>
        <div class="about">
          <h4>Full Weekly Update</h4>
          <p class="news-modal-copy">${escapeHtml(post.body || "")}</p>
        </div>
      </div>
    </div>
  `;

  backdrop.hidden = false;
  backdrop.classList.add("is-open");
  if (closeBtn) closeBtn.focus();
}

function closeAssignmentModal() {
  const backdrop = document.getElementById("assignment-modal-backdrop");
  if (!backdrop || backdrop.hidden) return;
  backdrop.classList.remove("is-open");
  backdrop.hidden = true;
  openModalAssignmentId = null;
  const trigger = activeModalTriggerEl;
  activeModalTriggerEl = null;
  if (trigger && typeof trigger.focus === "function") {
    trigger.focus();
  }
}

function renderMain() {
  if (countdownIntervalId) {
    clearInterval(countdownIntervalId);
    countdownIntervalId = null;
  }

  const root = document.getElementById("app-main");
  let pageMarkup = "";
  if (currentTab === "home") pageMarkup = renderHome();
  else if (currentTab === "about") pageMarkup = renderAbout();
  else if (currentTab === "assignments") pageMarkup = renderAssignments();
  else if (currentTab === "news") pageMarkup = renderNews();
  else if (currentTab === "calendar") pageMarkup = renderCalendar();
  else if (currentTab === "parents") pageMarkup = renderParents();
  else if (currentTab === "manage") pageMarkup = renderManage();

  const slideDir = pendingTransitionDir;
  pendingTransitionDir = null;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const useMotion = Boolean(slideDir && currentTab !== "parents" && !reduced);
  const viewClass = "tab-view";
  root.innerHTML = `<div class="${viewClass}">${pageMarkup}</div>`;

  const viewEl = root.firstElementChild;
  if (useMotion && viewEl && typeof viewEl.animate === "function") {
    const offset = slideDir === "right" ? 28 : -28;
    viewEl.animate(
      [
        { opacity: 0, transform: `translateX(${offset}px)` },
        { opacity: 1, transform: "translateX(0)" },
      ],
      { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" }
    );
  }

  if (currentTab === "home") {
    buildHeroSilk();
    playHeroIntro();
    initCardCountUpsAndTilt();
    startLiveCountdown();
  } else if (currentTab !== "parents") {
    const rises = root.querySelectorAll(".rise");
    rises.forEach((el, idx) => {
      if (reduced) el.classList.add("in");
      else setTimeout(() => el.classList.add("in"), Math.min(idx, 10) * 55);
    });
  }

  initPointerGlow();
  updateScrollProgress();

  root.querySelectorAll("[data-tab]").forEach((el) => {
    const activate = () => navigateToTab(el.dataset.tab);
    el.addEventListener("click", activate);
    if (el.tagName !== "BUTTON" && el.tagName !== "A") {
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
      });
    }
  });

  root.querySelectorAll("[data-quarter]").forEach((el) => {
    el.addEventListener("click", () => {
      activeQuarter = el.dataset.quarter;
      assignmentCategory = "All";
      expandedAssignmentId = null;
      renderMain();
    });
  });

  root.querySelectorAll("[data-category]").forEach((el) => {
    el.addEventListener("click", () => {
      assignmentCategory = el.dataset.category;
      expandedAssignmentId = null;
      renderMain();
    });
  });

  root.querySelectorAll("[data-toggle-assignment]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.dataset.toggleAssignment;
      expandedAssignmentId = expandedAssignmentId === id ? null : id;
      renderMain();
    });
  });

  root.querySelectorAll("[data-open-assignment-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openAssignmentModal(trigger.dataset.openAssignmentModal, trigger);
    });
    if (trigger.tagName !== "BUTTON" && trigger.tagName !== "A") {
      trigger.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openAssignmentModal(trigger.dataset.openAssignmentModal, trigger);
        }
      });
    }
  });

  root.querySelectorAll("[data-open-news-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openNewsModal(trigger.dataset.openNewsModal, trigger);
    });
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openNewsModal(trigger.dataset.openNewsModal, trigger);
      }
    });
  });

  root.querySelectorAll("[data-sticky-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const stickyId = btn.dataset.stickyId;
      const targetSecId = btn.dataset.stickyTarget;
      if (openStickyIds.has(stickyId)) {
        openStickyIds.delete(stickyId);
      } else {
        openStickyIds.add(stickyId);
      }
      activeSpotlightSection = targetSecId;
      renderMain();
      const targetEl = document.getElementById(targetSecId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "auto", block: "nearest" });
      }
    });
  });

  root.querySelectorAll("[data-copy-email]").forEach((copyBtn) => {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(state.email);
        copyBtn.textContent = "Copied!";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
      } catch {
        copyBtn.textContent = state.email;
      }
    });
  });

  root.querySelectorAll("[data-cal-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      calendarUserSelectedMode = true;
      calendarMode = btn.dataset.calMode;
      renderMain();
    });
  });

  const calPrev = document.getElementById("cal-prev-btn");
  if (calPrev) {
    calPrev.addEventListener("click", () => {
      if (calendarMode === "month") {
        calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1, 1);
      } else if (calendarMode === "week") {
        weekStart = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() - 7);
      } else {
        biweeklyStart = new Date(
          biweeklyStart.getFullYear(),
          biweeklyStart.getMonth(),
          biweeklyStart.getDate() - 14
        );
      }
      renderMain();
    });
  }

  const calNext = document.getElementById("cal-next-btn");
  if (calNext) {
    calNext.addEventListener("click", () => {
      if (calendarMode === "month") {
        calendarCursor = new Date(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1, 1);
      } else if (calendarMode === "week") {
        weekStart = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 7);
      } else {
        biweeklyStart = new Date(
          biweeklyStart.getFullYear(),
          biweeklyStart.getMonth(),
          biweeklyStart.getDate() + 14
        );
      }
      renderMain();
    });
  }

  const calToday = document.getElementById("cal-today-btn");
  if (calToday) {
    calToday.addEventListener("click", () => {
      calendarCursor = new Date(TODAY_DATE.getFullYear(), TODAY_DATE.getMonth(), 1);
      weekStart = getSundayOfWeek(TODAY_DATE);
      biweeklyStart = getSundayOfWeek(TODAY_DATE);
      selectedCalendarDate = toIsoDate(TODAY_DATE);
      renderMain();
    });
  }

  root.querySelectorAll("[data-cal-date]").forEach((cell) => {
    cell.addEventListener("click", () => {
      selectedCalendarDate = cell.dataset.calDate;
      renderMain();
    });
  });

  root.querySelectorAll("[data-delete-news]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.deleteNews;
      state.news = state.news.filter((n, idx) => (n.id || String(idx)) !== targetId);
      await saveState(state);
      renderMain();
    });
  });

  if (currentTab === "manage") {
    bindManagePageEvents(root);
  }
}

function goToManage(preferredTab) {
  if (currentTab !== "manage") {
    previousTab = currentTab;
  }
  if (typeof preferredTab === "string") {
    activeManageTab = preferredTab;
  } else {
    activeManageTab =
      previousTab === "about"
        ? "teacher"
        : previousTab === "news"
          ? "news"
          : previousTab === "assignments"
            ? "assignment"
            : previousTab === "calendar"
              ? "event"
              : previousTab === "parents"
                ? "parents"
                : "home";
  }
  manageSavedNotice = null;
  if (currentTab !== "manage") {
    pendingTransitionDir = "right";
  }
  currentTab = "manage";
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getAuthorizedEmails() {
  const list =
    Array.isArray(state.authorizedEmails) && state.authorizedEmails.length
      ? state.authorizedEmails
      : DEFAULT_DATA.authorizedEmails;
  return list.map((e) => e.trim().toLowerCase()).filter(Boolean);
}

function isEmailAuthorized(email) {
  if (!email) return false;
  return getAuthorizedEmails().includes(email.trim().toLowerCase());
}

function recordAuditAttempt(email, status, detail) {
  if (!Array.isArray(state.auditLog)) state.auditLog = [];
  state.auditLog.unshift({
    id: "audit-" + Date.now(),
    email: (email || "unknown").trim(),
    status, // "allowed" | "denied"
    detail: detail || "",
    timestamp: new Date().toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }),
  });
  state.auditLog = state.auditLog.slice(0, 100);
  saveState(state);
}

function attemptTeacherSignIn(email, displayName) {
  const normalized = (email || "").trim().toLowerCase();
  if (!isEmailAuthorized(normalized)) {
    recordAuditAttempt(
      normalized || "(blank email)",
      "denied",
      "Unauthorized email tried to sign in to Manage"
    );
    authDeniedMessage = `Access denied for "${email || "(blank)"}". This attempt has been recorded in the Admin Audit Log.`;
    renderMain();
    return false;
  }

  authDeniedMessage = "";
  recordAuditAttempt(normalized, "allowed", "Signed in to Teacher Manage");
  teacherSession = {
    name: displayName || state.teacher,
    email: normalized,
  };
  saveSession(teacherSession);
  renderAll();
  return true;
}

function renderManage() {
  if (!teacherSession) {
    const defaultLoginEmail = getAuthorizedEmails()[0] || state.email;
    return `
      <div class="card-panel auth-card-center">
        <div class="page-header" style="margin-bottom: 16px;">
          <h1 class="page-title" style="font-size: 1.6rem;">Teacher Sign In</h1>
          <p class="page-desc">
            Only authorized teacher email accounts can access the Manage dashboard.
          </p>
        </div>

        <div class="auth-box">
          ${
            authDeniedMessage
              ? `<div class="auth-error-box" role="alert">${escapeHtml(authDeniedMessage)}</div>`
              : ""
          }

          ${
            isCloudEnabled()
              ? ""
              : `<div class="field">
                  <label for="preview-login-email">Google Account Email (Local Preview Test)</label>
                  <input
                    id="preview-login-email"
                    type="email"
                    value="${escapeHtml(defaultLoginEmail)}"
                    placeholder="Enter email to test allowed vs. denied"
                  />
                </div>`
          }

          <button type="button" class="google-btn" id="google-signin-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#EA4335" d="M12 10.2v3.9h5.4c-.2 1.2-1.4 3.6-5.4 3.6-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.1 14.6 2 12 2 6.5 2 2 6.5 2 12s4.5 10 10 10c5.8 0 9.6-4.1 9.6-9.8 0-.7-.1-1.2-.2-2H12z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <div class="auth-note">
            ${
              isCloudEnabled()
                ? `Sign in with an authorized Google account. Any unauthorized account will be denied and logged in <strong>Access &amp; Audit</strong>.`
                : `<strong>Local preview:</strong> Type any email above to test allowed vs. denied access. Real Google Sign-In activates automatically once hosted at a web URL (or <code>localhost</code>).`
            }
          </div>

          <button type="button" class="btn-outline-sm" data-tab="${escapeHtml(previousTab || "home")}" style="align-self: flex-start;">
            ← Back to Site
          </button>
        </div>
      </div>
    `;
  }

  const tp = state.teacherProfile || DEFAULT_DATA.teacherProfile;
  const pr = state.parentResources || DEFAULT_DATA.parentResources;
  const currentQ = state.currentQuarter || activeQuarter;
  const currentOverview =
    (state.quarterOverviews && state.quarterOverviews[currentQ]) ||
    DEFAULT_DATA.quarterOverviews[currentQ];
  const deniedCount = (state.auditLog || []).filter((entry) => entry.status === "denied").length;

  const manageTabsHtml = [
    { id: "home", label: "Home" },
    { id: "teacher", label: "Meet Teacher" },
    { id: "assignment", label: "Assignments" },
    { id: "news", label: "Weekly News" },
    { id: "event", label: "Calendar" },
    { id: "parents", label: "Parent Resources" },
    {
      id: "audit",
      label: "Access & Audit",
      badge: deniedCount > 0 ? `<span class="tab-alert-count">${deniedCount}</span>` : "",
    },
  ]
    .map(
      (t) => `
        <button
          type="button"
          class="manage-tab-btn ${activeManageTab === t.id ? "is-active" : ""}"
          data-manage-tab="${t.id}"
        >
          ${t.label}${t.badge || ""}
        </button>
      `
    )
    .join("");

  let sectionHtml = "";

  if (activeManageTab === "home") {
    const previewHomePhoto = pendingHomePhotoData !== null ? pendingHomePhotoData : state.homePhoto;
    sectionHtml = `
      <form class="manage-page-grid" id="manage-form-home">
        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Hero &amp; Classroom Updates</h2>
          <div class="field">
            <label for="input-home-subheading">Home Hero Subheading (under 8th Grade ELAR)</label>
            <textarea id="input-home-subheading" rows="2">${escapeHtml(state.homeSubheading !== undefined ? state.homeSubheading : DEFAULT_DATA.homeSubheading)}</textarea>
          </div>
          <div class="field">
            <label for="input-now-reading">Now Reading</label>
            <input id="input-now-reading" type="text" value="${escapeHtml(state.nowReading)}" />
          </div>
          <div class="field">
            <label for="input-reading-note">Short Note About Reading</label>
            <textarea id="input-reading-note" rows="2">${escapeHtml(state.nowReadingDetail)}</textarea>
          </div>
          <div class="field">
            <label for="input-pinned">Pinned Classroom Note</label>
            <textarea id="input-pinned" rows="2">${escapeHtml(state.pinnedNote)}</textarea>
          </div>
          <div class="field">
            <label for="input-focus">This Week's Focus</label>
            <textarea id="input-focus" rows="2">${escapeHtml(state.weeklyFocus)}</textarea>
          </div>
          <div class="field">
            <label for="input-daily-reminder">Daily Reminder (Today in ELA Strip)</label>
            <textarea id="input-daily-reminder" rows="2">${escapeHtml(state.dailyReminder ?? state.pinnedNote ?? "")}</textarea>
          </div>
        </div>

        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Homepage Photo</h2>
          <p class="tidbit-body">Upload a photo to display inside the dark feature card on the Home page.</p>
          <div class="field">
            <label for="input-home-photo-file">Homepage Photo Upload</label>
            <input id="input-home-photo-file" type="file" accept="image/*" />
          </div>
          <div class="photo-preview-box ${previewHomePhoto ? "has-image" : ""}" id="home-photo-preview">
            <img id="home-photo-preview-img" ${previewHomePhoto ? `src="${escapeHtml(previewHomePhoto)}"` : ""} alt="Homepage photo preview" />
            <button type="button" class="btn-outline-sm" id="clear-home-photo-btn">Remove Homepage Photo</button>
          </div>
          <div class="modal-actions" style="margin-top: auto;">
            <button type="button" class="btn-outline-sm" id="reset-demo-btn">Reset Demo Data</button>
            <button type="submit" class="btn-primary">Save Home Page</button>
          </div>
        </div>
      </form>
    `;
  } else if (activeManageTab === "teacher") {
    const previewTeacherPhoto =
      pendingTeacherPhotoData !== null ? pendingTeacherPhotoData : tp.photo;
    sectionHtml = `
      <form class="manage-page-grid" id="manage-form-teacher">
        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Photo &amp; Intro</h2>
          <div class="field">
            <label for="input-teacher-photo-file">Meet Your Teacher Page Photo Upload</label>
            <input id="input-teacher-photo-file" type="file" accept="image/*" />
          </div>
          <div class="photo-preview-box ${previewTeacherPhoto ? "has-image" : ""}" id="teacher-photo-preview">
            <img id="teacher-photo-preview-img" ${previewTeacherPhoto ? `src="${escapeHtml(previewTeacherPhoto)}"` : ""} alt="Teacher page photo preview" />
            <button type="button" class="btn-outline-sm" id="clear-teacher-photo-btn">Remove Teacher Photo</button>
          </div>
          <div class="field">
            <label for="input-teacher-about">About Me</label>
            <textarea id="input-teacher-about" rows="4">${escapeHtml(tp.aboutMe)}</textarea>
          </div>
          <div class="field">
            <label for="input-teacher-contact-note">How to Contact Me</label>
            <textarea id="input-teacher-contact-note" rows="3">${escapeHtml(tp.contactNote)}</textarea>
          </div>
        </div>

        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Teacher Page Sections (one item per line)</h2>
          <div class="field">
            <label for="input-teacher-education">Education</label>
            <textarea id="input-teacher-education" rows="3">${escapeHtml(tp.education.join("\n"))}</textarea>
          </div>
          <div class="field">
            <label for="input-teacher-methods">Teaching Methods</label>
            <textarea id="input-teacher-methods" rows="3">${escapeHtml(tp.teachingMethods.join("\n"))}</textarea>
          </div>
          <div class="field">
            <label for="input-teacher-expect">What to Expect</label>
            <textarea id="input-teacher-expect" rows="3">${escapeHtml(tp.whatToExpect.join("\n"))}</textarea>
          </div>
          <div class="field">
            <label for="input-teacher-facts">Fun Facts</label>
            <textarea id="input-teacher-facts" rows="3">${escapeHtml(tp.funFacts.join("\n"))}</textarea>
          </div>
          <div class="modal-actions">
            <span></span>
            <button type="submit" class="btn-primary">Save Meet Your Teacher</button>
          </div>
        </div>
      </form>
    `;
  } else if (activeManageTab === "assignment") {
    sectionHtml = `
      <div class="manage-page-grid">
        <form class="card-panel form-grid" id="manage-form-quarter">
          <h2 class="tidbit-title" style="margin:0;">Current Nine Weeks &amp; Learning Focus</h2>
          <div class="field">
            <label for="input-current-quarter">Which 9 Weeks Are We In?</label>
            <select id="input-current-quarter">
              ${NINE_WEEKS.map(
                (q) =>
                  `<option value="${q}" ${currentQ === q ? "selected" : ""}>${q}</option>`
              ).join("")}
            </select>
          </div>
          <div class="field">
            <label for="input-quarter-summary">Short Note About What We Are Learning That 9 Weeks</label>
            <textarea id="input-quarter-summary" rows="4">${escapeHtml(currentOverview ? currentOverview.summary : "")}</textarea>
          </div>
          <div class="modal-actions">
            <span></span>
            <button type="submit" class="btn-primary">Save 9 Weeks Info</button>
          </div>
        </form>

        <form class="card-panel form-grid" id="manage-form-assignment">
          <h2 class="tidbit-title" style="margin:0;">Add New Assignment</h2>
          <div class="field">
            <label for="input-new-assignment">Assignment Name</label>
            <input id="input-new-assignment" type="text" placeholder="e.g., Ch. 6–8 Discussion Prep" required />
          </div>
          <div class="field-row-2">
            <div class="field">
              <label for="input-new-quarter">Which 9 Weeks</label>
              <select id="input-new-quarter">
                ${NINE_WEEKS.map(
                  (q) =>
                    `<option value="${q}" ${activeQuarter === q ? "selected" : ""}>${q}</option>`
                ).join("")}
              </select>
            </div>
            <div class="field">
              <label for="input-new-category">Assignment Type</label>
              <select id="input-new-category">
                <option value="Classwork">Classwork</option>
                <option value="Homework">Homework</option>
                <option value="Quiz">Quiz</option>
                <option value="Test">Test</option>
                <option value="Project">Project</option>
              </select>
            </div>
          </div>
          <div class="field-row-2">
            <div class="field">
              <label for="input-new-due">Due Date (type or use date selector)</label>
              <input id="input-new-due" type="date" required />
            </div>
            <div class="field">
              <label for="input-new-points">Points</label>
              <input id="input-new-points" type="number" min="0" placeholder="100" required />
            </div>
          </div>
          <div class="field">
            <label for="input-new-what">Short Description (Optional)</label>
            <input id="input-new-what" type="text" placeholder="What students need to do" />
          </div>
          <div class="field-row-2">
            <div class="field">
              <label for="input-new-blank-file">Blank Copy Upload (PDF / Doc / Image)</label>
              <input id="input-new-blank-file" type="file" accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg,image/*" />
            </div>
            <div class="field">
              <label for="input-new-blank-url">Or Blank Copy Link (Google Doc / Drive)</label>
              <input id="input-new-blank-url" type="url" placeholder="https://docs.google.com/..." />
            </div>
          </div>
          <div class="file-chip" id="blank-copy-status" style="${pendingBlankCopyName ? "display:flex;" : "display:none;"}">
            ${pendingBlankCopyName ? `Attached blank copy: ${escapeHtml(pendingBlankCopyName)}` : ""}
          </div>
          <div class="modal-actions">
            <span></span>
            <button type="submit" class="btn-primary">Post Assignment</button>
          </div>
        </form>

        <div class="card-panel form-grid manage-full-span">
          <h2 class="tidbit-title" style="margin:0;">Posted Assignments (${escapeHtml(currentQ)})</h2>
          <ul class="mini-list">
            ${sortChronologically(state.assignments.filter((a) => a.quarter === currentQ))
              .map(
                (a) => `
                  <li class="mini-list-item">
                    <div>
                      <div class="mini-item-name">${escapeHtml(a.title)}</div>
                      <div class="mini-item-meta">${escapeHtml(a.category)} • ${escapeHtml(formatDueDate(a.dueDate))} • ${escapeHtml(String(a.points ?? 100))} pts</div>
                    </div>
                    <button type="button" class="btn-outline-sm" data-delete-assignment="${escapeHtml(a.id)}">Remove</button>
                  </li>
                `
              )
              .join("") || `<li class="mini-list-item"><span class="mini-item-meta">No assignments in this 9 weeks yet.</span></li>`}
          </ul>
        </div>
      </div>
    `;
  } else if (activeManageTab === "news") {
    const bannerTitle =
      state.newsBannerTitle !== undefined
        ? state.newsBannerTitle
        : DEFAULT_DATA.newsBannerTitle;
    const bannerSubtitle =
      state.newsBannerSubtitle !== undefined
        ? state.newsBannerSubtitle
        : DEFAULT_DATA.newsBannerSubtitle;
    sectionHtml = `
      <form class="card-panel form-grid" id="manage-form-news-banner" style="margin-bottom: 20px;">
        <h2 class="tidbit-title" style="margin:0;">Weekly News Banner Header</h2>
        <div class="field-row-2">
          <div class="field">
            <label for="input-news-banner-title">Banner Header Title</label>
            <input id="input-news-banner-title" type="text" value="${escapeHtml(bannerTitle)}" placeholder="e.g., Weekly News" />
          </div>
          <div class="field">
            <label for="input-news-banner-subtitle">Banner Subheading</label>
            <input id="input-news-banner-subtitle" type="text" value="${escapeHtml(bannerSubtitle)}" placeholder="Short subheading below the banner title" />
          </div>
        </div>
        <div class="modal-actions">
          <span></span>
          <button type="submit" class="btn-primary">Save Banner Header</button>
        </div>
      </form>

      <form class="manage-page-grid" id="manage-form-news">
        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Weekly News Details</h2>
          <div class="field-row-2">
            <div class="field">
              <label for="input-news-title">Headline</label>
              <input id="input-news-title" type="text" placeholder="e.g., Week 15 Class Updates" required />
            </div>
            <div class="field">
              <label for="input-news-date">Week Of (select Monday or any day that week)</label>
              <input id="input-news-date" type="date" value="${getMondayIso(TODAY_DATE)}" required />
            </div>
          </div>
          <div class="field">
            <label for="input-news-body">Content</label>
            <textarea id="input-news-body" rows="6" placeholder="Share what happened in class this week..." required></textarea>
          </div>
        </div>

        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Optional Photo or Flyer</h2>
          <div class="field">
            <label for="input-news-photo-file">Upload Photo or Flyer</label>
            <input id="input-news-photo-file" type="file" accept="image/*" />
          </div>
          <div class="field">
            <label for="input-news-photo-url">Or Paste Photo / Flyer URL</label>
            <input id="input-news-photo-url" type="url" placeholder="https://example.com/flyer.jpg" />
          </div>
          <div class="photo-preview-box ${pendingNewsPhotoData ? "has-image" : ""}" id="news-photo-preview">
            <img id="news-photo-preview-img" ${pendingNewsPhotoData ? `src="${escapeHtml(pendingNewsPhotoData)}"` : ""} alt="Selected news preview" />
            <button type="button" class="btn-outline-sm" id="clear-news-photo-btn">Remove Photo</button>
          </div>
          <div class="field">
            <label for="input-news-caption">Photo / Flyer Caption (Optional)</label>
            <input id="input-news-caption" type="text" placeholder="e.g., Book Fair Flyer" />
          </div>
          <div class="modal-actions">
            <span></span>
            <button type="submit" class="btn-primary">Publish Weekly News</button>
          </div>
        </div>
      </form>

      <div class="card-panel form-grid" style="margin-top: 20px;">
        <h2 class="tidbit-title" style="margin:0;">Published Weekly News Posts</h2>
        <ul class="mini-list">
          ${state.news
            .map(
              (n, idx) => `
                <li class="mini-list-item">
                  <div>
                    <div class="mini-item-name">${escapeHtml(n.title)}</div>
                    <div class="mini-item-meta">${escapeHtml(n.date)}${n.photo ? " • Includes photo" : ""}</div>
                  </div>
                  <button type="button" class="btn-outline-sm" data-delete-news="${escapeHtml(n.id || String(idx))}">Remove</button>
                </li>
              `
            )
            .join("") || `<li class="mini-list-item"><span class="mini-item-meta">No news posts yet.</span></li>`}
        </ul>
      </div>
    `;
  } else if (activeManageTab === "event") {
    sectionHtml = `
      <div class="manage-page-grid">
        <form class="card-panel form-grid" id="manage-form-event">
          <h2 class="tidbit-title" style="margin:0;">Post Calendar Event</h2>
          <div class="field">
            <label for="input-event-title">Title</label>
            <input id="input-event-title" type="text" placeholder="e.g., Early Release / Winter Break" required />
          </div>
          <div class="field-row-2">
            <div class="field">
              <label for="input-event-date">Date</label>
              <input id="input-event-date" type="date" value="${escapeHtml(selectedCalendarDate)}" required />
            </div>
            <div class="field">
              <label for="input-event-end-date">End Date (Optional)</label>
              <input id="input-event-end-date" type="date" />
            </div>
          </div>
          <div class="field-row-2">
            <div class="field">
              <label for="input-event-time">Time</label>
              <input id="input-event-time" type="text" placeholder="e.g., 7:45 AM – 8:20 AM or All Day" />
            </div>
            <div class="field">
              <label for="input-event-kind">Event Type</label>
              <select id="input-event-kind">
                <option value="event">School events</option>
                <option value="assignment">Assignments</option>
                <option value="test">Tests</option>
                <option value="deadline">Deadlines</option>
                <option value="noschool">No school</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label for="input-event-note">Optional Note</label>
            <textarea id="input-event-note" rows="3" placeholder="Room details, what to bring, or reminders"></textarea>
          </div>
          <div class="modal-actions">
            <span></span>
            <button type="submit" class="btn-primary">Post Calendar Event</button>
          </div>
        </form>

        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Posted Calendar Events</h2>
          <ul class="mini-list">
            ${[...state.events]
              .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
              .map(
                (ev, idx) => `
                  <li class="mini-list-item">
                    <div>
                      <div class="mini-item-name">${escapeHtml(ev.title)}</div>
                      <div class="mini-item-meta">${escapeHtml(formatDueDate(ev.date))}${
                        ev.endDate ? ` – ${escapeHtml(formatDueDate(ev.endDate))}` : ""
                      }${ev.time ? ` • ${escapeHtml(ev.time)}` : ""}</div>
                    </div>
                    <button type="button" class="btn-outline-sm" data-delete-event="${escapeHtml(ev.id || String(idx))}">Remove</button>
                  </li>
                `
              )
              .join("") || `<li class="mini-list-item"><span class="mini-item-meta">No calendar events yet.</span></li>`}
          </ul>
        </div>
      </div>
    `;
  } else if (activeManageTab === "parents") {
    sectionHtml = `
      <form class="manage-page-grid" id="manage-form-parents">
        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Contact Me &amp; Classroom Info</h2>
          <div class="field-row-2">
            <div class="field">
              <label for="input-parent-email">School Email</label>
              <input id="input-parent-email" type="email" value="${escapeHtml(state.email)}" />
            </div>
            <div class="field">
              <label for="input-parent-conference">Conference Period</label>
              <input id="input-parent-conference" type="text" value="${escapeHtml(state.conference)}" />
            </div>
          </div>
          <div class="field-row-2">
            <div class="field">
              <label for="input-parent-room">Room Number</label>
              <input id="input-parent-room" type="text" value="${escapeHtml(state.room)}" />
            </div>
            <div class="field">
              <label for="input-parent-tutoring">Tutoring Hours</label>
              <input id="input-parent-tutoring" type="text" value="${escapeHtml(state.tutoring)}" />
            </div>
          </div>
          <div class="field">
            <label for="input-parent-contact-intro">Contact Me Message</label>
            <textarea id="input-parent-contact-intro" rows="2">${escapeHtml(pr.contactIntro)}</textarea>
          </div>

          <h2 class="tidbit-title" style="margin:8px 0 0;">Helpful Links</h2>
          <div class="field-row-2">
            <div class="field">
              <label for="input-link-district">District Calendar URL</label>
              <input id="input-link-district" type="url" value="${escapeHtml(pr.helpfulLinks[0]?.url || "")}" placeholder="https://..." />
            </div>
            <div class="field">
              <label for="input-link-portal">Student / Parent Portal URL</label>
              <input id="input-link-portal" type="url" value="${escapeHtml(pr.helpfulLinks[1]?.url || "")}" placeholder="https://..." />
            </div>
          </div>
          <div class="field-row-2">
            <div class="field">
              <label for="input-link-platform">Class Platform URL</label>
              <input id="input-link-platform" type="url" value="${escapeHtml(pr.helpfulLinks[2]?.url || "")}" placeholder="https://..." />
            </div>
            <div class="field">
              <label for="input-link-library">Library Resources URL</label>
              <input id="input-link-library" type="url" value="${escapeHtml(pr.helpfulLinks[3]?.url || "")}" placeholder="https://..." />
            </div>
          </div>
          <div class="field">
            <label for="input-link-school">School Contact Information URL</label>
            <input id="input-link-school" type="url" value="${escapeHtml(pr.helpfulLinks[4]?.url || "")}" placeholder="https://..." />
          </div>
        </div>

        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Family Guidance &amp; Policies (clear to auto-hide)</h2>
          <div class="field">
            <label for="input-parent-policies">02. Pick-up / Class Policies (one per line)</label>
            <textarea id="input-parent-policies" rows="3">${escapeHtml((Array.isArray(pr.policies) ? pr.policies : pr.policies ? [pr.policies] : []).join("\n"))}</textarea>
          </div>
          <div class="field">
            <label for="input-parent-need">03. Supply List / What Students Need (one per line)</label>
            <textarea id="input-parent-need" rows="3">${escapeHtml((pr.whatStudentsNeed || []).join("\n"))}</textarea>
          </div>
          <div class="field">
            <label for="input-parent-home">04. Supporting Learning at Home (one per line)</label>
            <textarea id="input-parent-home" rows="3">${escapeHtml((pr.supportAtHome || []).join("\n"))}</textarea>
          </div>
          <div class="field">
            <label for="input-parent-help">04. If Your Student Needs Help (one per line)</label>
            <textarea id="input-parent-help" rows="3">${escapeHtml((pr.ifStudentNeedsHelp || []).join("\n"))}</textarea>
          </div>
          <div class="field">
            <label for="input-parent-conferences">06. Conferences Note</label>
            <textarea id="input-parent-conferences" rows="2">${escapeHtml(pr.conferences || "")}</textarea>
          </div>
          <div class="field">
            <label for="input-parent-wishlist">Classroom Wish List (one item per line)</label>
            <textarea id="input-parent-wishlist" rows="3">${escapeHtml((pr.wishList || []).join("\n"))}</textarea>
          </div>
          <div class="field">
            <label for="input-parent-wishlist-url">Amazon Classroom Wishlist Link (Optional)</label>
            <input id="input-parent-wishlist-url" type="url" value="${escapeHtml(typeof pr.wishlistUrl === "string" ? pr.wishlistUrl : (DEFAULT_DATA.parentResources.wishlistUrl || ""))}" placeholder="https://www.amazon.com/hz/wishlist/..." />
          </div>
          <div class="modal-actions">
            <span></span>
            <button type="submit" class="btn-primary">Save Parent Resources</button>
          </div>
        </div>
      </form>
    `;
  } else if (activeManageTab === "audit") {
    const allowedList = getAuthorizedEmails();
    const logs = state.auditLog || [];
    sectionHtml = `
      <div class="manage-page-grid">
        <div class="card-panel form-grid">
          <h2 class="tidbit-title" style="margin:0;">Authorized Admin Emails</h2>
          <p class="tidbit-body">Only Google accounts on this list can open Teacher Manage. Anyone else is denied and logged.</p>

          <form class="field-row-2" id="manage-form-add-email" style="grid-template-columns: minmax(0, 1fr) auto; align-items: end;">
            <div class="field">
              <label for="input-authorized-email">Add Authorized Email</label>
              <input id="input-authorized-email" type="email" placeholder="co-teacher@bernalms.edu" required />
            </div>
            <button type="submit" class="btn-primary">Add Email</button>
          </form>

          <ul class="mini-list">
            ${allowedList
              .map(
                (email) => `
                  <li class="mini-list-item">
                    <div>
                      <div class="mini-item-name">${escapeHtml(email)}</div>
                      <div class="mini-item-meta">${
                        teacherSession.email.toLowerCase() === email ? "Current session" : "Authorized admin"
                      }</div>
                    </div>
                    ${
                      allowedList.length > 1
                        ? `<button type="button" class="btn-outline-sm" data-remove-email="${escapeHtml(email)}">Remove</button>`
                        : `<span class="mini-item-meta">Primary</span>`
                    }
                  </li>
                `
              )
              .join("")}
          </ul>
        </div>

        <div class="card-panel form-grid">
          <div class="news-card-top">
            <h2 class="tidbit-title" style="margin:0;">Sign-In Audit Log</h2>
            ${
              logs.length
                ? `<button type="button" class="btn-outline-sm" id="clear-audit-log-btn">Clear Log</button>`
                : ""
            }
          </div>
          <p class="tidbit-body">Shows every allowed and denied sign-in attempt with timestamp.</p>

          ${
            logs.length
              ? `<ul class="mini-list">
                  ${logs
                    .map(
                      (entry) => `
                        <li class="mini-list-item">
                          <div>
                            <div class="mini-item-name">${escapeHtml(entry.email)}</div>
                            <div class="mini-item-meta">${escapeHtml(entry.timestamp)}${
                              entry.detail ? ` • ${escapeHtml(entry.detail)}` : ""
                            }</div>
                          </div>
                          <span class="${
                            entry.status === "denied" ? "audit-badge-denied" : "audit-badge-allowed"
                          }">
                            ${entry.status === "denied" ? "Denied" : "Authorized"}
                          </span>
                        </li>
                      `
                    )
                    .join("")}
                </ul>`
              : `<p class="tidbit-body">No sign-in attempts logged yet.</p>`
          }
        </div>
      </div>
    `;
  }

  return `
    <div class="page-header-row">
      <div class="page-header">
        <h1 class="page-title">Teacher Manage</h1>
        <p class="page-desc">
          Signed in as ${escapeHtml(teacherSession.name)} (${escapeHtml(teacherSession.email)}) •
          ${teacherSession.mode === "firebase" ? "☁️ Live Cloud Sync" : "💻 Local Preview"}
        </p>
      </div>
      <div class="hero-cta-row">
        ${
          teacherSession.mode === "firebase"
            ? `<button type="button" class="btn-outline-sm" id="force-sync-btn">↻ Sync to Cloud</button>`
            : ""
        }
        <button type="button" class="btn-outline-sm" data-tab="${escapeHtml(previousTab || "home")}">
          ← Back to Site
        </button>
        <button type="button" class="btn-outline-sm" id="signout-btn">Sign Out</button>
      </div>
    </div>

    ${
      manageSyncError
        ? `<div class="auth-error-box" style="margin-bottom: 16px;" role="alert">${escapeHtml(manageSyncError)}</div>`
        : ""
    }

    ${
      manageSavedNotice && !manageSyncError
        ? `<div class="manage-save-banner">
            <span>✓ ${escapeHtml(manageSavedNotice.message)}</span>
            <button type="button" class="btn-outline-sm" data-tab="${escapeHtml(manageSavedNotice.targetTab)}">
              ${escapeHtml(manageSavedNotice.targetLabel)}
            </button>
          </div>`
        : ""
    }

    <div class="manage-tabs" role="tablist" aria-label="Manage sections">
      ${manageTabsHtml}
    </div>

    ${sectionHtml}
  `;
}

function bindManagePageEvents(root) {
  const googleBtn = document.getElementById("google-signin-btn");
  if (googleBtn) {
    googleBtn.addEventListener("click", handleGoogleSignIn);
    return;
  }

  const signoutBtn = document.getElementById("signout-btn");
  if (signoutBtn) {
    signoutBtn.addEventListener("click", async () => {
      if (isCloudEnabled() && fbAuth) {
        try {
          await fbAuth.signOut();
        } catch (err) {
          console.warn("Firebase signOut error:", err);
        }
      }
      teacherSession = null;
      manageSyncError = "";
      saveSession(null);
      renderAll();
    });
  }

  const forceSyncBtn = document.getElementById("force-sync-btn");
  if (forceSyncBtn) {
    forceSyncBtn.addEventListener("click", async () => {
      await saveState(state);
      if (!manageSyncError) {
        manageSavedNotice = {
          message: "All local changes synced to Firebase Cloud.",
          targetTab: previousTab || "home",
          targetLabel: "View Site →",
        };
      }
      renderMain();
    });
  }

  root.querySelectorAll("[data-manage-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeManageTab = btn.dataset.manageTab;
      manageSavedNotice = null;
      renderMain();
    });
  });

  const parseTextareaLines = (id) => {
    return document
      .getElementById(id)
      .value.split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
  };

  // 1. Home Page Manage
  const homePhotoInput = document.getElementById("input-home-photo-file");
  if (homePhotoInput) {
    homePhotoInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      pendingHomePhotoData = await compressImageFile(file);
      setImagePreviewBox("home-photo-preview", "home-photo-preview-img", pendingHomePhotoData);
    });
  }

  const clearHomePhotoBtn = document.getElementById("clear-home-photo-btn");
  if (clearHomePhotoBtn) {
    clearHomePhotoBtn.addEventListener("click", () => {
      pendingHomePhotoData = "";
      if (homePhotoInput) homePhotoInput.value = "";
      setImagePreviewBox("home-photo-preview", "home-photo-preview-img", "");
    });
  }

  const resetBtn = document.getElementById("reset-demo-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", async () => {
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(DEFAULT_DATA);
      activeQuarter = state.currentQuarter;
      pendingHomePhotoData = null;
      pendingTeacherPhotoData = null;
      pendingNewsPhotoData = "";
      pendingBlankCopyData = "";
      pendingBlankCopyName = "";
      await saveState(state);
      manageSavedNotice = {
        message: "Demo data reset to defaults.",
        targetTab: "home",
        targetLabel: "View Home Page →",
      };
      renderAll();
    });
  }

  const formHome = document.getElementById("manage-form-home");
  if (formHome) {
    formHome.addEventListener("submit", async (e) => {
      e.preventDefault();
      state.homeSubheading = document.getElementById("input-home-subheading").value.trim();
      state.nowReading = document.getElementById("input-now-reading").value.trim();
      state.nowReadingDetail = document.getElementById("input-reading-note").value.trim();
      state.pinnedNote = document.getElementById("input-pinned").value.trim();
      state.weeklyFocus = document.getElementById("input-focus").value.trim();
      state.dailyReminder = document.getElementById("input-daily-reminder").value.trim();
      if (pendingHomePhotoData !== null) {
        state.homePhoto = pendingHomePhotoData;
        pendingHomePhotoData = null;
      }
      await saveState(state);
      manageSavedNotice = {
        message: "Home page settings saved.",
        targetTab: "home",
        targetLabel: "View Home Page →",
      };
      renderAll();
    });
  }

  // 2. Meet Teacher Manage
  const teacherPhotoInput = document.getElementById("input-teacher-photo-file");
  if (teacherPhotoInput) {
    teacherPhotoInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      pendingTeacherPhotoData = await compressImageFile(file);
      setImagePreviewBox("teacher-photo-preview", "teacher-photo-preview-img", pendingTeacherPhotoData);
    });
  }

  const clearTeacherPhotoBtn = document.getElementById("clear-teacher-photo-btn");
  if (clearTeacherPhotoBtn) {
    clearTeacherPhotoBtn.addEventListener("click", () => {
      pendingTeacherPhotoData = "";
      if (teacherPhotoInput) teacherPhotoInput.value = "";
      setImagePreviewBox("teacher-photo-preview", "teacher-photo-preview-img", "");
    });
  }

  const formTeacher = document.getElementById("manage-form-teacher");
  if (formTeacher) {
    formTeacher.addEventListener("submit", async (e) => {
      e.preventDefault();
      const prev = state.teacherProfile || structuredClone(DEFAULT_DATA.teacherProfile);
      state.teacherProfile = {
        ...prev,
        photo: pendingTeacherPhotoData !== null ? pendingTeacherPhotoData : prev.photo,
        aboutMe: document.getElementById("input-teacher-about").value.trim(),
        education: parseTextareaLines("input-teacher-education"),
        teachingMethods: parseTextareaLines("input-teacher-methods"),
        whatToExpect: parseTextareaLines("input-teacher-expect"),
        funFacts: parseTextareaLines("input-teacher-facts"),
        contactNote: document.getElementById("input-teacher-contact-note").value.trim(),
      };
      pendingTeacherPhotoData = null;
      await saveState(state);
      manageSavedNotice = {
        message: "Meet Your Teacher page saved.",
        targetTab: "about",
        targetLabel: "View Meet Your Teacher →",
      };
      renderAll();
    });
  }

  // 3. Assignments Manage
  const currentQuarterSelect = document.getElementById("input-current-quarter");
  if (currentQuarterSelect) {
    currentQuarterSelect.addEventListener("change", (e) => {
      const q = e.target.value;
      const ov =
        (state.quarterOverviews && state.quarterOverviews[q]) || DEFAULT_DATA.quarterOverviews[q];
      document.getElementById("input-quarter-summary").value = ov ? ov.summary : "";
    });
  }

  const formQuarter = document.getElementById("manage-form-quarter");
  if (formQuarter) {
    formQuarter.addEventListener("submit", async (e) => {
      e.preventDefault();
      const chosenQuarter = document.getElementById("input-current-quarter").value;
      const summaryText = document.getElementById("input-quarter-summary").value.trim();
      state.currentQuarter = chosenQuarter;
      activeQuarter = chosenQuarter;
      if (!state.quarterOverviews) {
        state.quarterOverviews = structuredClone(DEFAULT_DATA.quarterOverviews);
      }
      state.quarterOverviews[chosenQuarter] = {
        ...(state.quarterOverviews[chosenQuarter] || DEFAULT_DATA.quarterOverviews[chosenQuarter]),
        summary: summaryText,
      };
      await saveState(state);
      manageSavedNotice = {
        message: `${chosenQuarter} focus saved.`,
        targetTab: "assignments",
        targetLabel: "View Assignments →",
      };
      renderAll();
    });
  }

  const blankFileInput = document.getElementById("input-new-blank-file");
  if (blankFileInput) {
    blankFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      const statusEl = document.getElementById("blank-copy-status");
      if (!file) return;
      if (file.size > 1500000) {
        alert("For files larger than 1.5 MB, please paste a Google Doc / Drive link instead.");
        e.target.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        pendingBlankCopyData = reader.result;
        pendingBlankCopyName = file.name;
        statusEl.style.display = "flex";
        statusEl.textContent = `Attached blank copy: ${file.name}`;
      };
      reader.readAsDataURL(file);
    });
  }

  const formAssignment = document.getElementById("manage-form-assignment");
  if (formAssignment) {
    formAssignment.addEventListener("submit", async (e) => {
      e.preventDefault();
      const newTitle = document.getElementById("input-new-assignment").value.trim();
      const newQuarter = document.getElementById("input-new-quarter").value;
      const newCategory = document.getElementById("input-new-category").value;
      const newDueDate = document.getElementById("input-new-due").value;
      const newPoints = Number(document.getElementById("input-new-points").value);
      const newWhat = document.getElementById("input-new-what").value.trim();
      const blankUrl = document.getElementById("input-new-blank-url").value.trim();
      if (!newTitle) return;

      state.assignments.push({
        id: "custom-" + Date.now(),
        title: newTitle,
        quarter: newQuarter || activeQuarter,
        category: newCategory || "Classwork",
        dueDate: newDueDate || toIsoDate(TODAY_DATE),
        points: Number.isFinite(newPoints) && newPoints >= 0 ? newPoints : 100,
        status: "upcoming",
        what: newWhat || "Added via Teacher Manage.",
        required: "See class directions.",
        example: "Ask Mr. Young if you need a model.",
        blankCopyData: pendingBlankCopyData || "",
        blankCopyName: pendingBlankCopyName || "",
        blankCopyUrl: blankUrl || "",
      });
      activeQuarter = newQuarter || activeQuarter;
      pendingBlankCopyData = "";
      pendingBlankCopyName = "";
      await saveState(state);
      manageSavedNotice = {
        message: `Posted "${newTitle}" to ${activeQuarter}.`,
        targetTab: "assignments",
        targetLabel: "View Assignments →",
      };
      renderAll();
    });
  }

  // 4. Weekly News Manage
  const newsPhotoInput = document.getElementById("input-news-photo-file");
  const newsPhotoUrlInput = document.getElementById("input-news-photo-url");
  if (newsPhotoInput) {
    newsPhotoInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      pendingNewsPhotoData = await compressImageFile(file);
      if (newsPhotoUrlInput) newsPhotoUrlInput.value = "";
      setImagePreviewBox("news-photo-preview", "news-photo-preview-img", pendingNewsPhotoData);
    });
  }
  if (newsPhotoUrlInput) {
    newsPhotoUrlInput.addEventListener("input", (e) => {
      const url = e.target.value.trim();
      if (url) {
        pendingNewsPhotoData = "";
        if (newsPhotoInput) newsPhotoInput.value = "";
        setImagePreviewBox("news-photo-preview", "news-photo-preview-img", url);
      } else if (!pendingNewsPhotoData) {
        setImagePreviewBox("news-photo-preview", "news-photo-preview-img", "");
      }
    });
  }

  const clearNewsPhotoBtn = document.getElementById("clear-news-photo-btn");
  if (clearNewsPhotoBtn) {
    clearNewsPhotoBtn.addEventListener("click", () => {
      pendingNewsPhotoData = "";
      if (newsPhotoInput) newsPhotoInput.value = "";
      if (newsPhotoUrlInput) newsPhotoUrlInput.value = "";
      setImagePreviewBox("news-photo-preview", "news-photo-preview-img", "");
    });
  }

  const formNews = document.getElementById("manage-form-news");
  if (formNews) {
    formNews.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("input-news-title").value.trim();
      const publishDate = document.getElementById("input-news-date").value;
      const body = document.getElementById("input-news-body").value.trim();
      const photoUrl = newsPhotoUrlInput ? newsPhotoUrlInput.value.trim() : "";
      const caption = document.getElementById("input-news-caption").value.trim();
      if (!title || !body) return;

      const mondayIso = getMondayIso(publishDate || toIsoDate(TODAY_DATE));
      state.news.unshift({
        id: "news-" + Date.now(),
        isoDate: mondayIso,
        createdAt: Date.now(),
        date: formatWeekOfLabel(mondayIso, mondayIso),
        title,
        body,
        photo: pendingNewsPhotoData || photoUrl || "",
        photoCaption: caption,
      });

      pendingNewsPhotoData = "";
      await saveState(state);
      manageSavedNotice = {
        message: `Published "${title}" to Weekly News.`,
        targetTab: "news",
        targetLabel: "View Weekly News →",
      };
      renderAll();
    });
  }

  // 5. Calendar Manage
  const formEvent = document.getElementById("manage-form-event");
  if (formEvent) {
    formEvent.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("input-event-title").value.trim();
      const date = document.getElementById("input-event-date").value;
      const endDate = document.getElementById("input-event-end-date").value;
      const time = document.getElementById("input-event-time").value.trim();
      const kind = document.getElementById("input-event-kind").value;
      const note = document.getElementById("input-event-note").value.trim();
      if (!title || !date) return;

      state.events.push({
        id: "ev-" + Date.now(),
        date,
        endDate: endDate && endDate >= date ? endDate : "",
        time,
        title,
        kind,
        note,
      });
      selectedCalendarDate = date;
      await saveState(state);
      manageSavedNotice = {
        message: `Added "${title}" to Calendar.`,
        targetTab: "calendar",
        targetLabel: "View Calendar →",
      };
      renderAll();
    });
  }

  // 6. Weekly News Banner & Parent Resources Manage
      const formNewsBanner = document.getElementById("manage-form-news-banner");
      if (formNewsBanner) {
        formNewsBanner.addEventListener("submit", async (e) => {
          e.preventDefault();
          state.newsBannerTitle = document.getElementById("input-news-banner-title").value.trim();
          state.newsBannerSubtitle = document.getElementById("input-news-banner-subtitle").value.trim();
          await saveState(state);
          manageSavedNotice = {
            message: "Weekly News banner header saved.",
            targetTab: "news",
            targetLabel: "View Weekly News →",
          };
          renderAll();
        });
      }

      const formParents = document.getElementById("manage-form-parents");
  if (formParents) {
    formParents.addEventListener("submit", async (e) => {
      e.preventDefault();
      state.email = document.getElementById("input-parent-email").value.trim();
      state.conference = document.getElementById("input-parent-conference").value.trim();
      state.room = document.getElementById("input-parent-room").value.trim();
      state.tutoring = document.getElementById("input-parent-tutoring").value.trim();

      const currentPr = state.parentResources || structuredClone(DEFAULT_DATA.parentResources);
      state.parentResources = {
        ...currentPr,
        contactIntro: document.getElementById("input-parent-contact-intro").value.trim(),
        policies: parseTextareaLines("input-parent-policies"),
        whatStudentsNeed: parseTextareaLines("input-parent-need"),
        supportAtHome: parseTextareaLines("input-parent-home"),
        ifStudentNeedsHelp: parseTextareaLines("input-parent-help"),
        conferences: document.getElementById("input-parent-conferences").value.trim(),
        wishList: parseTextareaLines("input-parent-wishlist"),
        wishlistUrl: document.getElementById("input-parent-wishlist-url")?.value.trim() || "",
        helpfulLinks: [
          {
            label: "District Calendar",
            note: "Add district link",
            url: document.getElementById("input-link-district").value.trim(),
          },
          {
            label: "Student / Parent Portal",
            note: "Add portal link",
            url: document.getElementById("input-link-portal").value.trim(),
          },
          {
            label: "Class Platform",
            note: "Add platform link",
            url: document.getElementById("input-link-platform").value.trim(),
          },
          {
            label: "Library Resources",
            note: "Add library link",
            url: document.getElementById("input-link-library").value.trim(),
          },
          {
            label: "School Contact Information",
            note: "Add school contact link",
            url: document.getElementById("input-link-school").value.trim(),
          },
        ],
      };

      await saveState(state);
      manageSavedNotice = {
        message: "Parent Resources saved.",
        targetTab: "parents",
        targetLabel: "View Parent Resources →",
      };
      renderAll();
    });
  }

  // 7. Access & Audit Manage
  const addEmailForm = document.getElementById("manage-form-add-email");
  if (addEmailForm) {
    addEmailForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = document.getElementById("input-authorized-email");
      const newEmail = input.value.trim().toLowerCase();
      if (!newEmail) return;
      const list = getAuthorizedEmails();
      if (!list.includes(newEmail)) {
        state.authorizedEmails = [...list, newEmail];
        await saveState(state);
        manageSavedNotice = {
          message: `Added ${newEmail} to authorized admins.`,
          targetTab: "home",
          targetLabel: "View Home →",
        };
      }
      renderAll();
    });
  }

  root.querySelectorAll("[data-remove-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = btn.dataset.removeEmail.toLowerCase();
      const remaining = getAuthorizedEmails().filter((e) => e !== target);
      if (!remaining.length) return;
      state.authorizedEmails = remaining;
      await saveState(state);
      renderMain();
    });
  });

  const clearAuditBtn = document.getElementById("clear-audit-log-btn");
  if (clearAuditBtn) {
    clearAuditBtn.addEventListener("click", async () => {
      if (isCloudEnabled() && teacherSession?.mode === "firebase") {
        try {
          const snap = await fbDb.collection("auditLog").get();
          const batch = fbDb.batch();
          snap.docs.forEach((doc) => batch.delete(doc.ref));
          await batch.commit();
        } catch (err) {
          console.error("Failed to clear cloud audit log:", err);
        }
      }
      state.auditLog = [];
      saveState(state, true);
      renderMain();
    });
  }

  root.querySelectorAll("[data-delete-assignment]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.deleteAssignment;
      state.assignments = state.assignments.filter((a) => a.id !== targetId);
      await saveState(state);
      renderMain();
    });
  });

  root.querySelectorAll("[data-delete-event]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const targetId = btn.dataset.deleteEvent;
      state.events = state.events.filter((ev, idx) => (ev.id || String(idx)) !== targetId);
      await saveState(state);
      renderMain();
    });
  });
}

function setImagePreviewBox(boxId, imgId, src) {
  const box = document.getElementById(boxId);
  const img = document.getElementById(imgId);
  if (!box || !img) return;
  if (src) {
    img.src = src;
    box.classList.add("has-image");
  } else {
    img.removeAttribute("src");
    box.classList.remove("has-image");
  }
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

let isHandlingPopupSignIn = false;

async function verifyAuthorizedCloudUser(user) {
  const email = (user?.email || "").trim().toLowerCase();
  if (!email) throw new Error("Missing Google account email");
  const accessRef = fbDb.collection("admin").doc("access");
  const accessSnap = await accessRef.get();
  if (accessSnap.exists) {
    const allowed = (accessSnap.data()?.authorizedEmails || [])
      .map((e) => String(e).trim().toLowerCase())
      .filter(Boolean);
    if (!allowed.includes(email)) {
      throw new Error("Account is not in authorizedEmails allowlist");
    }
    state.authorizedEmails = allowed;
  } else {
    await accessRef.set({ authorizedEmails: [email] });
    state.authorizedEmails = [email];
  }
  return email;
}

async function handleGoogleSignIn() {
  if (isCloudEnabled()) {
    isHandlingPopupSignIn = true;
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const cred = await fbAuth.signInWithPopup(provider);
      const user = cred.user;
      const email = (user?.email || "").trim().toLowerCase();

      // Verify both Firestore Security Rules and the authorizedEmails allowlist
      try {
        await verifyAuthorizedCloudUser(user);
        const siteSnap = await fbDb.collection("site").doc("config").get();
        if (!siteSnap.exists) {
          state.authorizedEmails = [email];
          await syncStateToCloud(state);
        }

        await writeCloudAuditEntry(email, user.displayName, "allowed", "Signed in via Google");
        await loadCloudAdminData();
        authDeniedMessage = "";
        teacherSession = {
          name: user.displayName || state.teacher,
          email,
          mode: "firebase",
        };
        saveSession(teacherSession);
        renderAll();
      } catch (permErr) {
        await writeCloudAuditEntry(
          email,
          user?.displayName,
          "denied",
          "Unauthorized Google account tried to sign in"
        );
        await fbAuth.signOut();
        teacherSession = null;
        saveSession(null);
        authDeniedMessage = `Access denied for "${email}". This attempt has been logged in the Admin Audit Log.`;
        renderMain();
      }
    } catch (err) {
      if (err?.code !== "auth/popup-closed-by-user") {
        authDeniedMessage = err?.message || "Google Sign-In could not complete.";
        renderMain();
      }
    } finally {
      isHandlingPopupSignIn = false;
    }
    return;
  }

  // Local file:// preview fallback: tests typed email against authorizedEmails and logs attempts
  const previewInput = document.getElementById("preview-login-email");
  const emailToTest = previewInput ? previewInput.value.trim() : state.email;
  attemptTeacherSignIn(emailToTest, state.teacher);
}

function initFirebase() {
  if (!window.firebase || window.location.protocol === "file:") return;
  try {
    if (teacherSession && teacherSession.mode !== "firebase") {
      teacherSession = null;
      saveSession(null);
    }
    fbApp = window.firebase.apps?.length
      ? window.firebase.app()
      : window.firebase.initializeApp(FIREBASE_CONFIG);
    fbAuth = window.firebase.auth();
    fbDb = window.firebase.firestore();

    loadCloudPublicData().then(() => {
      subscribeCloudPublicData();
    });

    fbAuth.onAuthStateChanged(async (user) => {
      if (isHandlingPopupSignIn) return;
      if (!user) {
        if (teacherSession) {
          teacherSession = null;
          saveSession(null);
          renderAll();
        }
        return;
      }
      try {
        const email = await verifyAuthorizedCloudUser(user);
        await loadCloudAdminData();
        authDeniedMessage = "";
        teacherSession = {
          name: user.displayName || state.teacher,
          email,
          mode: "firebase",
        };
        saveSession(teacherSession);
        renderAll();
      } catch {
        const deniedEmail = (user?.email || "").trim().toLowerCase();
        await fbAuth.signOut();
        teacherSession = null;
        saveSession(null);
        if (deniedEmail) {
          authDeniedMessage = `Access denied for "${deniedEmail}". Only authorized email accounts can open Manage.`;
        }
        renderAll();
      }
    });
  } catch (err) {
    console.warn("Firebase init skipped:", err);
  }
}

function renderAll() {
  renderNav();
  renderManageButtons();
  renderMain();
}

document.addEventListener("DOMContentLoaded", () => {
  const prePaintedTheme = document.documentElement.getAttribute("data-theme");
  const savedTheme =
    prePaintedTheme ||
    localStorage.getItem(THEME_KEY) ||
    localStorage.getItem("bernal_elar_theme") ||
    "dark";
  applyTheme(savedTheme, false);
  updateScrollProgress();
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", () => {
    positionDesktopNavIndicator();
    if (!calendarUserSelectedMode) {
      const preferredMode = window.innerWidth <= 768 ? "week" : "month";
      if (preferredMode !== calendarMode) {
        calendarMode = preferredMode;
        if (currentTab === "calendar") renderMain();
      }
    }
  });

  if (window.location.hash === "#manage") {
    currentTab = "manage";
  }

  initFirebase();
  renderAll();

  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#manage") {
      goToManage();
    }
  });

  const brandLink = document.querySelector(".brand");
  if (brandLink) {
    brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      navigateToTab("home");
    });
  }

  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark", true);
  });

  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    const mobileNav = document.getElementById("mobile-nav");
    const isOpen = mobileNav.classList.toggle("is-open");
    document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  document.getElementById("header-manage-btn")?.addEventListener("click", () => goToManage());
  document.getElementById("footer-manage-btn")?.addEventListener("click", () => goToManage());

  const modalCloseBtn = document.getElementById("assignment-modal-close-btn");
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeAssignmentModal);
  }
  const modalBackdrop = document.getElementById("assignment-modal-backdrop");
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeAssignmentModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (openModalAssignmentId) {
        closeAssignmentModal();
      } else {
        const mobileNav = document.getElementById("mobile-nav");
        if (mobileNav && mobileNav.classList.contains("is-open")) {
          mobileNav.classList.remove("is-open");
          document.getElementById("mobile-menu-btn")?.setAttribute("aria-expanded", "false");
        }
      }
    }
  });
});
