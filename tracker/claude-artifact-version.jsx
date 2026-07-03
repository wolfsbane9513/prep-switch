import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Flag, CheckCircle2, Circle, AlertTriangle, Activity, RotateCcw, Target } from "lucide-react";

// ---------- Resources ----------
const R = {
  neet: { l: "NeetCode 150", u: "https://neetcode.io/practice" },
  road: { l: "NeetCode roadmap", u: "https://neetcode.io/roadmap" },
  lc: { l: "LeetCode", u: "https://leetcode.com" },
  lcco: { l: "LeetCode company lists (Premium)", u: "https://leetcode.com/problem-list/" },
  pat: { l: "Sean Prashad patterns", u: "https://seanprashad.com/leetcode-patterns/" },
  tih: { l: "Tech Interview Handbook", u: "https://www.techinterviewhandbook.org/" },
  // Python
  pydocs: { l: "Python official tutorial", u: "https://docs.python.org/3/tutorial/" },
  py4e: { l: "Python for Everybody (free course)", u: "https://www.py4e.com/" },
  realpy: { l: "Real Python", u: "https://realpython.com/" },
  corey: { l: "Corey Schafer (YouTube)", u: "https://www.youtube.com/@coreyms" },
  exercism: { l: "Exercism - Python track", u: "https://exercism.org/tracks/python" },
  fluent: { l: '"Fluent Python" - Ramalho', u: "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/" },
  autobore: { l: "Automate the Boring Stuff (free)", u: "https://automatetheboringstuff.com/" },
  // ML / AI
  sq: { l: "StatQuest (YouTube)", u: "https://www.youtube.com/@statquest" },
  ey: { l: "Eugene Yan - applied ML/evals", u: "https://eugeneyan.com/writing/" },
  alammar: { l: "The Illustrated Transformer", u: "https://jalammar.github.io/illustrated-transformer/" },
  b3: { l: "3Blue1Brown - neural nets", u: "https://www.3blue1brown.com/topics/neural-networks" },
  lcRag: { l: "LangChain docs", u: "https://python.langchain.com/" },
  lgraph: { l: "LangGraph docs (agents)", u: "https://langchain-ai.github.io/langgraph/" },
  lidx: { l: "LlamaIndex docs", u: "https://docs.llamaindex.ai/" },
  pine: { l: "Pinecone Learn", u: "https://www.pinecone.io/learn/" },
  ragas: { l: "RAGAS docs (evals)", u: "https://docs.ragas.io/" },
  dlai: { l: "DeepLearning.AI short courses", u: "https://www.deeplearning.ai/short-courses/" },
  hfpeft: { l: "HF PEFT / LoRA docs", u: "https://huggingface.co/docs/peft" },
  hftf: { l: "HF Transformers docs", u: "https://huggingface.co/docs/transformers" },
  smith: { l: "LangSmith tracing", u: "https://docs.smith.langchain.com/" },
  huyen: { l: '"Designing ML Systems" - Huyen', u: "https://huyenchip.com/blog/" },
  mlsd: { l: '"ML System Design Interview" - Aminian & Xu', u: "https://bytebytego.com/" },
  genai: { l: '"Generative AI System Design Interview"', u: "https://bytebytego.com/" },
  xu: { l: '"System Design Interview" Vol 1-2 - Alex Xu', u: "https://bytebytego.com/" },
  exp: { l: "Exponent (system design/FDE)", u: "https://www.tryexponent.com/" },
  mock: { l: "interviewing.io", u: "https://interviewing.io/" },
  anth: { l: "Anthropic Core Views + RSP", u: "https://www.anthropic.com/news/core-views-on-ai-safety" },
  levels: { l: "Levels.fyi", u: "https://www.levels.fyi/" },
};

// ---------- Phases ----------
const PHASES = {
  1: { name: "Foundations - Python & DSA rebuild", ring: "ring-amber-400/40", bar: "bg-amber-400", chip: "bg-amber-400/15 text-amber-300 border-amber-400/30" },
  2: { name: "DSA depth", ring: "ring-emerald-400/40", bar: "bg-emerald-400", chip: "bg-emerald-400/15 text-emerald-300 border-emerald-400/30" },
  3: { name: "ML system design + applied AI", ring: "ring-violet-400/40", bar: "bg-violet-400", chip: "bg-violet-400/15 text-violet-300 border-violet-400/30" },
  4: { name: "Mocks, applications & behavioral", ring: "ring-rose-400/40", bar: "bg-rose-400", chip: "bg-rose-400/15 text-rose-300 border-rose-400/30" },
};

