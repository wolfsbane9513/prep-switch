# DSA Track — pattern order, problem pools, triggers

Base: NeetCode 150 (neetcode.io/practice) in roadmap order, W1–W14. Then company-tagged sets (LeetCode Premium) W15–W17, maintenance + mocks after.

## Trigger → technique table (internalize this)

| You see | Reach for |
|---|---|
| Sorted array / "find pair" | Two pointers |
| Substring / subarray "longest/shortest with condition" | Sliding window |
| Top-k / k-th largest / "stream" | Heap |
| Count / dedupe / O(1) lookup | Hash map / set |
| Parentheses / nearest-greater / undo | Stack (often monotonic) |
| Sorted + O(log n) hint / "minimum X such that" | Binary search (often on the answer) |
| Tree anything | DFS recursion first; BFS if "level" |
| Grid / connected / shortest unweighted path | BFS/DFS flood fill |
| Prerequisites / ordering | Topological sort |
| Weighted shortest path | Dijkstra |
| Connectivity / merging groups | Union-Find |
| "All combinations/permutations/ways to build" | Backtracking |
| Optimal value with overlapping subproblems / "number of ways" | DP (1-D then 2-D) |
| Intervals | Sort by start, then sweep |

## Weekly pools (W1–W14) — as wired into the tracker

- **W1 Arrays & Hashing:** Contains Duplicate, Valid Anagram, Two Sum, Group Anagrams, Top K Frequent, Product Except Self, Valid Sudoku, Encode/Decode Strings, Longest Consecutive Sequence
- **W2 Two Pointers:** Valid Palindrome, Two Sum II, 3Sum, Container With Most Water, Trapping Rain Water
- **W3 Sliding Window:** Buy/Sell Stock, Longest Substring w/o Repeating, Longest Repeating Char Replacement, Permutation in String, Min Window Substring, Sliding Window Maximum
- **W4 Stack:** Valid Parentheses, Min Stack, Eval RPN, Generate Parentheses, Daily Temperatures, Car Fleet, Largest Rectangle
- **W5 Binary Search + LL:** Binary Search, Search 2D Matrix, Koko, Min in Rotated, Search in Rotated, Time-Based KV Store, Reverse LL, Merge Two Lists
- **W6 LL + Trees intro:** Reorder List, Remove Nth, Copy Random Pointer, Add Two Numbers, LL Cycle, LRU Cache, Invert Tree, Max Depth, Diameter
- **W7 Trees:** Balanced, Same Tree, Subtree, LCA of BST, Level Order, Right Side View, Good Nodes, Validate BST, Kth Smallest, Build from Pre+In
- **W8 Tries + Heap:** Implement Trie, Add & Search Words, Word Search II, Kth Largest in Stream, Last Stone Weight, K Closest, Kth Largest, Task Scheduler, Design Twitter, Find Median from Stream
- **W9 Backtracking:** Subsets, Combination Sum, Permutations, Subsets II, Comb Sum II, Word Search, Palindrome Partitioning, Letter Combinations, N-Queens
- **W10 Graphs:** Number of Islands, Clone Graph, Max Area Island, Pacific Atlantic, Surrounded Regions, Rotting Oranges, Course Schedule I/II, Connected Components, Graph Valid Tree
- **W11 Adv Graphs:** Redundant Connection, Word Ladder, Network Delay, Reconstruct Itinerary, Min Cost Connect Points, Swim in Rising Water, Alien Dictionary, Cheapest Flights K Stops
- **W12 1-D DP:** Climbing Stairs, Min Cost Stairs, House Robber I/II, Longest Palindromic Substring, Palindromic Substrings, Decode Ways, Coin Change, Max Product Subarray, Word Break, LIS, Partition Equal Subset
- **W13 2-D DP:** Unique Paths, LCS, Buy/Sell w Cooldown, Coin Change II, Target Sum, Interleaving String, Longest Increasing Path, Distinct Subsequences, Edit Distance, Burst Balloons, Regex Matching
- **W14 Greedy + Intervals:** Max Subarray, Jump Game I/II, Gas Station, Hand of Straights, Merge Triplets, Partition Labels, Valid Paren String, Insert/Merge/Non-overlapping Intervals, Meeting Rooms I/II, Min Interval to Include Query

## Volume + honesty rules

- New problems Mon/Tue/Thu (3 each in P1/P2), Sat timed block incl. 1 hard, Wed/Fri + Sun review.
- A problem is DONE only after two cold solves, spaced (2d, then 7d).
- Miss-log every look-up: one sentence naming the missing insight.
- Gate metric that matters: % of mediums solved under 30 min. Log it honestly.