// ---------- 26-week plan ----------
const WEEKS = [
  { n: 1, p: 1, theme: "Python foundations + Arrays & Hashing", dsa: "Arrays & Hashing", ml: "", mlRes: [],
    pyLabel: "Foundations - syntax, data structures, functions", pyRes: [R.py4e, R.pydocs, R.corey],
    py: ["Setup, variables, types, strings & f-strings, print/input (1h)", "Control flow: if/for/while, functions, scope, truthiness (1h)", "list, tuple, dict, set - operations + when to use each (2h)", "Drills: rewrite today's DSA solutions in clean Python + 10 small exercises"],
    pool: ["Contains Duplicate", "Valid Anagram", "Two Sum", "Group Anagrams", "Top K Frequent Elements", "Product of Array Except Self", "Valid Sudoku", "Encode and Decode Strings", "Longest Consecutive Sequence"] },
  { n: 2, p: 1, theme: "Python idioms + Two Pointers", dsa: "Two Pointers", ml: "", mlRes: [],
    pyLabel: "Idioms - comprehensions, slicing, sorting, mutability", pyRes: [R.realpy, R.exercism, R.corey],
    py: ["List/dict/set comprehensions; slicing (1h)", "enumerate, zip, sorted() with key/lambda, tuple unpacking (1h)", "Mutability, copy vs deepcopy, common gotchas, default-arg trap (2h)", "Drills: refactor solutions with comprehensions; Exercism easy set"],
    pool: ["Valid Palindrome", "Two Sum II (sorted)", "3Sum", "Container With Most Water", "Trapping Rain Water"] },
  { n: 3, p: 1, theme: "Python stdlib + Sliding Window", dsa: "Sliding Window", ml: "", mlRes: [],
    pyLabel: "Stdlib - collections, heapq, generators, strings", pyRes: [R.realpy, R.pydocs, R.exercism],
    py: ["collections: defaultdict, Counter, deque (1h)", "heapq (min-heap idioms), bisect, itertools basics (1h)", "Iterators & generators, yield; string methods deep-dive (2h)", "Drills: re-solve 3 array/hash problems using collections/heapq"],
    pool: ["Best Time to Buy and Sell Stock", "Longest Substring Without Repeating Characters", "Longest Repeating Character Replacement", "Permutation in String", "Minimum Window Substring", "Sliding Window Maximum"] },
  { n: 4, p: 1, theme: "Python OOP + Stack", dsa: "Stack", ml: "", mlRes: [],
    pyLabel: "OOP, dunders, exceptions, Big-O", pyRes: [R.realpy, R.fluent, R.corey],
    py: ["Classes, __init__, methods, @property (1h)", "Dunder methods: __eq__, __hash__, __lt__ (objects in sets/dicts/heaps) (1h)", "Exceptions, context managers, typing basics; Big-O in Python (2h)", "Drills: implement an LRU-style class + write simple tests"],
    pool: ["Valid Parentheses", "Min Stack", "Evaluate Reverse Polish Notation", "Generate Parentheses", "Daily Temperatures", "Car Fleet", "Largest Rectangle in Histogram"] },
  { n: 5, p: 1, theme: "Binary Search + Linked List", dsa: "Binary Search / Linked List", ml: "Vector DBs + hybrid search (BM25 + dense)", mlRes: [R.lidx, R.pine],
    pool: ["Binary Search", "Search a 2D Matrix", "Koko Eating Bananas", "Find Minimum in Rotated Sorted Array", "Search in Rotated Sorted Array", "Time Based Key-Value Store", "Reverse Linked List", "Merge Two Sorted Lists"] },
  { n: 6, p: 1, theme: "Linked List + Trees intro - consolidate", dsa: "Linked List / Trees", ml: "ML system design framework preview", mlRes: [R.mlsd],
    pool: ["Reorder List", "Remove Nth Node From End of List", "Copy List With Random Pointer", "Add Two Numbers", "Linked List Cycle", "LRU Cache", "Invert Binary Tree", "Maximum Depth of Binary Tree", "Diameter of Binary Tree"],
    gate: "W6 gate - solve easy + early-medium arrays/strings/trees without hints? Target ~80 problems done." },
  { n: 7, p: 2, theme: "Trees", dsa: "Trees", ml: "Maintenance: RAGAS eval overview", mlRes: [R.ragas],
    pool: ["Balanced Binary Tree", "Same Tree", "Subtree of Another Tree", "Lowest Common Ancestor of a BST", "Binary Tree Level Order Traversal", "Binary Tree Right Side View", "Count Good Nodes in Binary Tree", "Validate Binary Search Tree", "Kth Smallest Element in a BST", "Construct Binary Tree from Preorder and Inorder"] },
  { n: 8, p: 2, theme: "Tries + Heap / Priority Queue", dsa: "Tries / Heap", ml: "Maintenance: agentic patterns", mlRes: [R.lgraph, R.dlai],
    pool: ["Implement Trie (Prefix Tree)", "Design Add and Search Words", "Word Search II", "Kth Largest Element in a Stream", "Last Stone Weight", "K Closest Points to Origin", "Kth Largest Element in an Array", "Task Scheduler", "Design Twitter", "Find Median from Data Stream"],
    gate: "W8 gate - solving early-mediums in <30 min? If NO, extend Phase 2 by 2-3 weeks (switch to 8-month track)." },
  { n: 9, p: 2, theme: "Backtracking", dsa: "Backtracking", ml: "ML SD 7-step framework", mlRes: [R.mlsd],
    pool: ["Subsets", "Combination Sum", "Permutations", "Subsets II", "Combination Sum II", "Word Search", "Palindrome Partitioning", "Letter Combinations of a Phone Number", "N-Queens"] },
  { n: 10, p: 2, theme: "Graphs", dsa: "Graphs", ml: "ML SD case: recommendation/feed", mlRes: [R.mlsd, R.ey],
    pool: ["Number of Islands", "Clone Graph", "Max Area of Island", "Pacific Atlantic Water Flow", "Surrounded Regions", "Rotting Oranges", "Course Schedule", "Course Schedule II", "Number of Connected Components", "Graph Valid Tree"] },
  { n: 11, p: 2, theme: "Advanced Graphs", dsa: "Advanced Graphs", ml: "ML SD case: search ranking", mlRes: [R.mlsd, R.ey],
    pool: ["Redundant Connection", "Word Ladder", "Network Delay Time", "Reconstruct Itinerary", "Min Cost to Connect All Points", "Swim in Rising Water", "Alien Dictionary", "Cheapest Flights Within K Stops"] },
  { n: 12, p: 2, theme: "1-D Dynamic Programming", dsa: "1-D DP", ml: "Designing ML Systems: data + features", mlRes: [R.huyen],
    pool: ["Climbing Stairs", "Min Cost Climbing Stairs", "House Robber", "House Robber II", "Longest Palindromic Substring", "Palindromic Substrings", "Decode Ways", "Coin Change", "Maximum Product Subarray", "Word Break", "Longest Increasing Subsequence", "Partition Equal Subset Sum"] },
  { n: 13, p: 2, theme: "2-D DP + ML system design ramp", dsa: "2-D DP", ml: "RAG end-to-end; START portfolio project", mlRes: [R.genai, R.lidx],
    pool: ["Unique Paths", "Longest Common Subsequence", "Best Time to Buy/Sell With Cooldown", "Coin Change II", "Target Sum", "Interleaving String", "Longest Increasing Path in a Matrix", "Distinct Subsequences", "Edit Distance", "Burst Balloons", "Regular Expression Matching"] },
  { n: 14, p: 2, theme: "Greedy + Intervals - NeetCode 150 done", dsa: "Greedy / Intervals", ml: "Portfolio: hybrid search + reranking", mlRes: [R.lidx, R.genai],
    pool: ["Maximum Subarray", "Jump Game", "Jump Game II", "Gas Station", "Hand of Straights", "Merge Triplets to Form Target", "Partition Labels", "Valid Parenthesis String", "Insert Interval", "Merge Intervals", "Non-overlapping Intervals", "Meeting Rooms", "Meeting Rooms II", "Minimum Interval to Include Each Query"],
    milestone: "NeetCode 150 complete", gate: "W14 gate - NeetCode 150 done? Most mediums <30 min, comfortable with graphs + basic DP?" },
  { n: 15, p: 3, theme: "Company-tagged sets + ML SD cases", dsa: "Top-6 company-tagged mediums", ml: "Portfolio: RAGAS evals, LLM-as-judge", mlRes: [R.ragas, R.ey], pool: [] },
  { n: 16, p: 3, theme: "Company-tagged + Math/Bit - Wave 1 opens", dsa: "Math & Bit Manipulation", ml: "Fine-tuning vs RAG vs prompting; LoRA/QLoRA", mlRes: [R.hfpeft, R.dlai],
    pool: ["Single Number", "Number of 1 Bits", "Counting Bits", "Reverse Bits", "Missing Number", "Sum of Two Integers", "Rotate Image", "Spiral Matrix", "Set Matrix Zeroes", "Pow(x, n)", "Happy Number", "Plus One"],
    apps: "WAVE 1 apply: Adobe, Databricks, Microsoft, Atlassian, Sarvam" },
  { n: 17, p: 3, theme: "Mixed timed DSA + applied-AI evals", dsa: "Mixed timed mediums (company-tagged)", ml: "Inference: latency, KV-cache, quantization", mlRes: [R.hftf, R.ey], pool: [] },
  { n: 18, p: 3, theme: "DSA maintenance + mocks begin", dsa: "Maintenance + mock problems", ml: "Portfolio polish; tracing/observability", mlRes: [R.smith], pool: [],
    apps: "Continue Wave 1; schedule weekly mocks" },
  { n: 19, p: 4, theme: "System design + applied-AI depth; mocks", dsa: "Mock problems (timed)", ml: "GenAI system design interview cases", mlRes: [R.genai, R.xu], pool: [] },
  { n: 20, p: 4, theme: "Ship portfolio; end-to-end ML SD", dsa: "Mock problems (timed)", ml: "Ship portfolio to GitHub; full ML SD run", mlRes: [R.genai, R.mlsd], pool: [],
    milestone: "Portfolio project live", gate: "W20 gate - run a 45-min ML system design end-to-end + whiteboard a RAG architecture? Portfolio live?" },
  { n: 21, p: 4, theme: "Mocks (coding + SD) + behavioral STAR", dsa: "Coding mocks", ml: "System design mocks; 5-6 STAR stories", mlRes: [R.xu, R.tih], pool: [] },
  { n: 22, p: 4, theme: "Mocks; FDE cases; Wave 2 apps", dsa: "Coding mocks", ml: "FDE / case-study mocks", mlRes: [R.exp, R.mock], pool: [],
    apps: "WAVE 2 apply: Google, Amazon, Nvidia + more. Run 8-12 loops in parallel." },
  { n: 23, p: 4, theme: "Mocks; applied AI; negotiation prep", dsa: "Coding mocks", ml: "Applied-AI deep dive; negotiation research", mlRes: [R.levels], pool: [] },
  { n: 24, p: 4, theme: "Interview crunch + maintenance", dsa: "Targeted weak-area drills", ml: "Company-specific prep per active loop", mlRes: [R.levels, R.mock], pool: [] },
  { n: 25, p: 4, theme: "Interview crunch + weak-area review", dsa: "Weak-area drills", ml: "Behavioral + Anthropic values refinement", mlRes: [R.anth, R.tih], pool: [] },
  { n: 26, p: 4, theme: "Buffer / offers / negotiation", dsa: "Light maintenance", ml: "Offer comparison; negotiation execution", mlRes: [R.levels], pool: [] },
];

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function probText(prefix, arr) {
  return arr && arr.length ? `${prefix}: ${arr.join(", ")} (timed)` : `${prefix} - timed set from this week's pool`;
}

function buildDays(w) {
  const { dsa, ml, p, mlRes, pool = [] } = w;
  const beh = w.n === 25 ? [R.anth, R.tih] : [R.tih];
  const mock = [R.mock, R.exp];
  const dsaNew = [R.neet, R.pat, R.lc];
  const rev = [R.neet, R.pat];
  const tagged = [R.lcco, R.tih];

  if (p === 1 || p === 2) {
    const m = pool.slice(0, 3), t = pool.slice(3, 6), th = pool.slice(6, 9), sat = pool.slice(9);
    const hasPy = Array.isArray(w.py);
    const pr = w.pyRes || mlRes;
    // slot builders: use Python in W1-4, else the ML/AI focus
    const wed = hasPy ? { text: `Python: ${w.py[0]}`, res: pr } : { text: ml, res: mlRes };
    const fri = hasPy ? { text: `Python: ${w.py[1]}`, res: pr } : { text: `System design / project: ${ml}`, res: mlRes };
    const satSlot = hasPy ? { text: `Python: ${w.py[2]}`, res: pr } : { text: ml, res: mlRes };
    const sunSlot = hasPy ? { text: `Python: ${w.py[3]} (2h)`, res: pr } : { text: `Applied AI: ${ml} (2h)`, res: mlRes };
    return [
      { hrs: "2h", tasks: [{ text: probText(`DSA new - ${dsa}`, m), res: dsaNew }] },
      { hrs: "2h", tasks: [{ text: probText(`DSA new - ${dsa}`, t), res: dsaNew }] },
      { hrs: "2h", tasks: [{ text: "DSA review - spaced repetition: redo 2 past misses", res: rev }, wed] },
      { hrs: "2h", tasks: [{ text: probText(`DSA new - ${dsa}`, th), res: dsaNew }] },
      { hrs: "2h", tasks: [{ text: "DSA review - redo prior fails", res: rev }, fri] },
      { hrs: "5h", tasks: [{ text: sat.length ? `DSA timed block incl. 1 hard: ${sat.join(", ")}` : "DSA timed block - 5-6 problems incl. 1 hard from week pool", res: dsaNew }, satSlot] },
      { hrs: "5h", tasks: [{ text: "DSA mixed review + contest-style (2h)", res: [R.neet, R.lc] }, sunSlot, { text: "Behavioral log / weekly review (1h)", res: beh }] },
    ];
  }
  if (p === 3) {
    const empty = pool.length === 0;
    const m = pool.slice(0, 2), th = pool.slice(2, 4), sat = pool.slice(4, 6);
    const dsaRes = empty ? tagged : dsaNew;
    const dtxt = (arr) => empty ? "DSA - company-tagged mediums (top-6 targets), timed" : probText(`DSA - ${dsa}`, arr);
    return [
      { hrs: "2h", tasks: [{ text: dtxt(m), res: dsaRes }] },
      { hrs: "2h", tasks: [{ text: `ML system design: ${ml}`, res: mlRes }] },
      { hrs: "2h", tasks: [{ text: "DSA review - spaced repetition (1h)", res: rev }, { text: `Applied AI: ${ml} (1h)`, res: mlRes }] },
      { hrs: "2h", tasks: [{ text: dtxt(th), res: dsaRes }] },
      { hrs: "2h", tasks: [{ text: `Portfolio project: ${ml}`, res: mlRes }] },
      { hrs: "5h", tasks: [{ text: empty ? "DSA timed - company-tagged (2h)" : probText("DSA timed (2h)", sat), res: dsaRes }, { text: `ML system design + portfolio: ${ml} (3h)`, res: mlRes }] },
      { hrs: "5h", tasks: [{ text: `Applied-AI depth: ${ml} (2h)`, res: mlRes }, { text: "DSA review (2h)", res: rev }, { text: "Behavioral STAR (1h)", res: beh }] },
    ];
  }
  // Phase 4
  return [
    { hrs: "2h", tasks: [{ text: `Coding mock OR DSA maintenance: ${dsa}`, res: [R.mock, R.neet] }] },
    { hrs: "2h", tasks: [{ text: `System design / mock prep: ${ml}`, res: mlRes }] },
    { hrs: "2h", tasks: [{ text: "DSA review (1h)", res: [R.neet] }, { text: "Applications + pipeline tracking (1h)", res: [R.levels] }] },
    { hrs: "2h", tasks: [{ text: "Coding mock + review", res: mock }] },
    { hrs: "2h", tasks: [{ text: `System design mock / FDE case study: ${ml}`, res: [R.exp, ...mlRes] }] },
    { hrs: "5h", tasks: [{ text: "DSA maintenance (2h)", res: [R.neet] }, { text: "Applied AI / portfolio (2h)", res: mlRes }, { text: "Behavioral (1h)", res: beh }] },
    { hrs: "5h", tasks: [{ text: "Full mock - coding or SD (2h)", res: mock }, { text: `Applied AI: ${ml} (2h)`, res: mlRes }, { text: "Applications / negotiation prep (1h)", res: [R.levels] }] },
  ];
}

const WEEKLY_TARGET = { 1: 15, 2: 18, 3: 10, 4: 8 };

function evaluate(w, e) {
  if (!e || e.hours == null) return null;
  const corrections = [];
  let flags = 0;
  const target = WEEKLY_TARGET[w.p];
  if (e.hours < 15) { corrections.push({ kind: "warn", t: `Time deficit (${e.hours}h logged). Protect DSA + Python first - cut lower-priority reading this week, keep the core blocks.` }); flags++; }
  if (w.n >= 4 && e.mediums != null && e.mediums < 50) { corrections.push({ kind: "warn", t: `Speed gap (${e.mediums}% mediums under time). Repeat this week's pattern, watch the solution for every miss, redo 3 cold. Don't advance the topic until >50%.` }); flags++; }
  if (e.confidence != null && e.confidence <= 2) { corrections.push({ kind: "warn", t: `Low confidence on "${w.dsa}". Re-study the pattern from first principles, then redo 3 problems from scratch tomorrow.` }); flags++; }
  if (e.problems != null && e.problems < target) { corrections.push({ kind: "info", t: `Volume below target (${e.problems}/${target}). Add a make-up block this weekend.` }); flags++; }
  if (flags === 0) corrections.push({ kind: "ok", t: "On track. Advance to next week as planned." });
  const status = flags === 0 ? "On track" : flags === 1 ? "Minor adjust" : "Behind - correct before advancing";
  const statusKind = flags === 0 ? "ok" : flags === 1 ? "info" : "warn";
  return { corrections, status, statusKind };
}

const STORAGE_KEY = "ravi-prep-v1";

export default function App() {
  const [week, setWeek] = useState(1);
  const [checks, setChecks] = useState({});
  const [evals, setEvals] = useState({});
  const [loaded, setLoaded] = useState(false);
  const skipSave = useRef(true);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(STORAGE_KEY);
        if (r && r.value) { const d = JSON.parse(r.value); setChecks(d.checks || {}); setEvals(d.evals || {}); if (d.week) setWeek(d.week); }
      } catch (_) {}
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    if (skipSave.current) { skipSave.current = false; return; }
    (async () => { try { await window.storage.set(STORAGE_KEY, JSON.stringify({ checks, evals, week })); } catch (_) {} })();
  }, [checks, evals, week, loaded]);

  const w = WEEKS[week - 1];
  const ph = PHASES[w.p];
  const days = buildDays(w);

  let totalTasks = 0, totalDone = 0;
  WEEKS.forEach((ww) => buildDays(ww).forEach((d, di) => d.tasks.forEach((_, ti) => { totalTasks++; if (checks[`w${ww.n}-${di}-${ti}`]) totalDone++; })));
  const pct = totalTasks ? Math.round((totalDone / totalTasks) * 100) : 0;

  let weekTasks = 0, weekDone = 0;
  days.forEach((d, di) => d.tasks.forEach((_, ti) => { weekTasks++; if (checks[`w${w.n}-${di}-${ti}`]) weekDone++; }));

  const e = evals[`w${w.n}`] || {};
  const result = evaluate(w, e.hours != null ? e : null);

  const toggle = (di, ti) => setChecks((c) => ({ ...c, [`w${w.n}-${di}-${ti}`]: !c[`w${w.n}-${di}-${ti}`] }));
  const setEval = (field, val) => setEvals((ev) => ({ ...ev, [`w${w.n}`]: { ...(ev[`w${w.n}`] || {}), [field]: val } }));

  const reset = async () => {
    if (!confirm("Clear all task checks, evaluations and progress? This cannot be undone.")) return;
    setChecks({}); setEvals({}); setWeek(1);
    try { await window.storage.delete(STORAGE_KEY); } catch (_) {}
  };

  if (!loaded) return <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center font-mono text-sm">Loading your plan...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-2xl mx-auto px-4 py-5">
        <div className="mb-5">
          <div className="flex items-baseline justify-between">
            <h1 className="text-lg font-semibold tracking-tight">Switch Plan <span className="text-slate-500 font-normal">/ 26-week loop</span></h1>
            <span className="font-mono text-cyan-400 text-sm">{pct}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full bg-slate-800 rounded-full overflow-hidden"><div className="h-full bg-cyan-400 transition-all duration-500" style={{ width: `${pct}%` }} /></div>
          <p className="mt-1.5 font-mono text-[11px] text-slate-500">{totalDone}/{totalTasks} tasks done - target 65 LPA+ - Bengaluru</p>
        </div>

        <div className="flex items-center justify-between gap-2 mb-4">
          <button onClick={() => setWeek((x) => Math.max(1, x - 1))} disabled={week === 1} className="p-2 rounded-lg bg-slate-900 border border-slate-800 disabled:opacity-30 active:scale-95 transition"><ChevronLeft size={18} /></button>
          <select value={week} onChange={(ev) => setWeek(Number(ev.target.value))} className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm font-mono text-center appearance-none">
            {WEEKS.map((ww) => <option key={ww.n} value={ww.n}>Week {ww.n} - P{ww.p}</option>)}
          </select>
          <button onClick={() => setWeek((x) => Math.min(26, x + 1))} disabled={week === 26} className="p-2 rounded-lg bg-slate-900 border border-slate-800 disabled:opacity-30 active:scale-95 transition"><ChevronRight size={18} /></button>
        </div>

        <div className={`rounded-xl border border-slate-800 bg-slate-900/60 p-4 mb-4 ring-1 ${ph.ring}`}>
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border ${ph.chip}`}>Phase {w.p}</span>
            <span className="text-[11px] text-slate-400 font-mono">{ph.name}</span>
          </div>
          <h2 className="text-base font-semibold leading-snug">{w.theme}</h2>
          <div className="mt-2 grid grid-cols-1 gap-1 text-[12px] text-slate-300">
            <p><span className="text-slate-500 font-mono">DSA:</span> {w.dsa}</p>
            {w.py ? <p><span className="text-slate-500 font-mono">Python:</span> {w.pyLabel}</p> : (w.ml ? <p><span className="text-slate-500 font-mono">ML/AI:</span> {w.ml}</p> : null)}
          </div>
          {w.milestone && <div className="mt-2.5 flex items-center gap-1.5 text-cyan-300 text-[12px] font-medium"><Flag size={13} /> Milestone: {w.milestone}</div>}
          {w.apps && <div className="mt-2 flex items-start gap-1.5 text-amber-300 text-[12px]"><Target size={13} className="mt-0.5 shrink-0" /> <span>{w.apps}</span></div>}
          <div className="mt-3 h-1 w-full bg-slate-800 rounded-full overflow-hidden"><div className={`h-full ${ph.bar} transition-all`} style={{ width: `${weekTasks ? (weekDone / weekTasks) * 100 : 0}%` }} /></div>
          <p className="mt-1 font-mono text-[10px] text-slate-500">{weekDone}/{weekTasks} tasks this week</p>
        </div>

        <div className="space-y-2.5 mb-5">
          {days.map((d, di) => {
            const weekend = di >= 5;
            return (
              <div key={di} className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-800/70">
                  <span className={`text-sm font-semibold ${weekend ? "text-cyan-300" : ""}`}>{DAYS[di]}</span>
                  <span className="font-mono text-[11px] text-slate-500">{d.hrs}</span>
                </div>
                <div className="divide-y divide-slate-800/50">
                  {d.tasks.map((t, ti) => {
                    const done = checks[`w${w.n}-${di}-${ti}`];
                    return (
                      <div key={ti} className="px-3.5 py-2.5">
                        <button onClick={() => toggle(di, ti)} className="w-full flex items-start gap-2.5 text-left active:opacity-70 transition">
                          {done ? <CheckCircle2 size={17} className="text-cyan-400 mt-0.5 shrink-0" /> : <Circle size={17} className="text-slate-600 mt-0.5 shrink-0" />}
                          <span className={`text-[13px] leading-snug ${done ? "line-through text-slate-500" : "text-slate-200"}`}>{t.text}</span>
                        </button>
                        {t.res && t.res.length > 0 && (
                          <div className="mt-1.5 ml-[27px] flex flex-wrap gap-x-2.5 gap-y-1">
                            {t.res.map((r, ri) => (<a key={ri} href={r.u} target="_blank" rel="noreferrer" className="text-[10px] text-cyan-400/70 hover:text-cyan-300 underline underline-offset-2">{r.l}</a>))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-700 bg-slate-900 p-4 mb-4">
          <div className="flex items-center gap-2 mb-3"><Activity size={16} className="text-cyan-400" /><h3 className="text-sm font-semibold">Weekly check: Evaluate -&gt; Correct</h3></div>
          <div className="grid grid-cols-2 gap-3 mb-3">
            <Field label="Hours logged" hint="of 20"><input type="number" inputMode="numeric" value={e.hours ?? ""} onChange={(ev) => setEval("hours", ev.target.value === "" ? null : Number(ev.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm font-mono" placeholder="0" /></Field>
            <Field label="Problems solved" hint={`target ${WEEKLY_TARGET[w.p]}`}><input type="number" inputMode="numeric" value={e.problems ?? ""} onChange={(ev) => setEval("problems", ev.target.value === "" ? null : Number(ev.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm font-mono" placeholder="0" /></Field>
            <Field label="Mediums under time" hint="%"><input type="number" inputMode="numeric" value={e.mediums ?? ""} onChange={(ev) => setEval("mediums", ev.target.value === "" ? null : Number(ev.target.value))} className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-sm font-mono" placeholder="0" /></Field>
            <Field label="Confidence" hint="1-5">
              <div className="flex gap-1">{[1, 2, 3, 4, 5].map((c) => (<button key={c} onClick={() => setEval("confidence", c)} className={`flex-1 py-1.5 rounded-lg text-xs font-mono border transition ${e.confidence === c ? "bg-cyan-400 text-slate-950 border-cyan-400 font-bold" : "bg-slate-950 border-slate-700 text-slate-400"}`}>{c}</button>))}</div>
            </Field>
          </div>
          {w.gate && <div className="mb-3 rounded-lg border border-amber-400/30 bg-amber-400/10 p-2.5 flex items-start gap-2"><AlertTriangle size={14} className="text-amber-300 mt-0.5 shrink-0" /><p className="text-[12px] text-amber-200 leading-snug">{w.gate}</p></div>}
          {result ? (
            <div className="space-y-2">
              <div className={`text-[11px] font-mono uppercase tracking-wider ${result.statusKind === "ok" ? "text-emerald-400" : result.statusKind === "info" ? "text-cyan-400" : "text-rose-400"}`}>&#9656; {result.status}</div>
              {result.corrections.map((c, i) => (<div key={i} className={`text-[12px] leading-snug rounded-lg px-3 py-2 border ${c.kind === "ok" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200" : c.kind === "info" ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-100" : "border-rose-500/30 bg-rose-500/10 text-rose-100"}`}>{c.t}</div>))}
            </div>
          ) : (<p className="text-[12px] text-slate-500 font-mono">Enter at least "Hours logged" to get this week's correction.</p>)}
          <textarea value={e.notes ?? ""} onChange={(ev) => setEval("notes", ev.target.value)} rows={2} placeholder="Notes: what felt hard, what to carry forward..." className="mt-3 w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-[12px] resize-none" />
          {week < 26 && <button onClick={() => setWeek(week + 1)} className="mt-3 w-full py-2 rounded-lg bg-cyan-400 text-slate-950 text-sm font-semibold active:scale-[0.99] transition">Apply &amp; go to Week {week + 1} -&gt;</button>}
        </div>

        <button onClick={reset} className="w-full flex items-center justify-center gap-1.5 py-2 text-[12px] text-slate-500 hover:text-rose-400 transition font-mono"><RotateCcw size={12} /> Reset all progress</button>
      </div>
    </div>
  );
}

function Field({ label, hint, children }) {
  return (<div><label className="block text-[11px] text-slate-400 mb-1">{label} <span className="text-slate-600 font-mono">{hint}</span></label>{children}</div>);
}
