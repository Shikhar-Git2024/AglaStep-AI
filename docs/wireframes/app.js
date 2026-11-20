/**
 * AglaStep AI — Interactive Wireframe Prototype Engine
 * Bright Palette: Warm Ivory, Deep Navy, Teal, Coral, Gold, Pale Mint
 * Single Standard Public Header, Student-Focused Landing Page,
 * 6-Stage Student Onboarding with 3 Verification States (Pending, Verified, Unsuccessful),
 * 4-Pillar Dashboard, and Independent Smart Revision Hub (SCR-S01)
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. COMPANY BENCHMARK PROFILES & REVISION TOPICS ENGINE
  // =========================================================================
  const companyProfiles = {
    'Amazon': {
      targetRole: 'Software Development Engineer I (SDE-1)',
      baseReadiness: 68,
      atsScore: 78,
      prepTimeline: '60 Days',
      benchmarkDesc: 'High-bar screening emphasizing Trees/Graphs, Dynamic Programming, DBMS B-Trees/Concurrency, and Amazon Leadership Principles.',
      hiringPattern: [
        { round: 'Round 1: Online Assessment (OA)', desc: '2 Algorithmic Coding Problems (Trees, HashMaps) + Amazon Work Style Simulation' },
        { round: 'Round 2: Technical DSA & Core CS', desc: 'Live DSA coding with heavy focus on edge cases, graph traversal, and O(log N) optimal space/time bounds' },
        { round: 'Round 3: Core CS & Behavioral (LP)', desc: 'DBMS indexing, OS concurrency/locks, and Amazon Leadership Principles STAR matrix' }
      ],
      skillGaps: [
        { id: 'gap-amz-1', name: 'B-Tree & Database Indexing', domain: 'Core CS', userProf: 45, reqProf: 85, priority: 'High', actionTopic: 'Database Indexing', question: 'Which index structure maintains sorted data on disk with minimum tree height and O(log N) search?', options: ['Binary Search Tree', 'B+ Tree with linked leaf nodes', 'Hash Index', 'Skip List'], correct: 1, explanation: 'B+ Trees have high fan-out and keep leaf nodes doubly linked, minimizing disk I/O and enabling fast range queries.' },
        { id: 'gap-amz-2', name: 'OS Concurrency & Mutexes', domain: 'Core CS', userProf: 40, reqProf: 80, priority: 'High', actionTopic: 'OS Concurrency', question: 'Which mechanism prevents priority inversion in real-time preemptive thread scheduling?', options: ['Busy waiting spinlock', 'Priority inheritance protocol', 'Round-robin time slicing', 'Disabling interrupts permanently'], correct: 1, explanation: 'Priority inheritance temporarily elevates the priority of a low-priority thread holding a lock needed by a high-priority thread.' },
        { id: 'gap-amz-3', name: 'Graph Traversal (Tarjan & Dijkstra)', domain: 'DSA & Algorithms', userProf: 55, reqProf: 85, priority: 'Medium', actionTopic: 'Graph Algorithms', question: 'What is the time complexity of Dijkstra using an adjacency list and binary Min-Heap?', options: ['O(V^2)', 'O((V + E) log V)', 'O(V * E)', 'O(E log E)'], correct: 1, explanation: 'Each vertex is extracted once (V log V) and each edge is relaxed at most once (E log V), yielding O((V + E) log V).' },
        { id: 'gap-amz-4', name: 'High-Level Rate Limiter Architecture', domain: 'System Design', userProf: 35, reqProf: 75, priority: 'High', actionTopic: 'OOP & System Basics', question: 'Which rate-limiting algorithm handles sudden bursts of requests smoothly while maintaining average throughput?', options: ['Fixed Window Counter', 'Token Bucket algorithm', 'Sliding Window Log', 'Round Robin'], correct: 1, explanation: 'Token Bucket allows accumulated tokens to be consumed in bursts up to bucket capacity while refilling at a steady rate.' },
        { id: 'gap-amz-5', name: 'Dynamic Programming (Grid Memo)', domain: 'DSA & Algorithms', userProf: 60, reqProf: 80, priority: 'Medium', actionTopic: 'Dynamic Programming', question: 'In Unique Paths on an M x N grid with obstacles, what is the optimal space complexity using row compression?', options: ['O(M * N)', 'O(min(M, N))', 'O(1)', 'O(M + N)'], correct: 1, explanation: 'Since current row transitions only depend on the current and previous row values, space can be compressed to O(min(M, N)).' }
      ],
      sprints: [
        { id: 1, title: 'Sprint 1: Core DSA Foundations & Arrays', status: 'Completed', progress: 100, expanded: false, tasks: [{ id: 't1-1', name: 'Arrays & Two-Pointers (5/5)', done: true }, { id: 't1-2', name: 'Sliding Window & HashMaps (4/4)', done: true }] },
        { id: 2, title: 'Sprint 2: Trees, Graphs & Core CS (Current)', status: 'In Progress', progress: 50, expanded: true, tasks: [
          { id: 't2-1', name: 'Binary Tree BFS/DFS Traversal', done: true, topic: 'Graph Algorithms' },
          { id: 't2-2', name: 'DBMS Indexing & B-Trees', done: true, topic: 'Database Indexing' },
          { id: 't2-3', name: 'OS Concurrency & Thread Synchronization', done: false, topic: 'OS Concurrency' },
          { id: 't2-4', name: 'Graph Traversal (Dijkstra/Tarjan)', done: false, topic: 'Graph Algorithms' }
        ]},
        { id: 3, title: 'Sprint 3: Mock Simulations & Amazon STAR Format', status: 'Upcoming', progress: 0, expanded: false, tasks: [{ id: 't3-1', name: 'Behavioral Leadership Principles STAR matrix', done: false }, { id: 't3-2', name: 'Timed 45-Min DSA Simulation', done: false }] },
        { id: 4, title: 'Sprint 4: Final High-Pressure Rehearsal', status: 'Upcoming', progress: 0, expanded: false, tasks: [{ id: 't4-1', name: 'System Architecture & Microservices discussion', done: false }, { id: 't4-2', name: 'Full Mock Interview with AI Panel', done: false }] }
      ],
      nextBestStep: { title: 'OS Concurrency & Thread Synchronization Drill', topic: 'OS Concurrency', tag: 'High-Priority Amazon Requirement', estTime: '7 minutes' }
    },
    'Microsoft': {
      targetRole: 'Software Engineer (L59/L60)',
      baseReadiness: 72,
      atsScore: 82,
      prepTimeline: '60 Days',
      benchmarkDesc: 'Emphasis on Clean Object-Oriented Architecture, System Scalability, Dynamic Programming, and Windows/Linux OS memory internals.',
      hiringPattern: [
        { round: 'Round 1: Codility Online Assessment', desc: '3 algorithmic problems testing array manipulation, tree structures, and dynamic programming' },
        { round: 'Round 2: Data Structures & OOP Design', desc: 'Focus on SOLID principles, modular classes, and efficient memory management' },
        { round: 'Round 3: System Scalability & Asynchronous I/O', desc: 'Thread pooling, distributed storage, and cross-functional collaboration scenarios' }
      ],
      skillGaps: [
        { id: 'gap-ms-1', name: 'OOP Principles & Clean Design Patterns', domain: 'Core CS', userProf: 50, reqProf: 85, priority: 'High', actionTopic: 'OOP & System Basics', question: 'Which SOLID principle is violated if a derived class cannot substitute its base class without breaking code?', options: ['Single Responsibility', 'Liskov Substitution Principle', 'Interface Segregation', 'Dependency Inversion'], correct: 1, explanation: 'Liskov Substitution Principle states objects of a superclass should be replaceable with objects of a subclass without affecting correctness.' },
        { id: 'gap-ms-2', name: 'Dynamic Programming (Knapsack & Subsequences)', domain: 'DSA & Algorithms', userProf: 55, reqProf: 85, priority: 'High', actionTopic: 'Dynamic Programming', question: 'In 0/1 Knapsack problem with weights W and values V, what is the time complexity?', options: ['O(2^N)', 'O(N * W)', 'O(N log W)', 'O(W^2)'], correct: 1, explanation: '0/1 Knapsack is solved in pseudo-polynomial time O(N * W) where N is number of items and W is capacity.' },
        { id: 'gap-ms-3', name: 'OS Virtual Memory & Paging', domain: 'Core CS', userProf: 60, reqProf: 80, priority: 'Medium', actionTopic: 'OS Concurrency', question: 'What causes thrashing in an operating system virtual memory subsystem?', options: ['Too many CPU cores active', 'High rate of page faults where processes spend more time paging than executing', 'Network socket buffer overflow', 'Deadlock in spinlock mutexes'], correct: 1, explanation: 'Thrashing occurs when the system spends more time swapping pages into and out of memory than executing actual program instructions.' },
        { id: 'gap-ms-4', name: 'Distributed Cache Invalidation', domain: 'System Design', userProf: 45, reqProf: 80, priority: 'High', actionTopic: 'Database Indexing', question: 'Which caching strategy writes data simultaneously to both the cache and underlying datastore?', options: ['Write-Behind (Write-Back)', 'Write-Through', 'Cache-Aside (Lazy Loading)', 'Refresh-Ahead'], correct: 1, explanation: 'Write-Through guarantees data consistency by writing synchronously to cache and storage before confirming success.' }
      ],
      sprints: [
        { id: 1, title: 'Sprint 1: Strings & Dynamic Structures', status: 'Completed', progress: 100, expanded: false, tasks: [{ id: 'tms-1', name: 'String algorithms & sliding window', done: true }, { id: 'tms-2', name: 'Linked lists & recursion', done: true }] },
        { id: 2, title: 'Sprint 2: OOP & Memory Optimization (Current)', status: 'In Progress', progress: 50, expanded: true, tasks: [
          { id: 'tms-3', name: 'SOLID principles and design pattern drills', done: true, topic: 'OOP & System Basics' },
          { id: 'tms-4', name: 'OS Virtual Memory & Paging', done: true, topic: 'OS Concurrency' },
          { id: 'tms-5', name: '0/1 Knapsack & DP memoization', done: false, topic: 'Dynamic Programming' },
          { id: 'tms-6', name: 'Distributed Cache Invalidation and Write-Through caching', done: false, topic: 'Database Indexing' }
        ]},
        { id: 3, title: 'Sprint 3: System Scalability & Microservices', status: 'Upcoming', progress: 0, expanded: false, tasks: [{ id: 'tms-7', name: 'System design interview drills', done: false }, { id: 'tms-8', name: 'Mock technical round', done: false }] }
      ],
      nextBestStep: { title: '0/1 Knapsack & Dynamic Programming Drill', topic: 'Dynamic Programming', tag: 'High-Yield for Microsoft', estTime: '8 minutes' }
    },
    'Google': {
      targetRole: 'Software Engineer (L3)',
      baseReadiness: 62,
      atsScore: 74,
      prepTimeline: '90 Days',
      benchmarkDesc: 'High bar in deep Algorithmic Problem Solving, Graph Theory, Complex Dynamic Programming, and clean Googleyness cultural values.',
      hiringPattern: [
        { round: 'Round 1: Screening Technical Interview', desc: '45-minute live Google Meet coding session emphasizing time/space bounds and edge-case testing' },
        { round: 'Round 2: Advanced Graph & Tree Algorithms', desc: 'Shortest paths, minimum spanning trees, Tarjan strongly connected components, or topological sort' },
        { round: 'Round 3: Complex DP & System Fundamentals', desc: 'State compression DP, concurrency primitives, and algorithmic scalability' }
      ],
      skillGaps: [
        { id: 'gap-g-1', name: 'Graph Traversal & Topological Ordering', domain: 'DSA & Algorithms', userProf: 50, reqProf: 90, priority: 'High', actionTopic: 'Graph Algorithms', question: 'Which algorithm finds all strongly connected components in a directed graph in single DFS pass O(V+E)?', options: ['Kruskal Algorithm', 'Tarjan Algorithm', 'Floyd-Warshall', 'Bellman-Ford'], correct: 1, explanation: 'Tarjan algorithm uses DFS with discovery time and low-link values to partition a directed graph into SCCs in O(V + E).' },
        { id: 'gap-g-2', name: 'State Compression Dynamic Programming', domain: 'DSA & Algorithms', userProf: 40, reqProf: 85, priority: 'High', actionTopic: 'Dynamic Programming', question: 'What bitwise operation checks whether the k-th bit in an integer mask is set?', options: ['mask | (1 << k)', '(mask >> k) & 1', 'mask ^ (1 << k)', '~mask & k'], correct: 1, explanation: 'Right-shifting mask by k bits and masking with 1 returns 1 if the bit was set and 0 otherwise.' },
        { id: 'gap-g-3', name: 'Concurrency: Read-Write Locks vs Mutexes', domain: 'Core CS', userProf: 55, reqProf: 85, priority: 'High', actionTopic: 'OS Concurrency', question: 'Under what workload pattern does a Reader-Writer lock significantly outperform a standard mutual exclusion lock?', options: ['Write-heavy workloads', 'Read-heavy workloads with infrequent writes', 'Single-threaded compute loops', 'Equal distribution of reads and writes'], correct: 1, explanation: 'Reader-Writer locks allow multiple concurrent readers, providing high concurrency when read operations heavily dominate.' },
        { id: 'gap-g-4', name: 'Distributed Hash Rings & Consistent Hashing', domain: 'System Design', userProf: 40, reqProf: 80, priority: 'High', actionTopic: 'Database Indexing', question: 'What is the primary benefit of consistent hashing over hash(key) % N in a distributed cluster?', options: ['Zero memory required', 'Only K/N keys need remapping when a node is added or removed', 'Guarantees O(1) disk lookups', 'Eliminates hash collisions entirely'], correct: 1, explanation: 'Consistent hashing ensures that adding or removing a node only redistributes approximately K/N keys, preventing massive cluster-wide cache invalidation.' }
      ],
      sprints: [
        { id: 1, title: 'Sprint 1: Advanced Data Structures & Heaps', status: 'Completed', progress: 100, expanded: false, tasks: [{ id: 'tg-1', name: 'Min-Heap and Segment Tree drills', done: true }, { id: 'tg-2', name: 'Trie operations', done: true }] },
        { id: 2, title: 'Sprint 2: Graph Theory & Advanced DP (Current)', status: 'In Progress', progress: 50, expanded: true, tasks: [
          { id: 'tg-3', name: 'Tarjan Strongly Connected Components', done: true, topic: 'Graph Algorithms' },
          { id: 'tg-4', name: 'Reader-Writer locks and concurrency', done: true, topic: 'OS Concurrency' },
          { id: 'tg-5', name: 'State compression dynamic programming', done: false, topic: 'Dynamic Programming' },
          { id: 'tg-6', name: 'Consistent hashing simulation', done: false, topic: 'Database Indexing' }
        ]},
        { id: 3, title: 'Sprint 3: High-Pressure Mock Rehearsals', status: 'Upcoming', progress: 0, expanded: false, tasks: [{ id: 'tg-7', name: '45-Min Google coding mock', done: false }] }
      ],
      nextBestStep: { title: 'State Compression Dynamic Programming Drill', topic: 'Dynamic Programming', tag: 'Google Algorithmic Benchmark', estTime: '10 minutes' }
    },
    'TCS Digital': {
      targetRole: 'Digital Cadre Systems Engineer',
      baseReadiness: 84,
      atsScore: 88,
      prepTimeline: '30 Days',
      benchmarkDesc: 'Rigorous national qualifier testing Advanced Quantitative Reasoning, Core CS (DBMS/OS/Networks), and 2 Medium-level DSA coding problems.',
      hiringPattern: [
        { round: 'Round 1: National Qualifier Test (NQT)', desc: 'Advanced Quantitative Aptitude + Verbal Reasoning + Advanced Coding in Java/Python/C++' },
        { round: 'Round 2: Technical Interview', desc: 'DBMS SQL Queries, OOP Inheritance & Polymorphism, and Core CS Fundamentals' },
        { round: 'Round 3: HR & Management Interview', desc: 'Willingness to learn, agility in project assignments, and campus record review' }
      ],
      skillGaps: [
        { id: 'gap-tcs-1', name: 'SQL Joins, Aggregation & Indexing', domain: 'Core CS', userProf: 65, reqProf: 85, priority: 'High', actionTopic: 'Database Indexing', question: 'Which SQL clause is used to filter records resulting from an aggregate function like SUM or COUNT?', options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'], correct: 1, explanation: 'The HAVING clause filters aggregated results, whereas WHERE filters individual rows prior to aggregation.' },
        { id: 'gap-tcs-2', name: 'OOP Class Design & Method Overriding', domain: 'Core CS', userProf: 70, reqProf: 90, priority: 'High', actionTopic: 'OOP & System Basics', question: 'In Java/C++, runtime polymorphism is achieved through which programming mechanism?', options: ['Method Overloading', 'Method Overriding with Virtual Methods', 'Static Method Binding', 'Private Constructor'], correct: 1, explanation: 'Runtime polymorphism (dynamic method dispatch) allows a call to an overridden method to be resolved dynamically at runtime.' },
        { id: 'gap-tcs-3', name: 'Sorting & Binary Search Speed Drills', domain: 'DSA & Algorithms', userProf: 75, reqProf: 90, priority: 'Medium', actionTopic: 'Graph Algorithms', question: 'What is the worst-case number of comparisons for Binary Search in a sorted array of 1024 elements?', options: ['10', '11', '1024', '512'], correct: 1, explanation: 'ceil(log2(1024)) = 10, meaning at most 10-11 comparisons are required in the worst case.' }
      ],
      sprints: [
        { id: 1, title: 'Sprint 1: Aptitude & Logical Foundation', status: 'Completed', progress: 100, expanded: false, tasks: [{ id: 'ttcs-1', name: 'Percentages, P&L, Work & Time', done: true }, { id: 'ttcs-2', name: 'Syllogisms and series completion', done: true }] },
        { id: 2, title: 'Sprint 2: Core CS & Speed Drills (Current)', status: 'In Progress', progress: 66, expanded: true, tasks: [
          { id: 'ttcs-3', name: 'SQL Joins & Grouping queries', done: true, topic: 'Database Indexing' },
          { id: 'ttcs-4', name: 'OOP Polymorphism and Abstract Classes', done: true, topic: 'OOP & System Basics' },
          { id: 'ttcs-5', name: 'Binary Search & Two-Pointers speed drill', done: false, topic: 'Graph Algorithms' }
        ]},
        { id: 3, title: 'Sprint 3: Full TCS NQT Mock Test', status: 'Upcoming', progress: 0, expanded: false, tasks: [{ id: 'ttcs-6', name: 'Timed 90-min NQT Simulation', done: false }] }
      ],
      nextBestStep: { title: 'SQL Joins & Indexing Fundamentals Drill', topic: 'Database Indexing', tag: 'High-Yield for TCS Digital', estTime: '6 minutes' }
    },
    'Infosys / Cognizant': {
      targetRole: 'Specialist Programmer (Power Programmer)',
      baseReadiness: 80,
      atsScore: 86,
      prepTimeline: '30 Days',
      benchmarkDesc: 'HackWithInfy and Specialist Programmer evaluation focusing on intermediate DSA, recursion, Core CS fundamentals, and problem solving.',
      hiringPattern: [
        { round: 'Round 1: Online Coding Contest', desc: '3 algorithmic problems of increasing difficulty (Arrays, Greedy, Dynamic Programming)' },
        { round: 'Round 2: Technical Deep Dive', desc: 'Pseudocode dry runs, database normalization, and OOP design patterns' },
        { round: 'Round 3: Behavioral & Project Defense', desc: 'Detailed walkthrough of academic projects and technical coursework' }
      ],
      skillGaps: [
        { id: 'gap-inf-1', name: 'OOP Inheritance & Encapsulation', domain: 'Core CS', userProf: 65, reqProf: 85, priority: 'High', actionTopic: 'OOP & System Basics', question: 'Which principle emphasizes hiding internal object details and exposing only necessary operations?', options: ['Encapsulation', 'Polymorphism', 'Inheritance', 'Coupling'], correct: 0, explanation: 'Encapsulation binds data and code into a single unit and protects internal states from outside interference.' },
        { id: 'gap-inf-2', name: 'Database Normalization (1NF to 3NF/BCNF)', domain: 'Core CS', userProf: 60, reqProf: 85, priority: 'High', actionTopic: 'Database Indexing', question: 'A relational table is in 3NF if it is in 2NF and has no:', options: ['Composite primary key', 'Transitive functional dependency', 'Foreign keys', 'Duplicate records'], correct: 1, explanation: 'Third Normal Form (3NF) requires removing transitive dependencies, ensuring non-key attributes depend only on the primary key.' },
        { id: 'gap-inf-3', name: 'Recursion & Backtracking (Subsets/Permutations)', domain: 'DSA & Algorithms', userProf: 65, reqProf: 85, priority: 'Medium', actionTopic: 'Dynamic Programming', question: 'What is the number of distinct subsets (power set) of a set containing N distinct elements?', options: ['N!', '2^N', 'N^2', '2 * N'], correct: 1, explanation: 'Each element can either be included or excluded from a subset, yielding 2 * 2 * ... = 2^N total subsets.' }
      ],
      sprints: [
        { id: 1, title: 'Sprint 1: Array Manipulation & String Basics', status: 'Completed', progress: 100, expanded: false, tasks: [{ id: 'tinf-1', name: 'Two pointers and frequency maps', done: true }] },
        { id: 2, title: 'Sprint 2: Algorithms & Core CS Drills (Current)', status: 'In Progress', progress: 66, expanded: true, tasks: [
          { id: 'tinf-2', name: 'OOP Class Design & Encapsulation', done: true, topic: 'OOP & System Basics' },
          { id: 'tinf-3', name: 'Database Normalization 1NF to BCNF', done: true, topic: 'Database Indexing' },
          { id: 'tinf-4', name: 'Recursion & Subsets drill', done: false, topic: 'Dynamic Programming' }
        ]},
        { id: 3, title: 'Sprint 3: Specialist Programmer Mock Coding', status: 'Upcoming', progress: 0, expanded: false, tasks: [{ id: 'tinf-5', name: '3-Problem HackWithInfy Simulation', done: false }] }
      ],
      nextBestStep: { title: 'Database Normalization & B+ Tree Drill', topic: 'Database Indexing', tag: 'Core for Specialist Programmer', estTime: '7 minutes' }
    }
  };

  const revisionTopicsData = {
    'Database Indexing': {
      name: 'Database Indexing',
      label: 'Database Indexing (B+ Trees)',
      domain: 'Core CS',
      badge: 'Core CS High Yield',
      cheatsheet: {
        formulas: [
          { name: 'B+ Tree Lookup & Insert', val: 'O(log_B N) disk block I/O reads' },
          { name: 'Range Scan (BETWEEN / >=)', val: 'O(log_B N + K/B) via linked leaf pages' },
          { name: 'Block Fanout Formula', val: 'Fanout = Floor(Block Size / (Key + Pointer))' }
        ],
        asciiDiagram: `        [ Root Node: Key 50 ]
              /        \\
    [ Internal 20 ]   [ Internal 80 ]
       /      \\          /       \\
  [Leaf 10]->[Leaf 30]->[Leaf 60]->[Leaf 90]
  (Doubly-linked leaves enable fast range scans without traversing parent nodes)`,
        keyNotes: [
          { title: 'Clustered vs Non-Clustered', desc: 'A table can only have 1 clustered index because rows are physically sorted on disk by that key. Secondary indexes hold row pointers (or clustered keys) pointing to table heap data.' },
          { title: 'Composite Index Column Ordering', desc: 'Leftmost prefix rule applies. An index on (status, created_at) can serve queries on status or (status, created_at), but NOT created_at alone.' },
          { title: 'Examiner Pitfall: Index Selectivity', desc: 'Indexing low-cardinality columns (e.g. is_active boolean) is an anti-pattern. Query planners skip the index and choose a sequential scan to avoid random pointer dereferences.' }
        ],
        interviewTip: 'Always explain how leaf-node linking eliminates disk arm re-seeks during range scans in relational databases like PostgreSQL and MySQL InnoDB.'
      },
      drills: [
        {
          id: 'd-db-1',
          question: "Given a query `SELECT * FROM orders WHERE status = 'shipped' ORDER BY order_date DESC`, which composite index best eliminates the filesort operation?",
          options: [
            "INDEX(order_date, status)",
            "INDEX(status, order_date DESC) (Equality predicate first, followed by ordering column)",
            "Two separate single-column indexes on status and order_date",
            "INDEX(order_id, status)"
          ],
          correct: 1,
          explanation: "Equality predicates must precede ordering columns to satisfy both the lookup filter and ordering sort without an in-memory or disk filesort pass."
        },
        {
          id: 'd-db-2',
          question: "What happens during a B+ Tree node split when maximum capacity M is exceeded during an insertion?",
          options: [
            "Tree height increases by 1 at the leaf level immediately",
            "The median key is copied/promoted to the parent node and the node splits into two balanced halves",
            "All existing keys are rehashed using a quadratic probing function",
            "The overflow keys are moved to an unindexed overflow bucket"
          ],
          correct: 1,
          explanation: "In a B+ Tree, leaf node splits copy the median key to the parent, maintaining strict balance and logarithmic height bounds across all leaves."
        },
        {
          id: 'd-db-3',
          question: "Why are primary keys in InnoDB heavily recommended to be sequential auto-incrementing integers rather than random UUIDv4 strings?",
          options: [
            "UUID strings cannot be stored in MySQL relational columns",
            "Sequential integers append sequentially to rightmost leaf pages, avoiding costly random page splits and page fragmentation",
            "Auto-increment integers automatically compress table size by 90%",
            "InnoDB does not permit secondary indexes on string columns"
          ],
          correct: 1,
          explanation: "Random UUID insertions force random writes into arbitrary clustered index pages on disk, triggering frequent B-tree page splits and fragmented buffer pool caching."
        }
      ]
    },
    'OS Concurrency': {
      name: 'OS Concurrency',
      label: 'OS Concurrency & Mutexes',
      domain: 'Core CS',
      badge: 'Operating Systems',
      cheatsheet: {
        formulas: [
          { name: 'Coffman Deadlock Conditions', val: 'Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait' },
          { name: 'Context Switch Overhead', val: 'Cache line invalidation + TLB flushes + PCB save/restore' },
          { name: 'Amdahl’s Parallelism Law', val: 'Speedup = 1 / ((1 - P) + P / N)' }
        ],
        asciiDiagram: `  Thread A: Lock(M1) ──────────> Waiting for Lock(M2) [BLOCKED]
                                    ▲                   │
                                    │                   ▼
  Thread B: Waiting for Lock(M1) <──┴────────── Lock(M2) [DEADLOCK]
  (Circular Wait creates unrecoverable deadlock without lock-ordering protocol)`,
        keyNotes: [
          { title: 'Mutex vs Counting Semaphore', desc: 'A Mutex has strict ownership: only the thread that locked it can unlock it. A Semaphore is a signaling integer counter; any thread can signal/post (V) or wait (P).' },
          { title: 'Deadlock Prevention Strategies', desc: 'Enforce strict total ordering of resource acquisition to eliminate Circular Wait. Use timeout-based locking (pthread_mutex_trylock) to eliminate Hold & Wait.' },
          { title: 'Race Condition vs Deadlock', desc: 'A race condition occurs when outcome depends on arbitrary thread scheduling; deadlock occurs when threads are mutually blocked forever waiting on resources held by each other.' }
        ],
        interviewTip: 'Always mention how modern operating systems implement Priority Inheritance protocols to prevent low-priority threads from starving high-priority threads in real-time kernels.'
      },
      drills: [
        {
          id: 'd-os-1',
          question: "Under what specific condition does priority inversion occur in a multi-threaded preemptive operating system?",
          options: [
            "When two threads with equal priority request CPU quantum simultaneously",
            "When a low-priority thread holds a shared lock needed by a high-priority thread, and a medium-priority thread preempts the low-priority thread",
            "When a process exceeds its maximum heap allocation limit",
            "When all available semaphore permits are initialized to zero"
          ],
          correct: 1,
          explanation: "Medium-priority threads preempt the low-priority thread holding the lock, indirectly blocking the high-priority thread from making progress."
        },
        {
          id: 'd-os-2',
          question: "Which of the four Coffman conditions is broken when threads must acquire all required mutex locks simultaneously or release previously held locks?",
          options: [
            "Mutual Exclusion",
            "Hold and Wait",
            "No Preemption",
            "Circular Wait"
          ],
          correct: 1,
          explanation: "Requiring a thread to acquire all locks upfront or release acquired locks upon contention eliminates the Hold and Wait condition."
        },
        {
          id: 'd-os-3',
          question: "Why are atomic Compare-And-Swap (CAS) instructions preferred over heavy OS mutexes in high-throughput lock-free queues?",
          options: [
            "CAS operations disable hardware CPU interrupts permanently",
            "CAS executes directly in hardware registers without triggering expensive kernel context switches and thread sleep states",
            "CAS guarantees zero memory bus traffic across multi-core processors",
            "CAS eliminates cache lines completely"
          ],
          correct: 1,
          explanation: "CAS operates in user space as a single atomic CPU instruction, avoiding kernel transitions, scheduler context switches, and thread sleep descheduling."
        }
      ]
    },
    'Graph Algorithms': {
      name: 'Graph Algorithms',
      label: 'Graph Algorithms (BFS/DFS/Dijkstra)',
      domain: 'DSA & Algorithms',
      badge: 'Graph Theory',
      cheatsheet: {
        formulas: [
          { name: 'Dijkstra with Min-Heap', val: 'O((V + E) log V) time, O(V + E) space' },
          { name: 'Tarjan SCC Single-Pass', val: 'O(V + E) time using discovery/low-link values' },
          { name: 'Kahn Topological Sort', val: 'O(V + E) using in-degree queue on DAG' }
        ],
        asciiDiagram: `  [0] in-degree: 0 ───> [1] in-degree: 1 ───> [3] in-degree: 2
   │                                           ▲
   └──────────────────> [2] in-degree: 1 ──────┘
  (Kahn's algorithm pushes 0-indegree nodes to queue: [0] -> [1, 2] -> [3])`,
        keyNotes: [
          { title: 'BFS vs Dijkstra for Shortest Path', desc: 'BFS guarantees shortest path only in unweighted graphs (or equal edge weight graphs) in O(V + E). Dijkstra is required for non-negative weighted edges.' },
          { title: 'Negative Edge Weight Limitation', desc: 'Dijkstra fails on graphs with negative weights because once a vertex is marked visited, its distance is considered finalized. Use Bellman-Ford O(V * E) instead.' },
          { title: 'Cycle Detection in Directed Graphs', desc: 'Use 3-color DFS (White = Unvisited, Gray = In Current Call Stack, Black = Fully Explored). Encountering a Gray node indicates a back-edge and hence a cycle.' }
        ],
        interviewTip: 'In topological sorting interviews, always clarify whether the input graph is guaranteed to be a DAG; if not, check if the output array length equals V to detect cycles.'
      },
      drills: [
        {
          id: 'd-gr-1',
          question: "In Dijkstra's algorithm implemented with a binary Min-Heap priority queue, what happens when an edge relaxation yields a shorter distance to an already queued vertex?",
          options: [
            "The graph terminates immediately with an exception",
            "A new (distance, vertex) pair is inserted into the heap, and older redundant entries are skipped when popped",
            "The priority queue decreases key in strictly O(1) time without rehashing",
            "The edge is marked permanent and excluded from traversal"
          ],
          correct: 1,
          explanation: "In standard implementations, we push the updated pair and lazily ignore extracted pairs if dist > min_dist[u]."
        },
        {
          id: 'd-gr-2',
          question: "Which graph representation is optimal for sparse graphs where edge count E is significantly smaller than V^2?",
          options: [
            "Adjacency Matrix O(V^2 space)",
            "Adjacency List O(V + E space)",
            "Incidence Matrix O(V * E space)",
            "Dense 2D Distance Grid"
          ],
          correct: 1,
          explanation: "Adjacency lists store only existing edges, consuming O(V + E) memory and allowing neighbors to be enumerated in O(degree(v)) time."
        },
        {
          id: 'd-gr-3',
          question: "How does Tarjan's strongly connected components (SCC) algorithm identify the root of a strongly connected component?",
          options: [
            "When in-degree equals out-degree for vertex v",
            "When low_link[v] == discovery_time[v], vertex v is the root of the SCC on the stack",
            "When all adjacent vertices have discovery time zero",
            "When the stack becomes completely empty"
          ],
          correct: 1,
          explanation: "When low_link[v] == disc[v], no descendant can reach an ancestor higher than v, meaning all nodes above v on the stack form an SCC."
        }
      ]
    },
    'Dynamic Programming': {
      name: 'Dynamic Programming',
      label: 'Dynamic Programming (Memoization)',
      domain: 'DSA & Algorithms',
      badge: 'Algorithms High Yield',
      cheatsheet: {
        formulas: [
          { name: '0/1 Knapsack (N items, W cap)', val: 'Time: O(N * W), Space: O(W) (1D array reversed)' },
          { name: 'Longest Common Subsequence', val: 'dp[i][j] = (s1[i]==s2[j]) ? 1+dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])' },
          { name: 'Grid Unique Paths', val: 'dp[i][j] = dp[i-1][j] + dp[i][j-1]' }
        ],
        asciiDiagram: `  Item i=1, w=2, v=3:
  Capacity w:  0   1   2   3   4   5
  dp[prev]:   [0] [0] [0] [0] [0] [0]
  dp[curr]:   [0] [0] [3] [3] [3] [3]
  (Iterating capacity backwards from W to w[i] enables 1D in-place space optimization)`,
        keyNotes: [
          { title: 'Top-Down vs Bottom-Up', desc: 'Top-Down with Memoization computes only necessary subproblems on demand via recursion. Bottom-Up with Tabulation solves all subproblems in topological order without recursion call stack overhead.' },
          { title: '1D Rolling Array Space Optimization', desc: 'When dp[i] depends only on row dp[i-1], space can be reduced from O(N * W) to O(W) by iterating capacity backwards in 0/1 knapsack (or forwards in unbounded knapsack).' },
          { title: 'Identifying Overlapping Subproblems', desc: 'Look for recurrence relations where identical sub-arguments are recomputed exponentially in naive recursion (e.g. Fibonacci, Coin Change).' }
        ],
        interviewTip: 'Always state your base cases first before writing the recurrence relation: examiners score DP problems on clear state definitions and bounds.'
      },
      drills: [
        {
          id: 'd-dp-1',
          question: "Why must the inner capacity loop iterate in reverse order (from W down to weight[i]) when compressing 0/1 Knapsack space to a single 1D array?",
          options: [
            "To sort the output values descending",
            "To prevent using the current item multiple times in the same step",
            "To allow negative weights in the knapsack",
            "To avoid computing base cases at index 0"
          ],
          correct: 1,
          explanation: "Iterating backwards ensures dp[w - weight[i]] represents values from the previous item (i-1), enforcing the 0/1 (at most once) restriction."
        },
        {
          id: 'd-dp-2',
          question: "What is the time complexity of finding the Longest Common Subsequence of two strings of lengths M and N using memoization?",
          options: [
            "O(2^(M + N))",
            "O(M * N)",
            "O(M + N)",
            "O(M log N)"
          ],
          correct: 1,
          explanation: "There are M * N distinct states (i, j). Each state is computed once in O(1) transition time, yielding O(M * N) total operations."
        },
        {
          id: 'd-dp-3',
          question: "In the Coin Change Problem (minimum coins for amount A with infinite denominations), which DP variant is this?",
          options: [
            "0/1 Knapsack",
            "Unbounded Knapsack (forward capacity iteration allowed)",
            "Fractional Greedy Knapsack",
            "Divide and Conquer"
          ],
          correct: 1,
          explanation: "Since coins can be reused an unlimited number of times, it is an Unbounded Knapsack problem where inner loop iterates forward from coin to A."
        }
      ]
    },
    'OOP & System Basics': {
      name: 'OOP & System Basics',
      label: 'OOP & System Basics (SOLID)',
      domain: 'Core CS',
      badge: 'System Architecture',
      cheatsheet: {
        formulas: [
          { name: 'SOLID Principles', val: 'Single Resp, Open/Closed, Liskov Sub, Interface Seg, Dependency Inv' },
          { name: 'GoF Design Patterns', val: 'Creational (Factory, Singleton), Structural (Adapter, Decorator), Behavioral (Strategy, Observer)' },
          { name: 'CAP Theorem', val: 'Consistency, Availability, Partition Tolerance (Pick 2 in presence of network partitions)' }
        ],
        asciiDiagram: `  [High-Level Module] ───> [PaymentProcessor Interface] <─── [StripeService]
                                                           <─── [PayPalService]
  (Dependency Inversion: High-level and low-level modules depend on abstractions, not concretes)`,
        keyNotes: [
          { title: 'Liskov Substitution Principle (LSP)', desc: 'Subtypes must be substitutable for their base types without altering program correctness or violating class invariants (classic Square extends Rectangle violation).' },
          { title: 'Composition over Inheritance', desc: 'Inheritance exposes parent implementation details (white-box reuse) and creates rigid coupling. Composition achieves polymorphism via interfaces with flexible runtime substitution.' },
          { title: 'Singleton Pattern Thread-Safety', desc: 'In multi-threaded environments, use Double-Checked Locking with volatile keyword (or inner static holder class) to prevent concurrent instances.' }
        ],
        interviewTip: 'When designing scalable systems, always discuss trade-offs: explain why choosing eventual consistency (AP) might be preferred over strict consistency (CP) for social feeds and shopping carts.'
      },
      drills: [
        {
          id: 'd-oop-1',
          question: "Which design pattern is best suited when an object needs to notify a varying number of dependent objects whenever its state changes?",
          options: [
            "Singleton Pattern",
            "Observer Pattern",
            "Decorator Pattern",
            "Factory Method Pattern"
          ],
          correct: 1,
          explanation: "The Observer pattern defines a one-to-many subscription mechanism where subjects notify registered observers of state changes automatically."
        },
        {
          id: 'd-oop-2',
          question: "Which SOLID principle states that clients should not be forced to depend on methods they do not use?",
          options: [
            "Single Responsibility Principle",
            "Interface Segregation Principle",
            "Open-Closed Principle",
            "Liskov Substitution Principle"
          ],
          correct: 1,
          explanation: "Interface Segregation advises creating small, focused interfaces rather than one monolithic fat interface."
        },
        {
          id: 'd-oop-3',
          question: "What is the critical difference between a Shallow Copy and a Deep Copy of an object in Java, Python, or C++?",
          options: [
            "Shallow copy copies all nested objects recursively",
            "Shallow copy duplicates reference pointers to nested objects; deep copy creates brand-new recursive copies of all referenced memory objects",
            "Deep copy works only on primitive types",
            "Shallow copy converts objects to immutable strings"
          ],
          correct: 1,
          explanation: "Modifying nested mutable objects in a shallow copy will mutate the original object, whereas a deep copy is completely decoupled in independent memory."
        }
      ]
    }
  };

  // General 10-Minute Diagnostic Quiz Question Bank
  const diagnosticQuizBank = [
    {
      id: 'quiz-1',
      domain: 'DBMS',
      question: 'Which index structure provides strictly O(1) average lookup time for exact equality searches in memory but cannot support range queries?',
      options: ['B+ Tree Index', 'Hash Index', 'Inverted Index', 'R-Tree Spatial Index'],
      correct: 1,
      explanation: 'Hash indexes use hash tables for O(1) key lookups, but do not maintain key order and cannot perform range scans.'
    },
    {
      id: 'quiz-2',
      domain: 'Operating Systems',
      question: 'Which CPU register stores the memory address of the next machine instruction to be fetched and executed?',
      options: ['Instruction Register (IR)', 'Program Counter (PC)', 'Memory Address Register (MAR)', 'Accumulator (ACC)'],
      correct: 1,
      explanation: 'The Program Counter (PC) automatically increments to point to the next instruction in memory during the fetch-decode-execute cycle.'
    },
    {
      id: 'quiz-3',
      domain: 'DSA',
      question: 'In a balanced Binary Search Tree (AVL or Red-Black Tree) with N nodes, what is the worst-case time to find the in-order predecessor?',
      options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
      correct: 1,
      explanation: 'Tree height is bounded by O(log N), so finding the predecessor takes at most O(log N) tree node traversals.'
    },
    {
      id: 'quiz-4',
      domain: 'System Design',
      question: 'What is the key characteristic of an idempotent HTTP endpoint in RESTful API design?',
      options: ['It executes strictly in less than 50 milliseconds', 'Making multiple identical requests produces the exact same server resource state as a single request', 'It never writes to a database', 'It requires WebSocket two-way streaming'],
      correct: 1,
      explanation: 'An idempotent operation (such as HTTP PUT or DELETE) produces the same effect regardless of how many times it is repeated.'
    }
  ];


  // =========================================================================
  // SECTION 2 DATA BANKS: DSA, ASSESSMENTS, AND MOCK INTERVIEWS
  // =========================================================================
  const dsaProblemsData = [
    {
      id: 'two-sum',
      title: 'Two Sum & Index Pair Lookup',
      topic: 'Arrays',
      difficulty: 'Easy',
      weak: false,
      solved: true,
      company: 'Amazon, Microsoft',
      description: 'Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.<br><br>You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
      examples: [
        { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
        { input: 'nums = [3,2,4], target = 6', output: '[1,2]', explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].' }
      ],
      constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Exactly one valid answer exists.'],
      starterCode: {
        python: 'def twoSum(nums: list[int], target: int) -> list[int]:\n    # TODO: Implement O(N) hash map solution\n    pass',
        java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // TODO: Implement O(N) HashMap solution\n        return new int[]{};\n    }\n}',
        cpp: 'class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // TODO: Implement O(N) unordered_map solution\n        return {};\n    }\n};',
        javascript: 'function twoSum(nums, target) {\n    // TODO: Implement O(N) Map solution\n    return [];\n}'
      },
      optimalSolution: {
        python: 'def twoSum(nums: list[int], target: int) -> list[int]:\n    seen = {}\n    for i, n in enumerate(nums):\n        diff = target - n\n        if diff in seen:\n            return [seen[diff], i]\n        seen[n] = i\n    return []',
        java: 'class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int diff = target - nums[i];\n            if (map.containsKey(diff)) {\n                return new int[]{map.get(diff), i};\n            }\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}',
        cpp: 'class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        unordered_map<int, int> seen;\n        for (int i = 0; i < nums.size(); ++i) {\n            int diff = target - nums[i];\n            if (seen.count(diff)) return {seen[diff], i};\n            seen[nums[i]] = i;\n        }\n        return {};\n    }\n};',
        javascript: 'function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const diff = target - nums[i];\n        if (map.has(diff)) return [map.get(diff), i];\n        map.set(nums[i], i);\n    }\n    return [];\n}'
      },
      hints: [
        'Think about trading space for time: can a hash map store elements already visited?',
        'For each number n, check if (target - n) exists in your map. If so, return its stored index.',
        'Target complexity: Time O(N) single pass, Space O(N) hash map storage.'
      ]
    },
    {
      id: 'lru-cache',
      title: 'LRU Cache Design & Doubly Linked List',
      topic: 'Arrays',
      difficulty: 'Medium',
      weak: true,
      solved: false,
      company: 'Amazon, Google',
      description: 'Design a data structure that follows the constraints of a <strong>Least Recently Used (LRU) cache</strong>.<br><br>Implement <code>LRUCache(int capacity)</code>, <code>int get(int key)</code>, and <code>void put(int key, int value)</code> in <code>O(1)</code> average time complexity.',
      examples: [
        { input: 'LRUCache(2), put(1,1), put(2,2), get(1), put(3,3), get(2)', output: '[null, null, null, 1, null, -1]', explanation: 'Key 2 was evicted because key 1 was accessed before put(3,3).' }
      ],
      constraints: ['1 <= capacity <= 3000', '0 <= key <= 10^4', '0 <= value <= 10^5', 'At most 2 * 10^5 calls to get and put.'],
      starterCode: {
        python: 'class LRUCache:\n    def __init__(self, capacity: int):\n        # TODO: Initialize hash map and doubly linked list\n        pass\n\n    def get(self, key: int) -> int:\n        return -1\n\n    def put(self, key: int, value: int) -> None:\n        pass',
        java: 'class LRUCache {\n    public LRUCache(int capacity) {\n        // TODO: Initialize\n    }\n    public int get(int key) { return -1; }\n    public void put(int key, int value) {}\n}',
        cpp: 'class LRUCache {\npublic:\n    LRUCache(int capacity) {\n        // TODO: Initialize\n    }\n    int get(int key) { return -1; }\n    void put(int key, int value) {}\n};',
        javascript: 'class LRUCache {\n    constructor(capacity) {\n        // TODO: Initialize\n    }\n    get(key) { return -1; }\n    put(key, value) {}\n}'
      },
      optimalSolution: {
        python: 'class Node:\n    def __init__(self, k=0, v=0):\n        self.key, self.val = k, v\n        self.prev = self.next = None\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        self.cap = capacity\n        self.cache = {}\n        self.head, self.tail = Node(), Node()\n        self.head.next, self.tail.prev = self.tail, self.head\n\n    def _remove(self, node):\n        node.prev.next = node.next\n        node.next.prev = node.prev\n\n    def _insert(self, node):\n        node.next = self.head.next\n        node.prev = self.head\n        self.head.next.prev = node\n        self.head.next = node\n\n    def get(self, key: int) -> int:\n        if key in self.cache:\n            node = self.cache[key]\n            self._remove(node)\n            self._insert(node)\n            return node.val\n        return -1\n\n    def put(self, key: int, value: int) -> None:\n        if key in self.cache:\n            self._remove(self.cache[key])\n        node = Node(key, value)\n        self._insert(node)\n        self.cache[key] = node\n        if len(self.cache) > self.cap:\n            lru = self.tail.prev\n            self._remove(lru)\n            del self.cache[lru.key]',
        java: 'class LRUCache {\n    private class Node { int k, v; Node prev, next; Node(int k, int v) { this.k = k; this.v = v; } }\n    private int cap;\n    private Map<Integer, Node> map = new HashMap<>();\n    private Node head = new Node(0, 0), tail = new Node(0, 0);\n    public LRUCache(int capacity) {\n        this.cap = capacity; head.next = tail; tail.prev = head;\n    }\n    private void remove(Node n) { n.prev.next = n.next; n.next.prev = n.prev; }\n    private void insert(Node n) { n.next = head.next; n.prev = head; head.next.prev = n; head.next = n; }\n    public int get(int key) {\n        if (!map.containsKey(key)) return -1;\n        Node n = map.get(key);\n        remove(n); insert(n);\n        return n.v;\n    }\n    public void put(int key, int value) {\n        if (map.containsKey(key)) remove(map.get(key));\n        Node n = new Node(key, value);\n        insert(n); map.put(key, n);\n        if (map.size() > cap) {\n            Node lru = tail.prev;\n            remove(lru); map.remove(lru.k);\n        }\n    }\n}',
        cpp: 'class LRUCache {\n    int cap;\n    list<pair<int, int>> lru;\n    unordered_map<int, list<pair<int, int>>::iterator> map;\npublic:\n    LRUCache(int capacity) : cap(capacity) {}\n    int get(int key) {\n        if (!map.count(key)) return -1;\n        lru.splice(lru.begin(), lru, map[key]);\n        return map[key]->second;\n    }\n    void put(int key, int value) {\n        if (map.count(key)) {\n            lru.splice(lru.begin(), lru, map[key]);\n            map[key]->second = value;\n            return;\n        }\n        if (lru.size() == cap) {\n            map.erase(lru.back().first);\n            lru.pop_back();\n        }\n        lru.emplace_front(key, value);\n        map[key] = lru.begin();\n    }\n};',
        javascript: 'class LRUCache {\n    constructor(capacity) {\n        this.cap = capacity;\n        this.map = new Map();\n    }\n    get(key) {\n        if (!this.map.has(key)) return -1;\n        const v = this.map.get(key);\n        this.map.delete(key);\n        this.map.set(key, v);\n        return v;\n    }\n    put(key, value) {\n        if (this.map.has(key)) this.map.delete(key);\n        this.map.set(key, value);\n        if (this.map.size > this.cap) {\n            this.map.delete(this.map.keys().next().value);\n        }\n    }\n}'
      },
      hints: [
        'To achieve O(1) eviction and O(1) access, you need two data structures working in tandem.',
        'Combine a Hash Map for O(1) key lookups with a Doubly Linked List for O(1) node removal and re-insertion at the head.',
        'Use dummy head and tail sentinel nodes to eliminate null pointer edge cases when removing or inserting nodes.'
      ]
    },
    {
      id: 'bt-diameter',
      title: 'Diameter of Binary Tree & Post-Order Traversal',
      topic: 'Trees',
      difficulty: 'Medium',
      weak: true,
      solved: false,
      company: 'Amazon',
      description: 'Given the root of a binary tree, return the length of the diameter of the tree.<br><br>The diameter is the length of the longest path between any two nodes in a tree, which may or may not pass through the root.',
      examples: [
        { input: 'root = [1,2,3,4,5]', output: '3', explanation: 'Longest path is [4,2,1,3] or [5,2,1,3] of edge length 3.' }
      ],
      constraints: ['Number of nodes in tree is in range [1, 10^4]', '-100 <= Node.val <= 100'],
      starterCode: {
        python: 'def diameterOfBinaryTree(root) -> int:\n    # TODO: Implement post-order depth-first search\n    return 0',
        java: 'class Solution {\n    public int diameterOfBinaryTree(TreeNode root) {\n        // TODO: Implement DFS\n        return 0;\n    }\n}',
        cpp: 'class Solution {\npublic:\n    int diameterOfBinaryTree(TreeNode* root) {\n        // TODO: Implement DFS\n        return 0;\n    }\n};',
        javascript: 'function diameterOfBinaryTree(root) {\n    // TODO: Implement DFS\n    return 0;\n}'
      },
      optimalSolution: {
        python: 'def diameterOfBinaryTree(root) -> int:\n    max_d = 0\n    def depth(node):\n        nonlocal max_d\n        if not node: return 0\n        left, right = depth(node.left), depth(node.right)\n        max_d = max(max_d, left + right)\n        return 1 + max(left, right)\n    depth(root)\n    return max_d',
        java: 'class Solution {\n    private int maxD = 0;\n    public int diameterOfBinaryTree(TreeNode root) {\n        depth(root);\n        return maxD;\n    }\n    private int depth(TreeNode n) {\n        if (n == null) return 0;\n        int l = depth(n.left), r = depth(n.right);\n        maxD = Math.max(maxD, l + r);\n        return 1 + Math.max(l, r);\n    }\n}',
        cpp: 'class Solution {\n    int maxD = 0;\n    int depth(TreeNode* n) {\n        if (!n) return 0;\n        int l = depth(n->left), r = depth(n->right);\n        maxD = max(maxD, l + r);\n        return 1 + max(l, r);\n    }\npublic:\n    int diameterOfBinaryTree(TreeNode* root) {\n        depth(root);\n        return maxD;\n    }\n};',
        javascript: 'function diameterOfBinaryTree(root) {\n    let maxD = 0;\n    function depth(n) {\n        if (!n) return 0;\n        const l = depth(n.left), r = depth(n.right);\n        maxD = Math.max(maxD, l + r);\n        return 1 + Math.max(l, r);\n    }\n    depth(root);\n    return maxD;\n}'
      },
      hints: [
        'The diameter through any node is the max depth of its left subtree plus max depth of its right subtree.',
        'Use bottom-up DFS post-order traversal so each subtree returns its height while a global variable tracks max diameter.',
        'Time Complexity: O(N) visiting each node once; Space Complexity: O(H) recursion stack where H is tree height.'
      ]
    },
    {
      id: 'dijkstra-ssp',
      title: 'Network Delay Time & Dijkstra Algorithm',
      topic: 'Graphs',
      difficulty: 'Medium',
      weak: true,
      solved: false,
      company: 'Amazon, Uber',
      description: 'You are given a network of <code>n</code> nodes labeled <code>1</code> to <code>n</code> and a list of travel times directed edges <code>times[i] = (u, v, w)</code>.<br><br>Return the minimum time it takes for all <code>n</code> nodes to receive the signal from start node <code>k</code>. If impossible, return <code>-1</code>.',
      examples: [
        { input: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2', output: '2', explanation: 'Signal reaches node 1 at t=1, node 3 at t=1, and node 4 at t=2.' }
      ],
      constraints: ['1 <= k <= n <= 100', '1 <= times.length <= 6000', '0 <= w <= 100'],
      starterCode: {
        python: 'def networkDelayTime(times: list[list[int]], n: int, k: int) -> int:\n    # TODO: Implement Dijkstra Min-Heap\n    return -1',
        java: 'class Solution {\n    public int networkDelayTime(int[][] times, int n, int k) {\n        // TODO: Implement Dijkstra\n        return -1;\n    }\n}',
        cpp: 'class Solution {\npublic:\n    int networkDelayTime(vector<vector<int>>& times, int n, int k) {\n        // TODO: Implement Dijkstra\n        return -1;\n    }\n};',
        javascript: 'function networkDelayTime(times, n, k) {\n    // TODO: Implement Dijkstra\n    return -1;\n}'
      },
      optimalSolution: {
        python: 'import heapq\nfrom collections import defaultdict\n\ndef networkDelayTime(times: list[list[int]], n: int, k: int) -> int:\n    adj = defaultdict(list)\n    for u, v, w in times: adj[u].append((v, w))\n    heap = [(0, k)]\n    dist = {}\n    while heap:\n        d, u = heapq.heappop(heap)\n        if u in dist: continue\n        dist[u] = d\n        for v, w in adj[u]:\n            if v not in dist:\n                heapq.heappush(heap, (d + w, v))\n    return max(dist.values()) if len(dist) == n else -1',
        java: 'class Solution {\n    public int networkDelayTime(int[][] times, int n, int k) {\n        Map<Integer, List<int[]>> adj = new HashMap<>();\n        for (int[] t : times) adj.computeIfAbsent(t[0], x -> new ArrayList<>()).add(new int[]{t[1], t[2]});\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));\n        pq.offer(new int[]{0, k});\n        Map<Integer, Integer> dist = new HashMap<>();\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int d = cur[0], u = cur[1];\n            if (dist.containsKey(u)) continue;\n            dist.put(u, d);\n            if (adj.containsKey(u))\n                for (int[] edge : adj.get(u))\n                    if (!dist.containsKey(edge[0])) pq.offer(new int[]{d + edge[1], edge[0]});\n        }\n        if (dist.size() != n) return -1;\n        int maxD = 0; for (int v : dist.values()) maxD = Math.max(maxD, v);\n        return maxD;\n    }\n}',
        cpp: 'class Solution {\npublic:\n    int networkDelayTime(vector<vector<int>>& times, int n, int k) {\n        vector<vector<pair<int, int>>> adj(n + 1);\n        for (auto& t : times) adj[t[0]].push_back({t[1], t[2]});\n        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;\n        vector<int> dist(n + 1, 1e9);\n        dist[k] = 0; pq.push({0, k});\n        while (!pq.empty()) {\n            auto [d, u] = pq.top(); pq.pop();\n            if (d > dist[u]) continue;\n            for (auto& [v, w] : adj[u]) {\n                if (dist[u] + w < dist[v]) {\n                    dist[v] = dist[u] + w;\n                    pq.push({dist[v], v});\n                }\n            }\n        }\n        int res = 0;\n        for (int i = 1; i <= n; ++i) {\n            if (dist[i] == 1e9) return -1;\n            res = max(res, dist[i]);\n        }\n        return res;\n    }\n};',
        javascript: 'function networkDelayTime(times, n, k) {\n    const dist = new Array(n + 1).fill(Infinity);\n    dist[k] = 0;\n    for (let i = 0; i < n - 1; i++) {\n        for (const [u, v, w] of times) {\n            if (dist[u] !== Infinity && dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n            }\n        }\n    }\n    let maxD = 0;\n    for (let i = 1; i <= n; i++) {\n        if (dist[i] === Infinity) return -1;\n        maxD = Math.max(maxD, dist[i]);\n    }\n    return maxD;\n}'
      },
      hints: [
        'Since edge weights are non-negative, Dijkstra\'s Single Source Shortest Path (SSSP) algorithm is optimal.',
        'Maintain a Min-Heap of (distance, node) pairs. Pop minimum distance node, relax adjacent edges, and push updated distances.',
        'Time Complexity: O((V + E) log V) with Min-Heap; return max distance across all nodes if all visited, else -1.'
      ]
    },
    {
      id: 'coin-change',
      title: 'Coin Change & Dynamic Programming Memoization',
      topic: 'Dynamic Programming',
      difficulty: 'Medium',
      weak: false,
      solved: true,
      company: 'Google, Swiggy',
      description: 'You are given an integer array <code>coins</code> representing coins of different denominations and an integer <code>amount</code>.<br><br>Return the fewest number of coins that you need to make up that amount. If that amount cannot be made up by any combination, return <code>-1</code>.',
      examples: [
        { input: 'coins = [1,2,5], amount = 11', output: '3', explanation: '11 = 5 + 5 + 1' },
        { input: 'coins = [2], amount = 3', output: '-1', explanation: 'Amount 3 cannot be formed with coin 2.' }
      ],
      constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
      starterCode: {
        python: 'def coinChange(coins: list[int], amount: int) -> int:\n    # TODO: Implement Dynamic Programming\n    return -1',
        java: 'class Solution {\n    public int coinChange(int[] coins, int amount) {\n        // TODO: Implement DP\n        return -1;\n    }\n}',
        cpp: 'class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        // TODO: Implement DP\n        return -1;\n    }\n};',
        javascript: 'function coinChange(coins, amount) {\n    // TODO: Implement DP\n    return -1;\n}'
      },
      optimalSolution: {
        python: 'def coinChange(coins: list[int], amount: int) -> int:\n    dp = [float("inf")] * (amount + 1)\n    dp[0] = 0\n    for c in coins:\n        for a in range(c, amount + 1):\n            dp[a] = min(dp[a], 1 + dp[a - c])\n    return dp[amount] if dp[amount] != float("inf") else -1',
        java: 'class Solution {\n    public int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int c : coins)\n            for (int a = c; a <= amount; a++)\n                dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n}',
        cpp: 'class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        vector<int> dp(amount + 1, amount + 1);\n        dp[0] = 0;\n        for (int c : coins)\n            for (int a = c; a <= amount; a++)\n                dp[a] = min(dp[a], 1 + dp[a - c]);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n};',
        javascript: 'function coinChange(coins, amount) {\n    const dp = new Array(amount + 1).fill(Infinity);\n    dp[0] = 0;\n    for (const c of coins) {\n        for (let a = c; a <= amount; a++) {\n            dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n        }\n    }\n    return dp[amount] === Infinity ? -1 : dp[amount];\n}'
      },
      hints: [
        'Break into subproblems: the minimum coins to make amount A depends on min coins to make (A - coin) for each coin.',
        'Use bottom-up dynamic programming: initialize an array of size (amount + 1) filled with infinity, with base case dp[0] = 0.',
        'Time Complexity: O(amount * len(coins)); Space Complexity: O(amount).'
      ]
    },
    {
      id: 'alien-dict',
      title: 'Alien Dictionary & Topological Sort',
      topic: 'Graphs',
      difficulty: 'Hard',
      weak: true,
      solved: false,
      company: 'Google, Amazon',
      description: 'There is a new alien language that uses the English alphabet. Given a list of words from the alien dictionary sorted lexicographically, return a string of unique letters sorted in alien alphabetical order.<br><br>If no valid order exists (due to a cycle), return <code>""</code>.',
      examples: [
        { input: 'words = ["wrt","wrf","er","ett","rftt"]', output: '"wertf"', explanation: 'Order derived: w -> e -> r -> t -> f.' }
      ],
      constraints: ['1 <= words.length <= 100', '1 <= words[i].length <= 100', 'words[i] consists of lowercase English letters.'],
      starterCode: {
        python: 'def alienOrder(words: list[str]) -> str:\n    # TODO: Build graph and run topological sort\n    return ""',
        java: 'class Solution {\n    public String alienOrder(String[] words) {\n        // TODO: Build graph and run topological sort\n        return "";\n    }\n}',
        cpp: 'class Solution {\npublic:\n    string alienOrder(vector<string>& words) {\n        // TODO: Build graph and run topological sort\n        return "";\n    }\n};',
        javascript: 'function alienOrder(words) {\n    // TODO: Build graph and run topological sort\n    return "";\n}'
      },
      optimalSolution: {
        python: 'from collections import defaultdict, deque\n\ndef alienOrder(words: list[str]) -> str:\n    adj = {c: set() for w in words for c in w}\n    in_deg = {c: 0 for c in adj}\n    for i in range(len(words) - 1):\n        w1, w2 = words[i], words[i + 1]\n        min_len = min(len(w1), len(w2))\n        if len(w1) > len(w2) and w1[:min_len] == w2[:min_len]: return ""\n        for j in range(min_len):\n            if w1[j] != w2[j]:\n                if w2[j] not in adj[w1[j]]:\n                    adj[w1[j]].add(w2[j])\n                    in_deg[w2[j]] += 1\n                break\n    q = deque([c for c in in_deg if in_deg[c] == 0])\n    res = []\n    while q:\n        c = q.popleft(); res.append(c)\n        for neighbor in adj[c]:\n            in_deg[neighbor] -= 1\n            if in_deg[neighbor] == 0: q.append(neighbor)\n    return "".join(res) if len(res) == len(in_deg) else ""',
        java: 'class Solution {\n    public String alienOrder(String[] words) {\n        Map<Character, Set<Character>> adj = new HashMap<>();\n        Map<Character, Integer> inDeg = new HashMap<>();\n        for (String w : words) for (char c : w.toCharArray()) { adj.putIfAbsent(c, new HashSet<>()); inDeg.putIfAbsent(c, 0); }\n        for (int i = 0; i < words.length - 1; i++) {\n            String w1 = words[i], w2 = words[i+1];\n            if (w1.length() > w2.length() && w1.startsWith(w2)) return "";\n            for (int j = 0; j < Math.min(w1.length(), w2.length()); j++) {\n                char c1 = w1.charAt(j), c2 = w2.charAt(j);\n                if (c1 != c2) {\n                    if (!adj.get(c1).contains(c2)) { adj.get(c1).add(c2); inDeg.put(c2, inDeg.get(c2) + 1); }\n                    break;\n                }\n            }\n        }\n        Queue<Character> q = new LinkedList<>();\n        for (char c : inDeg.keySet()) if (inDeg.get(c) == 0) q.offer(c);\n        StringBuilder sb = new StringBuilder();\n        while (!q.isEmpty()) {\n            char c = q.poll(); sb.append(c);\n            for (char next : adj.get(c)) { inDeg.put(next, inDeg.get(next) - 1); if (inDeg.get(next) == 0) q.offer(next); }\n        }\n        return sb.length() == inDeg.size() ? sb.toString() : "";\n    }\n}',
        cpp: 'class Solution {\npublic:\n    string alienOrder(vector<string>& words) {\n        unordered_map<char, unordered_set<char>> adj;\n        unordered_map<char, int> inDeg;\n        for (const string& w : words) for (char c : w) { adj[c]; inDeg[c] = 0; }\n        for (size_t i = 0; i < words.size() - 1; ++i) {\n            const string& w1 = words[i], &w2 = words[i + 1];\n            if (w1.size() > w2.size() && w1.rfind(w2, 0) == 0) return "";\n            for (size_t j = 0; j < min(w1.size(), w2.size()); ++j) {\n                if (w1[j] != w2[j]) {\n                    if (!adj[w1[j]].count(w2[j])) { adj[w1[j]].insert(w2[j]); inDeg[w2[j]]++; }\n                    break;\n                }\n            }\n        }\n        queue<char> q;\n        for (auto& [c, deg] : inDeg) if (deg == 0) q.push(c);\n        string res;\n        while (!q.empty()) {\n            char c = q.front(); q.pop(); res += c;\n            for (char next : adj[c]) if (--inDeg[next] == 0) q.push(next);\n        }\n        return res.size() == inDeg.size() ? res : "";\n    }\n};',
        javascript: 'function alienOrder(words) {\n    const adj = {};\n    const inDeg = {};\n    for (const w of words) for (const c of w) { adj[c] = new Set(); inDeg[c] = 0; }\n    for (let i = 0; i < words.length - 1; i++) {\n        const w1 = words[i], w2 = words[i + 1];\n        if (w1.length > w2.length && w1.startsWith(w2)) return "";\n        for (let j = 0; j < Math.min(w1.length(), w2.length); j++) {\n            if (w1[j] !== w2[j]) {\n                if (!adj[w1[j]].has(w2[j])) { adj[w1[j]].add(w2[j]); inDeg[w2[j]]++; }\n                break;\n            }\n        }\n    }\n    const q = [];\n    for (const c in inDeg) if (inDeg[c] === 0) q.push(c);\n    let res = "";\n    while (q.length) {\n        const c = q.shift(); res += c;\n        for (const next of adj[c]) { inDeg[next]--; if (inDeg[next] === 0) q.push(next); }\n    }\n    return res.length === Object.keys(inDeg).length ? res : "";\n}'
      },
      hints: [
        'Compare adjacent words word[i] and word[i+1] to identify the first differing character, creating a directed dependency edge u -> v.',
        'Watch out for the prefix invalid case: if word1 starts with word2 but word1 is longer (e.g. "abc" before "ab"), ordering is invalid.',
        'Run Kahn\'s algorithm (BFS with in-degrees) or DFS post-order with cycle detection to generate the topological sort.'
      ]
    }
  ];

  const assessmentBanksData = {
    'dbms-101': {
      id: 'dbms-101',
      title: 'Core CS & DBMS Fundamentals',
      topic: 'Database Management',
      timeLimit: 900,
      questions: [
        {
          id: 1,
          question: 'What is the worst-case time complexity of searching an element in a Balanced B+ Tree of order m containing N records?',
          code: null,
          options: ['O(N)', 'O(log_m N)', 'O(m * log N)', 'O(1)'],
          correct: 1,
          explanation: 'Balanced B+ trees have high branch fan-out m and keep leaf nodes at uniform depth, providing logarithmic lookups bounded by tree height O(log_m N).'
        },
        {
          id: 2,
          question: 'In PostgreSQL / MySQL InnoDB, what concurrency locking mechanism prevents the "Phantom Read" anomaly under Repeatable Read isolation?',
          code: 'SELECT * FROM accounts WHERE balance > 5000 FOR UPDATE;',
          options: ['Row-level exclusive locks only', 'Next-Key Locking (Index Record Lock + Gap Lock)', 'Shared table locks only', 'Table level read-write semaphore'],
          correct: 1,
          explanation: 'Next-Key locking locks both the index record and the gap preceding it, preventing concurrent transactions from inserting new rows that match the query predicate.'
        },
        {
          id: 3,
          question: 'A relational table is in Third Normal Form (3NF) if it is in 2NF and has no:',
          code: null,
          options: ['Composite primary key', 'Transitive functional dependency', 'Foreign keys', 'Duplicate records'],
          correct: 1,
          explanation: 'Third Normal Form requires eliminating all transitive dependencies: every non-prime attribute must depend directly and exclusively on candidate keys.'
        },
        {
          id: 4,
          question: 'Which SQL clause is used to filter records resulting from an aggregate function like SUM(), COUNT(), or AVG()?',
          code: 'SELECT department_id, AVG(salary) FROM employees GROUP BY department_id ...',
          options: ['WHERE', 'HAVING', 'GROUP FILTER', 'ORDER BY'],
          correct: 1,
          explanation: 'The HAVING clause filters aggregated groups after the GROUP BY operation, whereas WHERE filters individual rows before aggregation occurs.'
        },
        {
          id: 5,
          question: 'What is the critical failure mode of executing a blocking remote HTTP API call inside an open database transaction lock?',
          code: null,
          options: ['Improved cache locality', 'Database connection pool exhaustion and transaction lock contention', 'Immediate deadlock resolution', 'Automatic transaction promotion'],
          correct: 1,
          explanation: 'Holding database locks across external network boundaries creates cascading delays, exhausts database connection pools, and starves concurrent transactions.'
        }
      ]
    },
    'os-101': {
      id: 'os-101',
      title: 'OS Concurrency & Multithreading',
      topic: 'Operating Systems',
      timeLimit: 1200,
      questions: [
        {
          id: 1,
          question: 'Which scheduling protocol prevents priority inversion where a high-priority task is blocked by a low-priority task holding a shared mutex?',
          code: null,
          options: ['Busy-waiting spinlock', 'Priority Inheritance Protocol', 'Round-robin quantum slicing', 'Disabling timer interrupts'],
          correct: 1,
          explanation: 'Priority Inheritance temporarily elevates the priority of the low-priority lock holder to match the highest waiting thread until the lock is released.'
        },
        {
          id: 2,
          question: 'Under what workload pattern does a Reader-Writer lock (std::shared_mutex) significantly outperform a standard mutual exclusion lock?',
          code: null,
          options: ['Write-heavy workloads', 'Workloads dominated by concurrent reads with infrequent writes', 'Single-threaded compute loops', 'Equal 50/50 distribution of reads and writes'],
          correct: 1,
          explanation: 'Reader-Writer locks allow unlimited concurrent readers while granting exclusive access to writers, delivering massive throughput when reads heavily dominate.'
        },
        {
          id: 3,
          question: 'Which condition of Coffman\'s four deadlock conditions is broken when an operating system enforces a global linear ordering on lock acquisition IDs?',
          code: null,
          options: ['Mutual Exclusion', 'Hold and Wait', 'No Preemption', 'Circular Wait'],
          correct: 3,
          explanation: 'Imposing a strict total resource hierarchy prevents cycle formation in resource allocation graphs, thereby breaking the Circular Wait condition.'
        },
        {
          id: 4,
          question: 'What system condition causes severe "thrashing" in a virtual memory paging subsystem?',
          code: null,
          options: ['Excessive CPU core utilization', 'Processes spending more CPU cycles servicing page faults and swapping than executing code', 'High TCP socket buffer capacity', 'Deadlock in spinlock mutexes'],
          correct: 1,
          explanation: 'Thrashing occurs when the sum of working set sizes across active processes exceeds physical RAM capacity, causing continuous page faults and disk I/O thrashing.'
        },
        {
          id: 5,
          question: 'What is the primary difference between kernel-level threads and user-level fibers/green threads?',
          code: null,
          options: ['User threads switch without kernel mode traps, but block entirely if an unhandled blocking syscall is invoked', 'Kernel threads cannot run on multiple CPU cores', 'User threads require hardware register support', 'Kernel threads do not require a call stack'],
          correct: 0,
          explanation: 'User threads switch quickly in userspace without OS kernel context switches, but a traditional blocking system call blocks all green threads on that OS thread.'
        }
      ]
    },
    'full-oa-101': {
      id: 'full-oa-101',
      title: 'Full Technical Mock Screening (OA)',
      topic: 'Full OA Technical',
      timeLimit: 2700,
      questions: [
        {
          id: 1,
          question: 'In two-pointer array algorithms (such as Container With Most Water), what invariant allows advancing the pointer pointing to the shorter wall?',
          code: null,
          options: ['The shorter wall limits the maximum container height; keeping it can never yield a larger area', 'It guarantees zero memory overhead', 'Pointers must alternate on each turn', 'The array is guaranteed to be monotonically sorted'],
          correct: 0,
          explanation: 'Since area is constrained by min(height[l], height[r]) * width, keeping the shorter wall and moving the taller wall can only decrease width without increasing height.'
        },
        {
          id: 2,
          question: 'Why does Dijkstra\'s algorithm fail on graphs containing negative edge weights, whereas the Bellman-Ford algorithm succeeds?',
          code: null,
          options: ['Dijkstra relies on greedy finality: once a vertex is visited from the min-heap, its shortest distance is assumed settled', 'Dijkstra requires directed acyclic graphs', 'Bellman-Ford only runs in O(V)', 'Dijkstra uses too much heap memory'],
          correct: 0,
          explanation: 'Dijkstra greedily marks nodes as permanently settled; a negative edge discovered later could invalidate a previously settled node distance.'
        },
        {
          id: 3,
          question: 'What is the fundamental property of an idempotent RESTful API HTTP method (such as PUT or DELETE)?',
          code: null,
          options: ['It executes strictly in under 20 milliseconds', 'Making N identical requests produces the exact same server resource state as making a single request', 'It never writes to persistent storage', 'It requires two-way WebSocket streaming'],
          correct: 1,
          explanation: 'Idempotency guarantees that multiple identical requests leave the server system in the exact same state as a single invocation.'
        },
        {
          id: 4,
          question: 'What is the key advantage of Consistent Hashing over standard hash(key) % N in a distributed cache cluster?',
          code: null,
          options: ['Eliminates hash collisions entirely', 'Adding or removing a server node only requires remapping K/N keys rather than all keys', 'Requires zero memory storage', 'Guarantees single-threaded operations'],
          correct: 1,
          explanation: 'Consistent hashing bounds cache invalidation: when a server is added or removed, on average only K/N keys migrate, preventing cluster-wide cache storms.'
        },
        {
          id: 5,
          question: 'What is the average time complexity of get(key) and put(key, value) operations in an optimal LRU Cache implementation?',
          code: null,
          options: ['O(log N) for both', 'O(1) average for both using a Hash Map paired with a Doubly Linked List', 'O(N) for get and O(1) for put', 'O(1) for get and O(log N) for put'],
          correct: 1,
          explanation: 'The Hash Map provides O(1) key-to-node lookups, and the Doubly Linked List enables O(1) node relocation and eviction at the tail.'
        }
      ]
    },
    'apt-101': {
      id: 'apt-101',
      title: 'Quantitative & Logical Aptitude Test',
      topic: 'Aptitude & Logic',
      timeLimit: 900,
      questions: [
        {
          id: 1,
          question: 'If the price of an item increases by 25%, by what percentage must consumption be reduced so that total expenditure remains unchanged?',
          code: null,
          options: ['20%', '25%', '15%', '33.3%'],
          correct: 0,
          explanation: 'Formula: [R / (100 + R)] * 100 = [25 / 125] * 100 = 20% reduction.'
        },
        {
          id: 2,
          question: 'Worker A can complete a task in 12 days, and Worker B can complete the same task in 18 days. If they work together, how many days will it take?',
          code: null,
          options: ['6.0 days', '7.2 days', '8.5 days', '9.0 days'],
          correct: 1,
          explanation: 'Combined rate: (1/12 + 1/18) = (3 + 2)/36 = 5/36. Time = 36/5 = 7.2 days.'
        },
        {
          id: 3,
          question: 'Pointing to a portrait, Rahul says: "She is the daughter of my grandfather\'s only son." How is Rahul related to the person in the portrait?',
          code: null,
          options: ['Brother', 'Cousin', 'Uncle', 'Father'],
          correct: 0,
          explanation: 'Rahul\'s grandfather\'s only son is Rahul\'s father. The daughter of Rahul\'s father is Rahul\'s sister, meaning Rahul is her brother.'
        },
        {
          id: 4,
          question: 'Statements: All laptops are devices. Some devices are portable. Conclusions: I. Some laptops are portable. II. Some devices are laptops.',
          code: null,
          options: ['Only conclusion I follows', 'Only conclusion II follows', 'Both conclusions follow', 'Neither conclusion follows'],
          correct: 1,
          explanation: 'Since all laptops are devices, the converse "Some devices are laptops" is definitively true (II). Portable and laptop sets do not necessarily intersect.'
        },
        {
          id: 5,
          question: 'In an engineering cohort of 500 candidates, 60% are Computer Science majors, and 40% of Computer Science majors know Python. How many know Python?',
          code: null,
          options: ['120 candidates', '150 candidates', '180 candidates', '200 candidates'],
          correct: 0,
          explanation: 'Total CS majors = 500 * 0.60 = 300. Python programmers = 300 * 0.40 = 120 candidates.'
        }
      ]
    },
    'verbal-101': {
      id: 'verbal-101',
      title: 'Verbal Ability & Professional Communication',
      topic: 'Verbal Ability',
      timeLimit: 900,
      questions: [
        {
          id: 1,
          question: 'Choose the grammatically correct option: "Neither the technical architect nor the software developers ______ available for the deployment sign-off."',
          code: null,
          options: ['was', 'were', 'is', 'has been'],
          correct: 1,
          explanation: 'In "neither...nor" constructions, the verb agrees with the closer subject ("developers" is plural -> "were").'
        },
        {
          id: 2,
          question: 'Identify the sentence with correct parallel grammatical structure:',
          code: null,
          options: [
            'The roadmap involves refactoring services, optimizing database queries, and to automate CI/CD.',
            'The roadmap involves refactoring services, optimizing database queries, and automating CI/CD.',
            'The roadmap involves to refactor services, database query optimization, and automate CI/CD.',
            'The roadmap involves refactoring services, optimize database queries, and automating CI/CD.'
          ],
          correct: 1,
          explanation: 'All three coordinate list elements must share parallel gerund forms: "refactoring...", "optimizing...", and "automating...".'
        },
        {
          id: 3,
          question: 'Passage excerpt: "Automated test suites catch regressions early, yet they cannot compensate for flawed architectural boundaries." What is the author\'s main assertion?',
          code: null,
          options: [
            'Automated tests are unproductive and should be abandoned',
            'Sound software architecture precedes and transcends test automation coverage',
            'Integration testing should replace unit testing',
            'System boundaries cannot be automated'
          ],
          correct: 1,
          explanation: 'The author directly asserts that automated tests cannot salvage or compensate for underlying architectural boundary flaws.'
        },
        {
          id: 4,
          question: 'Choose the word closest in meaning to "EPHEMERAL" in cloud infrastructure contexts: "Ephemeral containers terminate and lose state on shutdown."',
          code: null,
          options: ['Permanent', 'Transient / Short-lived', 'Monolithic', 'Highly Scalable'],
          correct: 1,
          explanation: '"Ephemeral" denotes temporary, transient, short-lived existence without persistent state.'
        },
        {
          id: 5,
          question: 'Select the grammatically correct pronoun usage:',
          code: null,
          options: [
            'Between you and I, the API latency degradation is critical.',
            'Between you and me, the API latency degradation is critical.',
            'Between you and myself, the API latency degradation is critical.',
            'Between he and she, the API latency degradation is critical.'
          ],
          correct: 1,
          explanation: '"Between" is a preposition, which requires objective case pronouns ("you and me", not "you and I").'
        }
      ]
    }
  };

  const interviewRoundData = {
    technical: {
      roundTitle: 'Core CS, Concurrency & DSA',
      badge: 'Technical Core',
      aiGreeting: "Hello Aakash! I'm your AI technical interviewer for the Amazon SDE-1 Technical Round. Let's start with a core concurrency problem: Could you explain how you would design a thread-safe in-memory cache to prevent race conditions during high concurrent writes?",
      scratchpad: "# Technical Concurrency Scratchpad\nimport threading\n\nclass ConcurrentLRUCache:\n    def __init__(self, capacity: int):\n        self.capacity = capacity\n        self.lock = threading.RLock()\n        self.cache = {}\n        # TODO: integrate doubly linked list for O(1) eviction",
      sampleVoiceAnswer: "I would use a ConcurrentHashMap or Read-Write locks (shared mutex) combined with atomic compare-and-swap (CAS) operations to minimize thread contention on hot key accesses.",
      followUpQuestion: "That's a sound initial foundation. However, how would your cache handle cache stampede (thundering herd) when a popular key expires simultaneously under 50,000 requests per second? What locking or probabilistic early expiration strategy would you apply?",
      feedbackOutcome: 'Strong Foundation — Needs Concurrency Depth',
      feedbackScore: 78,
      weaknessTopic: 'Concurrency & Caching',
      weaknessDesc: 'Mitigating Cache Stampede under concurrent write load (Mutex vs XFetch algorithm)',
      rubric: [
        { dim: 'Technical Accuracy', score: '8.0 / 10', note: 'Accurate explanation of Read-Write locks and atomic compare-and-swap.' },
        { dim: 'Problem-Solving Depth', score: '7.2 / 10', note: 'Initial design missed cache stampede mitigation until prompted.' },
        { dim: 'Communication Clarity', score: '8.5 / 10', note: 'Structured response pacing with proactive clarification of traffic scales.' },
        { dim: 'Amazon Principles Alignment', score: '8.0 / 10', note: 'Exhibited "Dive Deep" and "Ownership" when handling follow-up probes.' }
      ]
    },
    system_design: {
      roundTitle: 'Scalability & Distributed Trade-offs',
      badge: 'System Design',
      aiGreeting: "Welcome Aakash! For this Amazon SDE-1 System Design round, let's design a high-throughput Distributed URL Shortener (like TinyURL) handling 100 Million daily active requests. How would you design the API, base62 encoding strategy, and caching layers?",
      scratchpad: "=== SYSTEM ARCHITECTURE SCRATCHPAD ===\n1. Requirements: 100M URLs/day, read:write = 10:1\n2. API Endpoints:\n   - POST /api/v1/shorten { longUrl, customAlias } -> { shortUrl }\n   - GET /{shortCode} -> 302 Redirect\n3. Architecture Components:\n   [Client] -> [Load Balancer] -> [API Gateway / Web Nodes]\n                                       |\n                   +-------------------+-------------------+\n                   |                                       |\n            [Redis Cache] (LRU Top 20%)          [Distributed DB Shards]\n                                                (PostgreSQL / DynamoDB)",
      sampleVoiceAnswer: "I would generate a 7-character Base62 string using an auto-incrementing distributed counter (like Snowflake or range-based zookeeper allocations). For reads, I'd place Redis clusters in front of partitioned PostgreSQL shards.",
      followUpQuestion: "Good high-level partitioning. How would you handle hot-key skew when a celebrity tweet creates 200,000 reads/sec on a single URL shortcode? How would you structure local in-memory caching and rate limiting?",
      feedbackOutcome: 'High Scalability Awareness — Deepen Hot-Key Mitigation',
      feedbackScore: 82,
      weaknessTopic: 'System Design: Hot-Key Caching',
      weaknessDesc: 'Handling distributed hot-key skew using local process memory caching and consistent hashing replication',
      rubric: [
        { dim: 'System Scalability', score: '8.4 / 10', note: 'Solid grasp of distributed ID generation (Base62) and storage sizing.' },
        { dim: 'Trade-off Analysis', score: '7.8 / 10', note: 'Identified 301 vs 302 redirect analytics trade-off accurately.' },
        { dim: 'Communication Clarity', score: '8.6 / 10', note: 'Well-structured whiteboard walk-through from requirements to data tier.' },
        { dim: 'High Availability & SLA', score: '8.0 / 10', note: 'Clear understanding of read-replica failovers and multi-AZ deployments.' }
      ]
    },
    behavioral: {
      roundTitle: 'Amazon Leadership Principles (STAR)',
      badge: 'Behavioral STAR',
      aiGreeting: "Welcome Aakash! In this behavioral round, we focus on Amazon's Leadership Principles. Tell me about a time when you encountered a major technical bottleneck or tight deadline, and how you delivered results using the STAR (Situation, Task, Action, Result) framework.",
      scratchpad: "=== STAR FRAMEWORK SCRATCHPAD ===\n[Situation]: Final year distributed project deadline threatened by cloud API quota limits.\n[Task]: Reduce build and test verification latency from 45 mins to under 10 mins.\n[Action]: Implemented Docker layer caching, parallelized test suites, and decoupled CI stages.\n[Result]: Reduced build time by 65%, unblocked team, delivered release 2 days ahead of schedule.\nLeadership Principles: Bias for Action, Deliver Results, Customer Obsession.",
      sampleVoiceAnswer: "In my final year capstone project, our CI build pipeline took 45 minutes due to un-cached container rebuilds, risking our deadline. I took ownership to profile the bottlenecks, implemented multi-stage Docker caching and parallelized unit test execution. We reduced build latency to 8 minutes and delivered the release 2 days ahead of schedule.",
      followUpQuestion: "That demonstrates strong Bias for Action and Ownership. What trade-offs or technical debt did you take on to deliver quickly, and how did you follow up with automated monitoring afterward?",
      feedbackOutcome: 'Exceptional Alignment with Amazon Leadership Principles',
      feedbackScore: 88,
      weaknessTopic: 'Behavioral & Leadership Reflection',
      weaknessDesc: 'Articulating long-term technical debt trade-offs following high-velocity sprints',
      rubric: [
        { dim: 'STAR Structure Precision', score: '8.8 / 10', note: 'Clear demarcations between situation context, task scope, and personal actions.' },
        { dim: 'Customer Obsession & Bias', score: '9.0 / 10', note: 'High initiative demonstrated in removing developer bottlenecks.' },
        { dim: 'Communication Articulation', score: '8.6 / 10', note: 'Quantified results effectively with percentages and time savings.' },
        { dim: 'Reflection & Continuous Growth', score: '8.4 / 10', note: 'Addressed post-mortem learnings and proactive debt mitigation.' }
      ]
    }
  };

  // Assessment Timer Runtime
  let assessmentIntervalId = null;

  function updateAssessmentTimerDisplay() {
    const s = state.assessmentTimerSeconds || 0;
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    state.assessmentTimeRemaining = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  function startAssessmentTimer(totalSeconds) {
    if (assessmentIntervalId) clearInterval(assessmentIntervalId);
    state.assessmentTimerSeconds = totalSeconds;
    updateAssessmentTimerDisplay();
    assessmentIntervalId = setInterval(() => {
      if (state.assessmentTimerSeconds > 0) {
        state.assessmentTimerSeconds--;
        updateAssessmentTimerDisplay();
        const timerEl = document.getElementById('assessment-live-timer-display');
        if (timerEl) {
          timerEl.textContent = `⏱️ ${state.assessmentTimeRemaining}`;
        }
      } else {
        clearInterval(assessmentIntervalId);
        assessmentIntervalId = null;
        submitAssessment(state.activeAssessmentTestId);
      }
    }, 1000);
  }

  function stopAssessmentTimer() {
    if (assessmentIntervalId) {
      clearInterval(assessmentIntervalId);
      assessmentIntervalId = null;
    }
  }

  function submitAssessment(testId) {
    stopAssessmentTimer();
    const bank = assessmentBanksData[testId] || assessmentBanksData['dbms-101'];
    const questions = state.currentAssessmentQuestions || bank.questions;

    let correctCount = 0;
    let missedQuestions = [];

    questions.forEach((q, idx) => {
      if (q.selected !== null && q.selected === q.correct) {
        correctCount++;
      } else {
        missedQuestions.push(q);
        const alreadyLogged = state.errorLog.some(e => e.question === q.question);
        if (!alreadyLogged) {
          state.errorLog.unshift({
            id: `ERR-${Date.now()}-${idx}`,
            topic: bank.topic || 'Diagnostic Assessment',
            question: q.question,
            missedIn: `${bank.title} (${Math.round((correctCount / questions.length) * 100)}%)`,
            status: 'Needs Review',
            options: q.options,
            correct: q.correct,
            hint: q.explanation || 'Review fundamental definitions and edge cases.'
          });
        }
      }
    });

    const totalCount = questions.length;
    const scorePct = Math.round((correctCount / totalCount) * 100);

    state.lastAssessmentResult = {
      testId,
      title: bank.title,
      topic: bank.topic,
      correctCount,
      totalCount,
      scorePct,
      questions: cloneData(questions),
      missedCount: missedQuestions.length
    };

    if (testId === 'apt-101') {
      state.aptitudeMastery.quant = Math.min(100, Math.max(state.aptitudeMastery.quant, scorePct));
      state.aptitudeMastery.logical = Math.min(100, Math.max(state.aptitudeMastery.logical, scorePct + 4));
      state.aptitudeMastery.di = Math.min(100, Math.max(state.aptitudeMastery.di, Math.max(45, scorePct - 4)));
    } else if (testId === 'verbal-101') {
      state.verbalMastery.rc = Math.min(100, Math.max(state.verbalMastery.rc, scorePct));
      state.verbalMastery.grammar = Math.min(100, Math.max(state.verbalMastery.grammar, Math.max(50, scorePct - 2)));
    }

    if (scorePct >= 50) {
      const boost = scorePct >= 75 ? 4 : 2;
      state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + boost);
    }

    triggerToast(`Assessment completed: ${scorePct}% (${correctCount}/${totalCount} Correct). Missed items synced to Smart Revision.`);
    navigate(`/assessment/results/${testId}`);
  }

  // Helper deep cloner
  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  // Global Mock Application State
  const state = {
    currentRoute: '/',
    user: {
      name: 'Aakash Verma',
      email: 'aakash.verma@dtu.ac.in',
      phone: '+91 98765 43210',
      avatar: '',
      linkedin: 'linkedin.com/in/aakash-verma',
      github: 'github.com/aakashverma-dev',
      leetcode: 'leetcode.com/u/aakash_codes',
      role: 'student',
      institution: 'Delhi Technological University (DTU)',
      verificationStatus: 'pending', // 'pending' | 'verified' | 'unsuccessful'
      targetCompany: 'Amazon',
      targetRole: 'Software Development Engineer I (SDE-1)',
      prepTimeline: '60 Days',
      estimatedReadiness: 68,
      streakDays: 4,
      dailyTasksCompleted: 2,
      dailyTasksTotal: 3,
      unreadNotifications: 3,
      verifiedSkills: ['Python', 'Data Structures', 'React.js', 'SQL', 'Algorithms', 'FastAPI'],
      skillGaps: cloneData(companyProfiles['Amazon'].skillGaps)
    },
    currentAtsScore: 78,
    targetRecalibrating: false,
    toastMessage: '',
    reuploadModalOpen: false,
    activeQuickCheckGap: null,
    quickCheckSelectedOption: null,
    quickCheckSubmitted: false,
    activeRetestError: null,
    retestSelectedOption: null,
    retestSubmitted: false,
    showCriticalGapsOnly: false,
    revisionActiveTopic: 'Database Indexing',
    revisionActiveTab: 'cheatsheet', // 'cheatsheet' | 'drills' | 'quiz' | 'errorlog'
    revisionSearchQuery: '',
    drillQuestionIndex: 0,
    drillAnswers: {},
    drillSubmitted: false,
    drillCompleted: false,
    quizActive: false,
    quizTimeLeft: 600,
    quizAnswers: {},
    quizSubmitted: false,
    errorLogFilter: 'all', // 'all' | 'needs_review' | 'mastered'
    onboardingStep: 1, // 1 to 6
    onboardingData: {
      fullName: 'Aakash Verma',
      email: 'aakash.verma@dtu.ac.in',
      password: 'Password@123',
      institution: 'Delhi Technological University (DTU)',
      rollNumber: '2021/CS/104',
      idCardFile: 'dtu_student_id.pdf',
      idCardFileSize: '1.4 MB',
      idCardVerificationState: 'verified', // 'verified' | 'failed' | 'verifying'
      idCardVerificationError: '',
      degree: 'B.Tech / B.E.',
      branch: 'Computer Science (CSE)',
      yearOfStudy: 'Final Year',
      graduationYear: '2025',
      gradingScale: 'cgpa', // 'cgpa' | 'percentage'
      scoreValue: '8.6',
      cgpa: '8.6',
      studiedSubjects: [
        'Data Structures & Algorithms',
        'Database Management (DBMS)',
        'Operating Systems',
        'Computer Networks'
      ],
      certifications: ['AWS Certified Cloud Practitioner', 'Coursera: Deep Learning Specialization'],
      certificatesList: [
        { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', file: 'aws_cert.pdf' },
        { name: 'Deep Learning Specialization', issuer: 'Coursera / DeepLearning.AI', file: '' }
      ],
      careerStage: 'Fresher / Campus Student',
      targetCompany: 'Amazon',
      targetRole: 'Software Engineer (SDE-1)',
      prepTimeline: '60 Days',
      resumeFile: 'Aakash_Verma_Resume.pdf',
      resumeFileSize: '240 KB'
    },
    exploreFilter: 'all', // 'all' | 'tier1' | 'enterprise' | 'startups'
    profileEditActiveTab: 'personal', // 'personal' | 'academics' | 'skills' | 'projects'
    analyzingProgress: 25, // 25 | 50 | 75 | 100
    skillCategories: {
      Languages: ['Python', 'JavaScript', 'C++', 'SQL'],
      Frameworks: ['React.js', 'Node.js / Express', 'FastAPI'],
      Databases: ['PostgreSQL', 'MongoDB'],
      Tools: ['Git', 'Docker', 'AWS (S3/EC2)']
    },
    projects: [
      { id: 'PRJ-1', title: 'Distributed Task Queue', tech: 'Node.js, Redis, MongoDB', summary: 'Designed an asynchronous worker queue handling concurrency, retry loops, and exponential backoff.' },
      { id: 'PRJ-2', title: 'Personalized Preparation Engine', tech: 'React, Python, FastAPI', summary: 'Architected adaptive skill-gap diagnostic comparing candidate resumes against company rubrics.' }
    ],
    roadmapRecalculating: false,
    skillGapsTab: 'all', // 'all' | 'core_cs' | 'dsa' | 'system_design'
    roadmapSprints: cloneData(companyProfiles['Amazon'].sprints),
    activeNextStep: cloneData(companyProfiles['Amazon'].nextBestStep),
    errorLog: [
      {
        id: 'ERR-1',
        topic: 'Database Indexing',
        question: 'Difference between Clustered and Non-clustered Index B+ tree pointers?',
        missedIn: 'Assessment #3',
        status: 'Needs Review',
        options: [
          'Clustered physically sorts data rows on disk; Non-clustered stores row pointers in secondary B+ leaves',
          'Clustered stores only string columns; Non-clustered stores numeric data',
          'Clustered is stored in RAM; Non-clustered is stored in L2 cache',
          'There is no difference in disk organization'
        ],
        correct: 0,
        hint: 'Remember: rows can only be physically sorted once on disk!'
      },
      {
        id: 'ERR-2',
        topic: 'OS Concurrency',
        question: 'Dining Philosophers: Deadlock prevention using resource hierarchy',
        missedIn: 'Mock Interview #1',
        status: 'Needs Review',
        options: [
          'Allow philosophers to eat whenever hungry without synchronization',
          'Impose total order on chopstick IDs and require acquiring lower ID first',
          'Provide only one chopstick per table',
          'Increase number of threads to infinity'
        ],
        correct: 1,
        hint: 'Total order breaks the Circular Wait condition of Coffman.'
      },
      {
        id: 'ERR-3',
        topic: 'Graph Algorithms',
        question: 'Detecting cycles in directed graphs using Tarjan algorithm',
        missedIn: 'Practice Drill #4',
        status: 'Mastered',
        options: [
          'DFS with low-link values and stack',
          'BFS with queue only',
          'Kruskal with disjoint set',
          'Dijkstra with priority queue'
        ],
        correct: 0,
        hint: 'Tarjan uses low-link values on the recursion stack to identify back-edges and SCCs.'
      }
    ],
    // Practice & Assessment State
    dsaProblems: cloneData(dsaProblemsData),
    activeDsaProblemId: 'two-sum',
    dsaUserCode: {},
    dsaSearchQuery: '',
    dsaTopicFilter: 'all', // 'all' | 'Arrays' | 'Trees' | 'Graphs' | 'Dynamic Programming'
    dsaDifficultyFilter: 'all', // 'all' | 'Easy' | 'Medium' | 'Hard'
    dsaPrioritizeWeak: true,
    codeWorkspaceLang: 'python',
    codeOutputConsole: 'Console output will appear here after running test cases...',
    codeHintsOpen: false,
    activeHintIndex: 0,
    aptitudeMastery: { quant: 70, logical: 82, di: 58 },
    verbalMastery: { rc: 75, grammar: 65 },
    activeAssessmentTestId: 'dbms-101',
    assessmentTimeRemaining: '15:00',
    assessmentTimerSeconds: 900,
    activeAssessmentQuestionIndex: 0,
    currentAssessmentQuestions: cloneData(assessmentBanksData['dbms-101'].questions.map(q => ({ ...q, selected: null, markedForReview: false }))),
    lastAssessmentResult: null,
    // Mock Interview State
    interviewRoundType: 'technical', // 'technical' | 'system_design' | 'behavioral'
    interviewMode: 'text', // 'text' | 'voice'
    interviewTurnCount: 1,
    interviewFollowUpActive: false,
    interviewScratchpadCode: interviewRoundData['technical'].scratchpad,
    interviewDialog: [
      {
        sender: 'ai',
        text: interviewRoundData['technical'].aiGreeting
      }
    ],
    // Recommendations State
    recommendationsFilter: 'all', // 'all' | 'critical' | 'quick_wins' | 'interviews'
    // Settings State
    settingsDocPurged: false,
    // Revision Interactive Modal State
    revisionRetestActiveItem: null,
    revisionQuizModalOpen: false,
    // Section 3: Insights & Account State
    analyticsTimeframe: '30d', // '7d' | '30d' | 'all'
    dismissedRecommendations: [],
    purgeModalOpen: false,
    deleteAccountModalOpen: false,
    changePasswordFormOpen: false,
    passwordFormError: '',
    notificationsOpen: false,
    settingsReminders: {
      dailyPractice: true,
      weeklyDigest: true,
      errorAlerts: true
    }
  };

  // Router Helper
  function navigate(route) {
    if (!route.startsWith('/assessment/session')) {
      stopAssessmentTimer();
    }
    state.currentRoute = route;
    window.location.hash = route;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const landingAnchors = ['career', 'features', 'how-it-works', 'future-scope', 'hero', 'problem'];

  window.addEventListener('hashchange', () => {
    const rawHash = window.location.hash.replace('#', '');
    if (landingAnchors.includes(rawHash)) {
      // Landing page section anchor - do not trigger app route changes
      return;
    }
    const hash = rawHash || '/';
    if (hash !== state.currentRoute && !hash.startsWith('section-')) {
      state.currentRoute = hash;
      render();
    }
  });

  // Main Render Root
  const root = document.getElementById('root');

  function render() {
    if (!root) return;

    if (state.currentRoute === '/' || state.currentRoute === '/landing' || landingAnchors.includes(state.currentRoute)) {
      root.innerHTML = renderPublicLandingPage();
      attachLandingEventListeners();
    } else if (state.currentRoute === '/explore') {
      root.innerHTML = renderExplorePage();
      attachExploreEventListeners();
    } else if (state.currentRoute === '/login') {
      root.innerHTML = renderLoginPage();
      attachLoginEventListeners();
    } else if (state.currentRoute === '/forgot-password') {
      root.innerHTML = renderForgotPasswordPage();
      attachForgotPasswordEventListeners();
    } else if (state.currentRoute.startsWith('/onboarding')) {
      root.innerHTML = renderOnboardingPage();
      attachOnboardingEventListeners();
    } else if (state.currentRoute === '/register') {
      state.onboardingStep = 1;
      state.currentRoute = '/onboarding';
      render();
    } else if (state.currentRoute === '/dashboard') {
      root.innerHTML = renderAuthenticatedApp(renderDashboardContent());
      attachAppEventListeners();
    } else if (state.currentRoute === '/revision') {
      root.innerHTML = renderAuthenticatedApp(renderSmartRevisionContent());
      attachAppEventListeners();
      attachRevisionEventListeners();
    } else if (state.currentRoute === '/roadmap') {
      root.innerHTML = renderAuthenticatedApp(renderRoadmapContent());
      attachAppEventListeners();
      attachRoadmapEventListeners();
    } else if (state.currentRoute === '/resume/upload') {
      root.innerHTML = renderAuthenticatedApp(renderResumeUploadContent());
      attachAppEventListeners();
      attachResumeUploadEventListeners();
    } else if (state.currentRoute.startsWith('/resume/analyzing')) {
      root.innerHTML = renderAuthenticatedApp(renderResumeAnalyzingContent());
      attachAppEventListeners();
      attachResumeAnalyzingEventListeners();
    } else if (state.currentRoute.startsWith('/resume/results')) {
      root.innerHTML = renderAuthenticatedApp(renderResumeResultsContent());
      attachAppEventListeners();
      attachResumeResultsEventListeners();
    } else if (state.currentRoute === '/profile') {
      root.innerHTML = renderAuthenticatedApp(renderProfileContent());
      attachAppEventListeners();
      attachProfileEventListeners();
    } else if (state.currentRoute === '/profile/edit') {
      root.innerHTML = renderAuthenticatedApp(renderProfileEditContent());
      attachAppEventListeners();
      attachProfileEditEventListeners();
    } else if (state.currentRoute === '/target') {
      root.innerHTML = renderAuthenticatedApp(renderTargetSelectionContent());
      attachAppEventListeners();
      attachTargetSelectionEventListeners();
    } else if (state.currentRoute === '/skill-gaps') {
      root.innerHTML = renderAuthenticatedApp(renderSkillGapsContent());
      attachAppEventListeners();
      attachSkillGapsEventListeners();
    } else if (state.currentRoute === '/dsa') {
      root.innerHTML = renderAuthenticatedApp(renderDsaLibraryContent());
      attachAppEventListeners();
      attachDsaLibraryEventListeners();
    } else if (state.currentRoute.startsWith('/dsa/')) {
      root.innerHTML = renderAuthenticatedApp(renderCodeWorkspaceContent());
      attachAppEventListeners();
      attachCodeWorkspaceEventListeners();
    } else if (state.currentRoute === '/aptitude') {
      root.innerHTML = renderAuthenticatedApp(renderAptitudeContent());
      attachAppEventListeners();
      attachAptitudeEventListeners();
    } else if (state.currentRoute === '/verbal') {
      root.innerHTML = renderAuthenticatedApp(renderVerbalContent());
      attachAppEventListeners();
      attachVerbalEventListeners();
    } else if (state.currentRoute === '/assessment') {
      root.innerHTML = renderAuthenticatedApp(renderAssessmentHubContent());
      attachAppEventListeners();
      attachAssessmentHubEventListeners();
    } else if (state.currentRoute.startsWith('/assessment/session')) {
      root.innerHTML = renderAuthenticatedApp(renderActiveAssessmentContent());
      attachAppEventListeners();
      attachActiveAssessmentEventListeners();
    } else if (state.currentRoute.startsWith('/assessment/results')) {
      root.innerHTML = renderAuthenticatedApp(renderAssessmentResultsContent());
      attachAppEventListeners();
      attachAssessmentResultsEventListeners();
    } else if (state.currentRoute === '/interview') {
      root.innerHTML = renderAuthenticatedApp(renderInterviewSetupContent());
      attachAppEventListeners();
      attachInterviewSetupEventListeners();
    } else if (state.currentRoute.startsWith('/interview/session')) {
      root.innerHTML = renderAuthenticatedApp(renderActiveInterviewContent());
      attachAppEventListeners();
      attachActiveInterviewEventListeners();
    } else if (state.currentRoute.startsWith('/interview/feedback')) {
      root.innerHTML = renderAuthenticatedApp(renderInterviewFeedbackContent());
      attachAppEventListeners();
      attachInterviewFeedbackEventListeners();
    } else if (state.currentRoute === '/analytics') {
      root.innerHTML = renderAuthenticatedApp(renderAnalyticsContent());
      attachAppEventListeners();
      attachAnalyticsEventListeners();
    } else if (state.currentRoute === '/recommendations') {
      root.innerHTML = renderAuthenticatedApp(renderRecommendationsContent());
      attachAppEventListeners();
      attachRecommendationsEventListeners();
    } else if (state.currentRoute === '/settings') {
      root.innerHTML = renderAuthenticatedApp(renderSettingsContent());
      attachAppEventListeners();
      attachSettingsEventListeners();
    } else if (state.currentRoute === '/campus/admin') {
      root.innerHTML = renderAuthenticatedApp(renderCampusAdminContent());
      attachAppEventListeners();
      attachCampusAdminEventListeners();
    } else if (state.currentRoute === '/partners/talent') {
      root.innerHTML = renderAuthenticatedApp(renderPartnersTalentContent());
      attachAppEventListeners();
      attachPartnersTalentEventListeners();
    } else {
      root.innerHTML = renderAuthenticatedApp(renderDashboardContent());
      attachAppEventListeners();
    }
  }

  // =========================================================================
  // 1. PUBLIC LANDING PAGE (Student-Focused + Single Standard Header)
  // =========================================================================
  function renderPublicLandingPage() {
    return `
      <!-- Single Standard Public Header (No Demo Toolbar) -->
      <header class="site-header">
        <div class="container header-inner">
          <div class="brand-wrap" id="brand-logo-btn">
            <div class="brand-icon">A</div>
            <div>
              <span class="brand-title">AglaStep AI</span>
            </div>
          </div>

          <nav class="nav-links">
            <a href="#career" class="nav-link" id="nav-link-career">Career</a>
            <a href="#features" class="nav-link" id="nav-link-features">Main Features</a>
            <a href="#how-it-works" class="nav-link" id="nav-link-how">How It Works</a>
            <a href="#future-scope" class="nav-link" id="nav-link-future">Future Scope</a>
          </nav>

          <div class="nav-actions">
            <button class="btn btn-ghost" id="nav-login-btn">Login</button>
            <button class="btn btn-primary" id="nav-get-started-btn">Get Started</button>
          </div>
        </div>
      </header>

      <main>
        <!-- Section 1: Hero Section -->
        <section class="hero-section" id="hero">
          <div class="container">
            <div class="hero-tagline-badge">
              <span class="badge badge-teal">Student & Fresher Career Launchpad</span>
              <span style="font-size:0.875rem; font-weight:600; color:var(--text-navy);">Your Personalized Path to Getting Hired.</span>
            </div>
            <h1 class="hero-title">
              Target Your Dream Role with <span class="highlight">Adaptive Precision</span>
            </h1>
            <p class="hero-subtitle">
              AglaStep AI bridges candidate skills with company expectations through resume intelligence, personalized roadmaps, adaptive mock interviews, and high-yield smart revision.
            </p>
            <div class="hero-cta-group">
              <button class="btn btn-primary btn-lg" id="hero-start-btn">Start Free Student Onboarding →</button>
              <button class="btn btn-secondary btn-lg" id="hero-demo-btn">Explore Student Dashboard Demo</button>
            </div>
            <div class="hero-stats">
              <div class="stat-item">
                <div class="stat-number">4 Core Modules</div>
                <div class="stat-label">Resume, Prep, Mocks & Revision</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">30+ Target Roles</div>
                <div class="stat-label">Product, IT & Startup Benchmarks</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">100% Personalized</div>
                <div class="stat-label">Tailored to Your Skill Gaps</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">Zero Govt IDs</div>
                <div class="stat-label">College ID Verification Only</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 2: Problem Statement -->
        <section class="section-problem" id="career">
          <div class="container">
            <div class="section-header">
              <div class="section-tag">The Campus-to-Career Gap</div>
              <h2 class="section-title">Generic Practice Leaves Critical Skill Gaps</h2>
              <p class="section-desc">Students often practice hundreds of unstructured questions without knowing what specific recruiters test, leaving massive unaddressed weaknesses.</p>
            </div>
            <div class="problem-grid">
              <div class="problem-card">
                <h3>Vague Resume Feedback</h3>
                <p>Standard checkers only match basic keywords without evaluating project depth or target role expectations.</p>
              </div>
              <div class="problem-card">
                <h3>One-Size-Fits-All Preparation</h3>
                <p>Static curricula ignore individual strengths, forcing candidates into redundant topics or premature high-level design.</p>
              </div>
              <div class="problem-card">
                <h3>Unorganized Pre-Interview Revision</h3>
                <p>Students enter high-stakes interviews with scattered notes, unable to quickly retest their past mistake patterns.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 3: Main Features -->
        <section class="section-pillars" id="features">
          <div class="container">
            <div class="section-header">
              <div class="section-tag">Core Preparation Modules</div>
              <h2 class="section-title">Main Features</h2>
              <p class="section-desc">Everything college students need to prepare for top placement drives and job interviews.</p>
            </div>
            <div class="pillars-grid">
              <!-- Feature 1 -->
              <div class="pillar-card">
                <span class="pillar-num">FEATURE 01</span>
                <div class="pillar-icon-box" style="background-color: var(--bg-mint); color: var(--color-teal);">📄</div>
                <h3 class="pillar-title">Resume Intelligence</h3>
                <p class="pillar-desc">Upload your college resume to instantly extract your technical skills, check ATS formatting, and identify what key topics your target company expects.</p>
                <ul class="pillar-features-list">
                  <li>Automatic skill extraction</li>
                  <li>Target company ATS score</li>
                  <li>Project quality feedback</li>
                </ul>
                <button class="btn btn-secondary btn-sm" id="pillar-1-btn">Explore Resume Checker →</button>
              </div>

              <!-- Feature 2 -->
              <div class="pillar-card">
                <span class="pillar-num">FEATURE 02</span>
                <div class="pillar-icon-box" style="background-color: var(--color-gold-light); color: #8C6A0A;">🧭</div>
                <h3 class="pillar-title">Personalized Preparation</h3>
                <p class="pillar-desc">Get a step-by-step weekly preparation plan based on your verified skills and identified gaps for your target job role.</p>
                <ul class="pillar-features-list">
                  <li>Clear skill-gap breakdown</li>
                  <li>Weekly study milestones</li>
                  <li>Daily recommended next step</li>
                </ul>
                <button class="btn btn-secondary btn-sm" id="pillar-2-btn">Explore Study Roadmap →</button>
              </div>

              <!-- Feature 3 -->
              <div class="pillar-card">
                <span class="pillar-num">FEATURE 03</span>
                <div class="pillar-icon-box" style="background-color: var(--color-coral-light); color: var(--color-coral);">🎙️</div>
                <h3 class="pillar-title">Mock Interviews</h3>
                <p class="pillar-desc">Practice realistic company technical and HR interview rounds with friendly AI conversational follow-ups and detailed feedback.</p>
                <ul class="pillar-features-list">
                  <li>Coding & CS rounds</li>
                  <li>Realistic company questions</li>
                  <li>Helpful scoring & tips</li>
                </ul>
                <button class="btn btn-secondary btn-sm" id="pillar-3-btn">Explore Mock Interviews →</button>
              </div>

              <!-- Feature 4 -->
              <div class="pillar-card">
                <span class="pillar-num">FEATURE 04</span>
                <div class="pillar-icon-box" style="background-color: rgba(22, 140, 131, 0.15); color: var(--color-teal);">⚡</div>
                <h3 class="pillar-title">Smart Revision</h3>
                <p class="pillar-desc">Revise important formulas, solve 5-minute practice drills on any topic, and re-test past mistakes from your personal error log.</p>
                <ul class="pillar-features-list">
                  <li>Concise concept cheat sheets</li>
                  <li>5-minute quick practice drills</li>
                  <li>Automatic mistake tracker</li>
                </ul>
                <button class="btn btn-secondary btn-sm" id="pillar-4-btn">Explore Smart Revision →</button>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 4: How AglaStep AI Works (5 Steps) -->
        <section class="section-how-it-works" id="how-it-works">
          <div class="container">
            <div class="section-header">
              <div class="section-tag">Simple 5-Step Process</div>
              <h2 class="section-title">How It Works</h2>
              <p class="section-desc">A guided preparation path from your first resume upload to final placement offer.</p>
            </div>
            <div class="steps-timeline">
              <div class="step-card">
                <div class="step-badge">1</div>
                <h4 class="step-title">Upload Resume</h4>
                <p class="step-desc">Upload your college resume and student details to extract your current skills.</p>
              </div>
              <div class="step-card">
                <div class="step-badge">2</div>
                <h4 class="step-title">Pick Target Role</h4>
                <p class="step-desc">Select your target company (like Amazon or TCS) to compare against requirements.</p>
              </div>
              <div class="step-card">
                <div class="step-badge">3</div>
                <h4 class="step-title">Follow Your Plan</h4>
                <p class="step-desc">Receive a personalized milestone roadmap focusing on your biggest skill gaps.</p>
              </div>
              <div class="step-card">
                <div class="step-badge">4</div>
                <h4 class="step-title">Practice & Test</h4>
                <p class="step-desc">Solve coding questions, take timed assessments, and rehearse mock interviews.</p>
              </div>
              <div class="step-card">
                <div class="step-badge">5</div>
                <h4 class="step-title">Revise Mistakes</h4>
                <p class="step-desc">Use Smart Revision to turn errors into strengths and boost your readiness.</p>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 5: Student MVP Focus Banner -->
        <section class="section-student-mvp">
          <div class="container">
            <div class="mvp-banner-box">
              <div class="mvp-banner-content">
                <span class="badge badge-gold badge-gold-contrast" style="margin-bottom:12px;">Student Edition Live</span>
                <h3>Built for Students, Freshers & Early Job Seekers</h3>
                <p>Start preparing with 6-stage verification, instant resume parsing, adaptive roadmaps, and independent Smart Revision.</p>
              </div>
              <div>
                <button class="btn btn-primary btn-lg" id="banner-register-btn" style="background-color: #FFFFFF; color: var(--color-teal);">
                  Start Free Student Access →
                </button>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 6: Future Scope (Campus & Hiring Partners) -->
        <section class="section-future-scope" id="future-scope">
          <div class="container">
            <div class="section-header" style="margin-bottom:32px;">
              <div class="section-tag" style="color:var(--text-muted);">Future Scope · Planned Capabilities</div>
              <h2 class="section-title" style="font-size:1.85rem;">Future Scope: Campuses & Hiring Partners</h2>
              <p class="section-desc">Planned additions connecting verified students with college placement cells and corporate recruiters.</p>
            </div>
            <div class="vision-grid">
              <div class="vision-card">
                <span class="vision-badge">Future Scope · Campuses</span>
                <h3>For College Placement Cells (TPOs)</h3>
                <p>Planned dashboard for Training & Placement Officers to track batch readiness and simulate recruitment drives.</p>
                <ul class="vision-items">
                  <li>📊 Cohort Placement Readiness Heatmaps</li>
                  <li>🎯 Simulated Campus Placement Drives</li>
                  <li>📋 Student Eligibility & Verification Filters</li>
                  <li>📈 Department & Branch Performance Analytics</li>
                </ul>
              </div>

              <div class="vision-card">
                <span class="vision-badge">Future Scope · Hiring Partners</span>
                <h3>For Corporate Hiring Partners</h3>
                <p>Direct bridge between candidate competencies and corporate hiring managers seeking job-ready talent.</p>
                <ul class="vision-items">
                  <li>🤝 Verified Student Skill Passports</li>
                  <li>🏢 Company-Specific Pre-Screening Benchmarks</li>
                  <li>🌐 Senior Industry Mentor Network</li>
                  <li>⚡ Fast-Track Interviews for Ready Candidates</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <!-- Section 7: Simple Footer -->
        <footer class="site-footer">
          <div class="container">
            <div class="footer-top">
              <div class="footer-brand">
                <h4>AglaStep AI</h4>
                <p style="max-width:320px; font-size:0.875rem;">Your Personalized Path to Getting Hired. AI-driven career and interview intelligence.</p>
              </div>
              <div class="footer-links">
                <div class="footer-col">
                  <h5>Main Features</h5>
                  <ul>
                    <li><a href="#features">Resume Intelligence</a></li>
                    <li><a href="#features">Personalized Preparation</a></li>
                    <li><a href="#features">Mock Interviews</a></li>
                    <li><a href="#features">Smart Revision Hub</a></li>
                  </ul>
                </div>
                <div class="footer-col">
                  <h5>Solutions</h5>
                  <ul>
                    <li><a href="#hero">Students & Job Seekers</a></li>
                    <li><a href="#future-scope">Colleges & TPOs (Future Scope)</a></li>
                    <li><a href="#future-scope">Hiring Partners (Future Scope)</a></li>
                  </ul>
                </div>
                <div class="footer-col">
                  <h5>Privacy & Security</h5>
                  <ul>
                    <li><a href="javascript:void(0);">No Government ID Policy (No Aadhaar/PAN)</a></li>
                    <li><a href="javascript:void(0);">Institutional Enrollment Verification</a></li>
                    <li><a href="javascript:void(0);">User Document Deletion Action in Settings</a></li>
                  </ul>
                </div>
              </div>
            </div>
            <div class="footer-bottom">
              © 2026 AglaStep AI. All rights reserved. Interactive Wireframe Prototype.
            </div>
          </div>
        </footer>
      </main>
    `;
  }

  function attachLandingEventListeners() {
    const scrollSection = (e, id) => {
      e.preventDefault();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, null, '#' + id);
      }
    };

    document.getElementById('nav-link-career')?.addEventListener('click', (e) => scrollSection(e, 'career'));
    document.getElementById('nav-link-features')?.addEventListener('click', (e) => scrollSection(e, 'features'));
    document.getElementById('nav-link-how')?.addEventListener('click', (e) => scrollSection(e, 'how-it-works'));
    document.getElementById('nav-link-future')?.addEventListener('click', (e) => scrollSection(e, 'future-scope'));

    document.getElementById('brand-logo-btn')?.addEventListener('click', () => navigate('/'));
    document.getElementById('nav-login-btn')?.addEventListener('click', () => navigate('/login'));
    document.getElementById('nav-get-started-btn')?.addEventListener('click', () => {
      state.onboardingStep = 1;
      navigate('/onboarding');
    });
    document.getElementById('hero-start-btn')?.addEventListener('click', () => {
      state.onboardingStep = 1;
      navigate('/onboarding');
    });
    document.getElementById('hero-demo-btn')?.addEventListener('click', () => navigate('/dashboard'));
    document.getElementById('banner-register-btn')?.addEventListener('click', () => {
      state.onboardingStep = 1;
      navigate('/onboarding');
    });

    document.getElementById('pillar-1-btn')?.addEventListener('click', () => navigate('/resume/upload'));
    document.getElementById('pillar-2-btn')?.addEventListener('click', () => navigate('/roadmap'));
    document.getElementById('pillar-3-btn')?.addEventListener('click', () => navigate('/interview'));
    document.getElementById('pillar-4-btn')?.addEventListener('click', () => navigate('/revision'));
  }

  // =========================================================================
  // 1B. ROLE & COMPANY EXPLORER (SCR-A02) & FORGOT PASSWORD (SCR-B03)
  // =========================================================================
  function renderExplorePage() {
    const roles = [
      {
        id: 'sde1',
        title: 'Software Development Engineer I (SDE-1)',
        category: 'tier1',
        companies: 'Amazon, Microsoft, Google',
        experience: 'Fresher / 0-1 Yrs',
        description: 'Focuses on Data Structures, Algorithms, System Concurrency basics, and object-oriented project architecture.',
        competencies: ['DSA (Trees, Graphs, DP)', 'DBMS Indexing', 'OS & Concurrency', 'Behavioral Leadership']
      },
      {
        id: 'fullstack',
        title: 'Full Stack Web Developer',
        category: 'startups',
        companies: 'Swiggy, Razorpay, High-Growth Tech',
        experience: 'Fresher - 2 Yrs',
        description: 'End-to-end web architectures, REST API optimization, state management, and real-time database transactions.',
        competencies: ['React / Modern Frontend', 'Node.js & Express', 'PostgreSQL / Mongo', 'API & Auth Design']
      },
      {
        id: 'enterprise_dev',
        title: 'Enterprise Java / Backend Engineer',
        category: 'enterprise',
        companies: 'TCS Digital, Infosys, Cognizant, Wipro',
        experience: 'Campus Drive / Fresher',
        description: 'Core CS fundamentals, quantitative screening clearance, OOP concepts, Spring Boot, and enterprise SQL.',
        competencies: ['Aptitude & Logical Reasoning', 'Core Java / C++', 'Relational Database Queries', 'System Architecture Fundamentals']
      },
      {
        id: 'data_engineer',
        title: 'Associate Data Engineer',
        category: 'startups',
        companies: 'Flipkart, Zomato, Analytics Firms',
        experience: '0-2 Yrs',
        description: 'ETL pipelines, analytical SQL, distributed data storage, and Python data manipulation.',
        competencies: ['Advanced SQL & Windowing', 'Python & Pandas', 'Data Modeling (Star Schema)', 'Cloud Storage Foundations']
      }
    ];

    const filteredRoles = state.exploreFilter === 'all' 
      ? roles 
      : roles.filter(r => r.category === state.exploreFilter);

    return `
      <div class="onboarding-page">
        <header class="onboarding-header">
          <div class="container" style="display:flex; justify-content:space-between; align-items:center;">
            <div class="brand-wrap" id="explore-brand-btn" style="cursor:pointer;">
              <div class="brand-icon">A</div>
              <div>
                <span class="brand-title">AglaStep AI</span>
                <span style="font-size:0.75rem; color:var(--text-muted); margin-left:8px;">Target Role & Company Directory</span>
              </div>
            </div>
            <div style="display:flex; gap:12px;">
              <button class="btn btn-ghost btn-sm" id="explore-home-btn">← Back to Home</button>
              <button class="btn btn-primary btn-sm" id="explore-signup-btn">Get Started</button>
            </div>
          </div>
        </header>

        <main class="container" style="padding:40px 24px; max-width:1140px;">
          <div style="text-align:center; max-width:720px; margin:0 auto 36px;">
            <span class="badge badge-teal" style="margin-bottom:8px;">Public Role Explorer · SCR-A02</span>
            <h2>Explore Supported Roles & Hiring Rubrics</h2>
            <p style="color:var(--text-muted); font-size:1rem; margin-top:6px;">
              Benchmark your skills against company-specific evaluation matrices for campus drives and off-campus tech roles.
            </p>
          </div>

          <!-- Tier Filter Chips -->
          <div style="display:flex; justify-content:center; gap:12px; margin-bottom:32px; flex-wrap:wrap;">
            <button class="btn ${state.exploreFilter === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm explore-filter-btn" data-filter="all">All Roles</button>
            <button class="btn ${state.exploreFilter === 'tier1' ? 'btn-primary' : 'btn-secondary'} btn-sm explore-filter-btn" data-filter="tier1">Tier-1 Product Tech</button>
            <button class="btn ${state.exploreFilter === 'enterprise' ? 'btn-primary' : 'btn-secondary'} btn-sm explore-filter-btn" data-filter="enterprise">Enterprise IT Drives (TCS/Infosys)</button>
            <button class="btn ${state.exploreFilter === 'startups' ? 'btn-primary' : 'btn-secondary'} btn-sm explore-filter-btn" data-filter="startups">High-Growth Startups</button>
          </div>

          <!-- Role Cards Grid -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:24px;">
            ${filteredRoles.map(role => `
              <div class="card" style="display:flex; flex-direction:column; justify-content:space-between; border-top:4px solid var(--color-teal);">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
                    <span class="badge badge-navy">${role.experience}</span>
                    <span class="badge badge-mint">${role.companies}</span>
                  </div>
                  <h3 style="font-size:1.25rem; margin-bottom:8px;">${role.title}</h3>
                  <p style="font-size:0.875rem; color:var(--text-muted); line-height:1.5; margin-bottom:16px;">
                    ${role.description}
                  </p>
                  <div style="margin-bottom:20px;">
                    <div style="font-size:0.75rem; font-weight:700; text-transform:uppercase; color:var(--text-navy); margin-bottom:8px;">Key Benchmarked Competencies:</div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                      ${role.competencies.map(c => `<span class="badge badge-teal" style="font-size:0.7rem; text-transform:none;">${c}</span>`).join('')}
                    </div>
                  </div>
                </div>
                <button class="btn btn-primary btn-block select-role-target-btn" data-role="${role.title}" data-company="${role.companies.split(',')[0]}">
                  Target This Role & Calibrate →
                </button>
              </div>
            `).join('')}
          </div>
        </main>
      </div>
    `;
  }

  function attachExploreEventListeners() {
    document.getElementById('explore-brand-btn')?.addEventListener('click', () => navigate('/'));
    document.getElementById('explore-home-btn')?.addEventListener('click', () => navigate('/'));
    document.getElementById('explore-signup-btn')?.addEventListener('click', () => {
      state.onboardingStep = 1;
      navigate('/onboarding');
    });

    document.querySelectorAll('.explore-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.exploreFilter = btn.getAttribute('data-filter');
        render();
      });
    });

    document.querySelectorAll('.select-role-target-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const role = btn.getAttribute('data-role');
        const company = btn.getAttribute('data-company');
        state.user.targetRole = role;
        state.user.targetCompany = company;
        navigate('/target');
      });
    });
  }

  function renderForgotPasswordPage() {
    return `
      <div class="onboarding-page">
        <header class="onboarding-header">
          <div class="container" style="display:flex; justify-content:space-between; align-items:center;">
            <div class="brand-wrap" id="forgot-brand-btn" style="cursor:pointer;">
              <div class="brand-icon">A</div>
              <span class="brand-title">AglaStep AI</span>
            </div>
            <button class="btn btn-ghost btn-sm" id="forgot-login-btn">← Back to Login</button>
          </div>
        </header>

        <div class="onboarding-body">
          <div class="onboarding-card" style="max-width:440px;">
            <div style="text-align:center; margin-bottom:28px;">
              <span class="badge badge-coral" style="margin-bottom:8px;">Account Recovery · SCR-B03</span>
              <h2>Reset Your Password</h2>
              <p style="color:var(--text-muted); font-size:0.9rem;">
                Enter your registered student email address to receive password reset instructions.
              </p>
            </div>

            <div id="forgot-feedback-alert" style="display:none; background-color:var(--bg-mint); border:1px solid var(--border-mint); padding:14px; border-radius:var(--radius-md); margin-bottom:20px; font-size:0.875rem; color:var(--text-navy);">
              <strong>✓ Reset link sent!</strong> If an account is associated with this email, you will receive instructions within 2 minutes.
            </div>

            <form id="forgot-password-form">
              <div class="form-group">
                <label class="form-label">Registered Student Email</label>
                <input type="email" class="form-input" id="forgot-email" value="${state.user.email}" required>
              </div>
              <button type="submit" class="btn btn-primary btn-block btn-lg" style="margin-top:10px;">Send Reset Link →</button>
            </form>
            <div style="text-align:center; margin-top:20px; font-size:0.875rem;">
              Remember your password? <a href="javascript:void(0);" id="forgot-back-link" style="font-weight:600;">Sign in here</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachForgotPasswordEventListeners() {
    document.getElementById('forgot-brand-btn')?.addEventListener('click', () => navigate('/'));
    document.getElementById('forgot-login-btn')?.addEventListener('click', () => navigate('/login'));
    document.getElementById('forgot-back-link')?.addEventListener('click', () => navigate('/login'));

    document.getElementById('forgot-password-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const alertBox = document.getElementById('forgot-feedback-alert');
      if (alertBox) {
        alertBox.style.display = 'block';
      }
    });
  }

  // =========================================================================
  // 2. CANDIDATE LOGIN PAGE (SCR-B01)
  // =========================================================================
  function renderLoginPage() {
    return `
      <div class="onboarding-page">
        <header class="onboarding-header">
          <div class="container" style="display:flex; justify-content:space-between; align-items:center;">
            <div class="brand-wrap" id="login-brand-btn" style="cursor:pointer;">
              <div class="brand-icon">A</div>
              <span class="brand-title">AglaStep AI</span>
            </div>
            <button class="btn btn-ghost btn-sm" id="login-back-home-btn">← Back to Home</button>
          </div>
        </header>
        <div class="onboarding-body">
          <div class="onboarding-card" style="max-width:440px;">
            <div style="text-align:center; margin-bottom:28px;">
              <span class="badge badge-teal" style="margin-bottom:8px;">Student Access</span>
              <h2>Sign In to AglaStep AI</h2>
              <p style="color:var(--text-muted); font-size:0.9rem;">Continue your personalized preparation</p>
            </div>
            <form id="login-form">
              <div class="form-group">
                <label class="form-label">College or Personal Email</label>
                <input type="email" class="form-input" id="login-email" value="${state.user.email}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Password</label>
                <input type="password" class="form-input" value="••••••••••••" required>
              </div>
              <button type="submit" class="btn btn-primary btn-block btn-lg" style="margin-top:10px;">Sign In to Dashboard →</button>
            </form>
            <div style="text-align:center; margin-top:20px; font-size:0.875rem;">
              <div style="margin-bottom:6px;">
                <a href="javascript:void(0);" id="goto-forgot-link" style="color:var(--text-muted); font-size:0.8125rem;">Forgot password?</a>
              </div>
              Don't have an account? <a href="javascript:void(0);" id="goto-register-link" style="font-weight:600;">Register as Student</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachLoginEventListeners() {
    document.getElementById('login-brand-btn')?.addEventListener('click', () => navigate('/'));
    document.getElementById('login-back-home-btn')?.addEventListener('click', () => navigate('/'));
    document.getElementById('goto-forgot-link')?.addEventListener('click', () => navigate('/forgot-password'));
    document.getElementById('goto-register-link')?.addEventListener('click', () => {
      state.onboardingStep = 1;
      navigate('/onboarding');
    });
    document.getElementById('login-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      navigate('/dashboard');
    });
  }

  // =========================================================================
  // 3. MULTI-STEP STUDENT ONBOARDING (6 STAGES WITH 3 VERIFICATION STATES)
  // =========================================================================
  function renderOnboardingPage() {
    const step = state.onboardingStep;

    return `
      <div class="onboarding-page">
        <header class="onboarding-header">
          <div class="container" style="display:flex; justify-content:space-between; align-items:center;">
            <div class="brand-wrap" id="onboard-brand-btn" style="cursor:pointer;">
              <div class="brand-icon">A</div>
              <div>
                <span class="brand-title">AglaStep AI</span>
              </div>
            </div>
            <button class="btn btn-ghost btn-sm" id="onboard-exit-btn">← Back to Home</button>
          </div>
        </header>

        <div class="onboarding-body">
          <div class="onboarding-card">
            <!-- Stepper Progress Bar (6 Stages) -->
            <div class="stepper">
              <div class="stepper-node ${step === 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}" data-step="1">
                <div class="stepper-circle">${step > 1 ? '✓' : '1'}</div>
                <span class="stepper-label">Account</span>
              </div>
              <div class="stepper-node ${step === 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}" data-step="2">
                <div class="stepper-circle">${step > 2 ? '✓' : '2'}</div>
                <span class="stepper-label">Verify</span>
              </div>
              <div class="stepper-node ${step === 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}" data-step="3">
                <div class="stepper-circle">${step > 3 ? '✓' : '3'}</div>
                <span class="stepper-label">Academics</span>
              </div>
              <div class="stepper-node ${step === 4 ? 'active' : ''} ${step > 4 ? 'completed' : ''}" data-step="4">
                <div class="stepper-circle">${step > 4 ? '✓' : '4'}</div>
                <span class="stepper-label">Certs</span>
              </div>
              <div class="stepper-node ${step === 5 ? 'active' : ''} ${step > 5 ? 'completed' : ''}" data-step="5">
                <div class="stepper-circle">${step > 5 ? '✓' : '5'}</div>
                <span class="stepper-label">Target</span>
              </div>
              <div class="stepper-node ${step === 6 ? 'active' : ''} ${step > 6 ? 'completed' : ''}" data-step="6">
                <div class="stepper-circle">${step > 6 ? '✓' : '6'}</div>
                <span class="stepper-label">Resume</span>
              </div>
            </div>

            ${renderOnboardingStepContent(step)}
          </div>
        </div>
      </div>
    `;
  }

  function validateAcademicScore(val, scale) {
    if (!val || val.trim() === '') return { valid: true, error: null };
    const trimmed = val.trim();
    // Strictly numeric format: 1 or more digits, optional single decimal point followed by 1 or 2 digits only
    const formatRegex = /^\d+(\.\d{1,2})?$/;
    if (!formatRegex.test(trimmed)) {
      return {
        valid: false,
        error: scale === 'cgpa'
          ? 'CGPA must be a valid number with at most 2 decimal places (e.g. 8.4 or 8.75).'
          : 'Percentage must be a valid number with at most 2 decimal places (e.g. 82.5 or 91.25).'
      };
    }
    const num = parseFloat(trimmed);
    if (isNaN(num)) {
      return { valid: false, error: 'Please enter a valid numeric value.' };
    }
    if (scale === 'cgpa') {
      if (num < 0.1 || num > 10.0) {
        return { valid: false, error: 'CGPA must be between 0.1 and 10.0.' };
      }
    } else {
      if (num < 0.1 || num > 100.0) {
        return { valid: false, error: 'Percentage must be between 0.1% and 100.0%.' };
      }
    }
    return { valid: true, error: null };
  }

  function getBenchmarkText(company, role) {
    const c = company || 'Amazon';
    const r = role || 'Software Engineer (SDE-1)';
    if (c.includes('Amazon')) {
      return `Amazon SDE-1 focus: Data Structures & Algorithms (Trees, Graphs, DP), Core CS (DBMS Indexing & OS Concurrency), and Amazon's 16 Leadership Principles.`;
    } else if (c.includes('Google')) {
      return `Google SDE-1 focus: Advanced Algorithmic Thinking, Graph Theory, System Complexity, and clean modular code under time constraints.`;
    } else if (c.includes('Microsoft')) {
      return `Microsoft SDE-1 focus: Practical Problem-Solving, Object-Oriented System Design, Data Structures, and Azure/Cloud architecture fundamentals.`;
    } else if (c.includes('TCS')) {
      return `TCS Digital / Prime focus: Advanced Quantitative Aptitude, Hands-on Coding (DSA arrays/strings), and Core Computer Science fundamentals.`;
    } else if (c.includes('Infosys') || c.includes('Cognizant')) {
      return `Infosys / Cognizant focus: Logical Reasoning & Numerical Ability, Pseudo-code analysis, and fundamental Programming Language proficiency.`;
    } else {
      return `High-Growth Startups focus: Full-Stack problem solving, practical framework depth (React/Node/Python), fast prototyping, and REST/GraphQL API design.`;
    }
  }

  function renderOnboardingStepContent(step) {
    if (step === 1) {
      return `
        <div>
          <span class="badge badge-teal" style="margin-bottom:8px;">Step 1 of 6 · Account Setup</span>
          <h2>Create Your Student Account</h2>
          <p style="color:var(--text-muted); margin-bottom:24px;">Enter your basic details to set up your personalized placement preparation profile.</p>

          <form id="onboard-step1-form">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" class="form-input" id="ob-name" value="${state.onboardingData.fullName || ''}" placeholder="e.g. Aakash Verma" required>
            </div>
            <div class="form-group">
              <label class="form-label">Email Address (College or Personal)</label>
              <input type="email" class="form-input" id="ob-email" value="${state.onboardingData.email || ''}" placeholder="you@college.edu or personal@gmail.com" required>
              <div class="form-helper">College emails (.edu / .ac.in) or personal email addresses are both welcome.</div>
            </div>
            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" class="form-input" id="ob-password" value="${state.onboardingData.password || ''}" placeholder="Create a secure password" required>
              <div id="ob-password-hint" style="margin-top:6px; font-size:0.8125rem; color:var(--text-muted); display:flex; align-items:center; gap:6px;">
                <span>🔒</span>
                <span>Must be at least 8 characters with at least one number or symbol.</span>
              </div>
            </div>
            <div style="display:flex; justify-content:flex-end; margin-top:28px;">
              <button type="submit" class="btn btn-primary btn-lg" id="ob-step1-submit">Save & Continue →</button>
            </div>
          </form>
        </div>
      `;
    }

    if (step === 2) {
      const hasId = !!state.onboardingData.idCardFile;
      const vState = state.onboardingData.idCardVerificationState || 'verified';

      return `
        <div>
          <span class="badge badge-coral" style="margin-bottom:8px;">Step 2 of 6 · Student Verification</span>
          <h2>Confirm You Are a College Student</h2>
          <p style="color:var(--text-muted); margin-bottom:20px;">Upload proof of college enrollment to access verified company preparation and mock interview drives.</p>

          <!-- Explicit Privacy Notice -->
          <div class="privacy-notice-box">
            <span style="font-size:1.4rem;">🔒</span>
            <div>
              <strong>Student Privacy Guarantee:</strong>
              We only ask for institutional enrollment proof (College ID Card or Bonafide certificate). We <u>NEVER</u> request government IDs like Aadhaar, PAN, or Passport. You can permanently delete your uploaded document anytime in Settings.
            </div>
          </div>

          <form id="onboard-step2-form">
            <div class="form-group">
              <label class="form-label">College or University Name</label>
              <input type="text" class="form-input" id="ob-college" value="${state.onboardingData.institution || ''}" placeholder="e.g. Delhi Technological University" required>
            </div>
            <div class="form-group">
              <label class="form-label">Roll Number or Student ID</label>
              <input type="text" class="form-input" id="ob-roll" value="${state.onboardingData.rollNumber || ''}" placeholder="e.g. 2021/CS/104" required>
            </div>

            <div class="form-group">
              <label class="form-label">Upload College ID Card (PDF, JPG, or PNG)</label>
              <input type="file" id="ob-id-file-input" accept=".pdf,.jpg,.jpeg,.png" style="display:none;">

              ${vState === 'verifying' ? `
                <div style="background:var(--bg-mint-light); border:1.5px dashed var(--color-teal); border-radius:var(--radius-md); padding:24px; text-align:center; margin-bottom:8px;">
                  <div style="display:inline-block; width:26px; height:26px; border:3px solid var(--border-mint); border-top-color:var(--color-teal); border-radius:50%; animation:spin 0.8s linear infinite; margin-bottom:8px;"></div>
                  <div style="font-weight:700; color:var(--text-navy); font-size:0.95rem;">Verifying institutional document details...</div>
                  <div style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">Checking college seal, enrollment roll number, and academic validity</div>
                </div>
              ` : (vState === 'failed' ? `
                <div style="background:var(--color-coral-light); border:1.5px solid var(--color-coral); border-radius:var(--radius-md); padding:16px 20px; margin-bottom:8px;">
                  <div style="display:flex; align-items:flex-start; gap:12px;">
                    <span style="font-size:1.6rem; color:var(--color-coral); line-height:1;">⚠️</span>
                    <div style="flex-grow:1;">
                      <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px; flex-wrap:wrap;">
                        <strong style="color:var(--text-navy); font-size:0.95rem;">Document Verification Failed</strong>
                        <span class="badge badge-coral" style="font-size:0.75rem;">✕ Document Not Verified</span>
                      </div>
                      <p style="font-size:0.875rem; color:var(--text-body); margin:0 0 12px 0;">
                        ${state.onboardingData.idCardVerificationError || 'Please re-upload a clear, original college ID card. Enrollment details or photo could not be verified.'}
                      </p>
                      <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                        <button type="button" class="btn btn-secondary btn-sm" id="ob-reupload-id-btn" style="border-color:var(--color-coral); color:var(--color-coral); font-weight:600;">
                          🔄 Re-upload Document
                        </button>
                        <span style="font-size:0.8rem; color:var(--text-muted);">Current file: ${state.onboardingData.idCardFile}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ` : (hasId ? `
                <div class="file-preview-card" id="id-file-preview">
                  <div style="display:flex; align-items:center; gap:12px;">
                    <span style="font-size:2rem;">🪪</span>
                    <div>
                      <div style="font-weight:700; color:var(--text-navy); font-size:0.95rem;">${state.onboardingData.idCardFile}</div>
                      <div style="font-size:0.75rem; color:var(--text-muted);">${state.onboardingData.idCardFileSize || '1.4 MB'} · College ID Document</div>
                      <span class="badge badge-teal" style="font-size:0.75rem; margin-top:4px;">✓ Document Verified</span>
                    </div>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" id="ob-remove-id-btn">Remove / Change File</button>
                </div>
              ` : `
                <div class="dropzone-box" id="id-dropzone">
                  <div style="font-size:2.2rem; margin-bottom:8px;">🪪</div>
                  <div style="font-weight:700; color:var(--text-navy); font-size:1rem;">Click or Drag to Upload College ID</div>
                  <div style="font-size:0.8125rem; color:var(--text-muted); margin-top:4px;">Supports PDF, JPG, or PNG · Max 5MB</div>
                  <div style="margin-top:12px;">
                    <span class="btn btn-secondary btn-sm">Select Document</span>
                  </div>
                </div>
              `))}

              <div style="margin-top:10px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <span style="font-size:0.75rem; color:var(--text-muted);">Encrypted institutional verification storage</span>
                <div style="display:flex; gap:12px; align-items:center;">
                  <a href="javascript:void(0);" id="ob-sample-id-btn" style="font-size:0.8125rem; color:var(--color-teal); text-decoration:underline;">
                    Use Sample College ID (DTU Student ID.pdf)
                  </a>
                  <span style="color:var(--border-light);">|</span>
                  <a href="javascript:void(0);" id="ob-simulate-fail-id-btn" style="font-size:0.8125rem; color:var(--color-coral); text-decoration:underline;" title="Test the Not Verified re-upload flow">
                    Simulate Failed Check
                  </a>
                </div>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:28px;">
              <button type="button" class="btn btn-secondary" id="ob-back-btn">← Back</button>
              <div style="display:flex; align-items:center; gap:16px;">
                <a href="javascript:void(0);" id="ob-verify-later-link" style="font-size:0.875rem; color:var(--text-muted); text-decoration:underline;">Verify Later & Continue</a>
                <button type="submit" class="btn btn-primary btn-lg" id="ob-submit-verify-btn" ${vState === 'failed' || vState === 'verifying' ? 'disabled' : ''}>
                  Save & Continue →
                </button>
              </div>
            </div>
          </form>
        </div>
      `;
    }

    if (step === 3) {
      const degrees = ['B.Tech / B.E.', 'BCA', 'MCA', 'B.Sc Computer Science', 'M.Tech'];
      const branches = ['Computer Science (CSE)', 'Information Technology (IT)', 'Electronics (ECE)', 'AI & Data Science'];
      const years = ['1st Year', '2nd Year', '3rd Year', 'Final Year'];
      const gradYears = ['2025', '2026', '2027', '2028'];
      const scale = state.onboardingData.gradingScale || 'cgpa';
      const currentScore = state.onboardingData.scoreValue || (state.onboardingData.cgpa ? state.onboardingData.cgpa.replace('%', '') : '');

      return `
        <div>
          <span class="badge badge-teal" style="margin-bottom:8px;">Step 3 of 6 · Academic Details</span>
          <h2>Your Degree & Academic Details</h2>
          <p style="color:var(--text-muted); margin-bottom:24px;">Company cutoffs and recruitment benchmarks depend on your degree, graduation batch, and college marks.</p>

          <form id="onboard-step3-form">
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
              <div class="form-group">
                <label class="form-label">Degree</label>
                <select class="form-select" id="ob-degree" required>
                  ${degrees.map(d => `<option value="${d}" ${state.onboardingData.degree === d ? 'selected' : ''}>${d}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Branch / Specialization</label>
                <select class="form-select" id="ob-branch" required>
                  ${branches.map(b => `<option value="${b}" ${state.onboardingData.branch === b ? 'selected' : ''}>${b}</option>`).join('')}
                </select>
              </div>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
              <div class="form-group">
                <label class="form-label">Current Year of Study</label>
                <select class="form-select" id="ob-year" required>
                  ${years.map(y => `<option value="${y}" ${state.onboardingData.yearOfStudy === y ? 'selected' : ''}>${y}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Graduation Year</label>
                <select class="form-select" id="ob-grad-year" required>
                  ${gradYears.map(gy => `<option value="${gy}" ${state.onboardingData.graduationYear === gy ? 'selected' : ''}>${gy}</option>`).join('')}
                </select>
              </div>
            </div>

            <!-- Grading Scale Toggle & Strict Decimal Validation -->
            <div class="form-group" style="margin-top:8px;">
              <label class="form-label">Grading Scale Format</label>
              <div style="display:flex; gap:10px; margin-bottom:12px;">
                <button type="button" class="btn btn-sm ${scale === 'cgpa' ? 'btn-primary' : 'btn-secondary'}" id="ob-scale-cgpa-btn" style="flex:1;">
                  ${scale === 'cgpa' ? '● ' : ''}CGPA (Scale of 10.0)
                </button>
                <button type="button" class="btn btn-sm ${scale === 'percentage' ? 'btn-primary' : 'btn-secondary'}" id="ob-scale-pct-btn" style="flex:1;">
                  ${scale === 'percentage' ? '● ' : ''}Percentage (%)
                </button>
              </div>

              <label class="form-label" id="ob-score-label">
                ${scale === 'cgpa' ? 'Current CGPA (0.1 to 10.0)' : 'Current Percentage (0.1% to 100.0%)'} 
                <span style="font-weight:400; color:var(--text-muted); font-size:0.8rem;">(Optional)</span>
              </label>
              <input type="text" class="form-input" id="ob-score-input" value="${currentScore}" placeholder="${scale === 'cgpa' ? 'e.g. 8.65' : 'e.g. 82.50'}">
              
              <div id="ob-score-error" style="display:none; color:var(--color-coral); font-size:0.8125rem; font-weight:600; margin-top:6px;"></div>
              
              <div class="form-helper" id="ob-score-helper">
                ${scale === 'cgpa' ? 'Accepts 0.1 to 10.0 with at most 2 decimal places (e.g. 8.4, 8.75).' : 'Accepts 0.1% to 100.0% with at most 2 decimal places (e.g. 78.5, 91.25).'}
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; margin-top:28px;">
              <button type="button" class="btn btn-secondary" id="ob-back-btn">← Back</button>
              <button type="submit" class="btn btn-primary btn-lg" id="ob-step3-submit">Save & Continue →</button>
            </div>
          </form>
        </div>
      `;
    }

    if (step === 4) {
      const allSubjects = [
        'Data Structures & Algorithms',
        'Database Management (DBMS)',
        'Operating Systems',
        'Computer Networks',
        'Object-Oriented Programming (OOP)',
        'Software Engineering',
        'Machine Learning',
        'Web Development'
      ];
      // Include any user-added subjects
      state.onboardingData.studiedSubjects.forEach(s => {
        if (!allSubjects.includes(s)) allSubjects.push(s);
      });

      return `
        <div>
          <span class="badge badge-teal" style="margin-bottom:8px;">Step 4 of 6 · Certificates & Subjects</span>
          <h2>Certificates & College Subjects</h2>
          <p style="color:var(--text-muted); margin-bottom:24px;">Select the college courses you have already completed and list any online certificates with optional proof verification.</p>

          <form id="onboard-step4-form">
            <!-- Part A: College Subjects Studied -->
            <div class="form-group">
              <label class="form-label">College Subjects You Have Studied (Click to select)</label>
              <div class="subject-chips-grid" id="subject-chips-container">
                ${allSubjects.map(subj => {
                  const isSelected = state.onboardingData.studiedSubjects.includes(subj);
                  return `
                    <div class="subject-chip ${isSelected ? 'active' : ''}" data-subject="${subj}">
                      ${isSelected ? '✓' : '+'} ${subj}
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- Add Custom Subject -->
              <div style="display:flex; gap:8px; margin-top:12px; max-width:380px;">
                <input type="text" class="form-input" id="ob-new-subject-input" placeholder="Add another subject..." style="padding:6px 12px; font-size:0.85rem;">
                <button type="button" class="btn btn-secondary btn-sm" id="ob-add-subject-btn">+ Add</button>
              </div>
            </div>

            <!-- Part B: Simple Practical Certificates Section -->
            <div class="form-group" style="margin-top:28px;">
              <label class="form-label">Certificates & Licenses (Optional)</label>
              <p style="font-size:0.8125rem; color:var(--text-muted); margin-top:-4px; margin-bottom:12px;">Add certifications or course completion proofs to showcase your technical background.</p>
              
              <div style="background:var(--bg-ivory); border:1px solid var(--border-light); border-radius:var(--radius-md); padding:18px; margin-bottom:14px;">
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:12px;">
                  <div>
                    <label style="font-size:0.75rem; font-weight:600; color:var(--text-navy);">Certificate Title / Topic</label>
                    <input type="text" class="form-input" id="ob-cert-name" placeholder="e.g. AWS Cloud Practitioner" style="font-size:0.875rem;">
                  </div>
                  <div>
                    <label style="font-size:0.75rem; font-weight:600; color:var(--text-navy);">Issuing Organization / Company</label>
                    <input type="text" class="form-input" id="ob-cert-issuer" placeholder="e.g. Amazon Web Services / Coursera" style="font-size:0.875rem;">
                  </div>
                </div>

                <!-- Proof upload (optional) -->
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px; padding:10px 12px; background:#FFFFFF; border:1px solid var(--border-light); border-radius:var(--radius-sm);">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <input type="file" id="ob-cert-file-input" accept=".pdf,.jpg,.jpeg,.png" style="display:none;">
                    <button type="button" class="btn btn-secondary btn-sm" id="ob-cert-browse-btn" style="font-size:0.8rem;">
                      📎 Attach Certificate File (PDF / Image)
                    </button>
                    <span id="ob-cert-filename-display" style="font-size:0.8rem; color:var(--text-muted); font-style:italic;">
                      No file attached (Optional)
                    </span>
                  </div>
                  <button type="button" class="btn btn-primary btn-sm" id="ob-add-cert-btn">+ Add Certificate</button>
                </div>
              </div>

              <!-- Added Certificates List -->
              <div id="certs-list-container">
                ${state.onboardingData.certificatesList.map((cert, idx) => `
                  <div class="cert-card-item">
                    <div style="display:flex; align-items:center; gap:12px;">
                      <span style="font-size:1.5rem;">📜</span>
                      <div>
                        <strong style="color:var(--text-navy); font-size:0.9rem;">${cert.name}</strong>
                        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">
                          ${cert.issuer || 'Self-Reported'}${cert.file ? ` · Attached: <strong>${cert.file}</strong>` : ''}
                        </div>
                      </div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-sm ob-remove-cert-btn" data-index="${idx}" style="color:var(--color-coral); font-size:0.8rem;">
                      Remove
                    </button>
                  </div>
                `).join('')}
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:28px;">
              <button type="button" class="btn btn-secondary" id="ob-back-btn">← Back</button>
              <div style="display:flex; align-items:center; gap:16px;">
                <a href="javascript:void(0);" id="ob-skip-step4-link" style="font-size:0.875rem; color:var(--text-muted); text-decoration:underline;">Skip for Now</a>
                <button type="submit" class="btn btn-primary btn-lg">Save & Continue →</button>
              </div>
            </div>
          </form>
        </div>
      `;
    }

    if (step === 5) {
      const expLevels = ['Fresher / Campus Student', '1–3 Years Experience', 'Career Switcher'];
      const companies = ['Amazon', 'Microsoft', 'Google', 'TCS Digital / Prime', 'Infosys / Cognizant', 'Product Startups'];
      const roles = ['Software Engineer (SDE-1)', 'Full Stack Developer', 'Backend Developer', 'Data Analyst / Engineer'];
      const timelines = ['30 Days', '60 Days', '90 Days', '6 Months'];

      const benchmarkText = getBenchmarkText(state.onboardingData.targetCompany, state.onboardingData.targetRole);

      return `
        <div>
          <span class="badge badge-teal" style="margin-bottom:8px;">Step 5 of 6 · Target Goals</span>
          <h2>Your Target Company & Role</h2>
          <p style="color:var(--text-muted); margin-bottom:24px;">Tell us where you want to get placed so we can tailor your study milestones, coding drills, and mock interviews.</p>

          <form id="onboard-step5-form">
            <div class="form-group">
              <label class="form-label">Current Experience Level</label>
              <select class="form-select" id="ob-exp-level" required>
                ${expLevels.map(e => `<option value="${e}" ${state.onboardingData.careerStage === e ? 'selected' : ''}>${e}</option>`).join('')}
              </select>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
              <div class="form-group">
                <label class="form-label">Target Company</label>
                <select class="form-select" id="ob-target-company" required>
                  ${companies.map(c => `<option value="${c}" ${state.onboardingData.targetCompany === c ? 'selected' : ''}>${c}</option>`).join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Target Role</label>
                <select class="form-select" id="ob-target-role" required>
                  ${roles.map(r => `<option value="${r}" ${state.onboardingData.targetRole === r ? 'selected' : ''}>${r}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Preparation Timeline</label>
              <select class="form-select" id="ob-timeline" required>
                ${timelines.map(t => `<option value="${t}" ${state.onboardingData.prepTimeline === t ? 'selected' : ''}>${t}</option>`).join('')}
              </select>
            </div>

            <!-- Dynamic Benchmark Box -->
            <div class="target-benchmark-box" style="background:var(--bg-mint-light); border:1px solid var(--border-mint); border-radius:var(--radius-md); padding:16px 20px; margin-top:20px;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="font-size:1.2rem;">🎯</span>
                <strong style="color:var(--text-navy); font-size:0.95rem;">Target Benchmark Focus</strong>
              </div>
              <p style="font-size:0.875rem; color:var(--text-body); margin:0;" id="ob-benchmark-text">
                ${benchmarkText}
              </p>
            </div>

            <div style="display:flex; justify-content:space-between; margin-top:28px;">
              <button type="button" class="btn btn-secondary" id="ob-back-btn">← Back</button>
              <button type="submit" class="btn btn-primary btn-lg">Save & Continue →</button>
            </div>
          </form>
        </div>
      `;
    }

    if (step === 6) {
      const hasResume = !!state.onboardingData.resumeFile;

      return `
        <div>
          <span class="badge badge-teal" style="margin-bottom:8px;">Step 6 of 6 · Resume Analysis</span>
          <h2>Upload Your College Resume</h2>
          <p style="color:var(--text-muted); margin-bottom:20px;">Upload your resume so our AI can extract your technical skills, evaluate company alignment, and generate your custom study path.</p>

          <input type="file" id="ob-resume-file-input" accept=".pdf,.doc,.docx" style="display:none;">

          ${hasResume ? `
            <div class="file-preview-card" style="margin-bottom:24px;">
              <div style="display:flex; align-items:center; gap:14px;">
                <span style="font-size:2.5rem;">📄</span>
                <div>
                  <div style="font-size:1.05rem; font-weight:700; color:var(--text-navy);">${state.onboardingData.resumeFile}</div>
                  <div style="font-size:0.8125rem; color:var(--text-muted); margin-top:2px;">
                    ${state.onboardingData.resumeFileSize || '240 KB'} · PDF Resume
                  </div>
                  <span class="badge badge-teal" style="margin-top:6px; font-size:0.75rem;">✓ Ready for Skill Extraction</span>
                </div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="ob-change-resume-btn">Change File</button>
            </div>
          ` : `
            <div class="dropzone-box" id="resume-dropzone" style="padding:48px 24px; margin-bottom:24px;">
              <div style="font-size:2.5rem; margin-bottom:12px;">📄</div>
              <div style="font-size:1.1rem; font-weight:700; color:var(--text-navy);">Click or Drag to Upload Resume</div>
              <p style="color:var(--text-muted); font-size:0.875rem; margin-top:6px;">Supports PDF or Word documents (Max 10MB)</p>
              <div style="margin-top:14px;">
                <span class="btn btn-secondary btn-sm">Select Resume File</span>
              </div>
            </div>
          `}

          <div style="margin-bottom:20px; display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.8125rem; color:var(--text-muted);">Confidential · Evaluated against ${state.onboardingData.targetCompany} benchmarks</span>
            <a href="javascript:void(0);" id="ob-sample-resume-btn" style="font-size:0.8125rem; color:var(--color-teal); text-decoration:underline;">
              Use Sample Student Resume (Aakash_Verma_Resume.pdf)
            </a>
          </div>

          <!-- Inline Parsing Progress Container (Hidden initially) -->
          <div id="ob-parsing-container" style="display:none; margin-bottom:24px; background:var(--bg-mint); border:1px solid var(--border-mint); border-radius:var(--radius-md); padding:24px; text-align:center;">
            <div style="display:inline-block; width:30px; height:30px; border:3px solid var(--border-mint); border-top-color:var(--color-teal); border-radius:50%; animation:spin 0.8s linear infinite; margin-bottom:12px;"></div>
            <div style="font-weight:700; color:var(--text-navy); font-size:1.05rem;" id="ob-parsing-step">1. Reading resume text...</div>
            <div style="font-size:0.8125rem; color:var(--text-muted); margin-top:4px;">AI skill extraction active</div>
            <div style="width:100%; height:6px; background:#FFFFFF; border-radius:3px; margin-top:14px; overflow:hidden;">
              <div id="ob-parsing-bar" style="height:100%; width:33%; background:var(--color-teal); transition:width 0.4s ease;"></div>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; margin-top:28px;">
            <button type="button" class="btn btn-secondary" id="ob-back-btn">← Back</button>
            <button type="button" class="btn btn-primary btn-lg" id="ob-analyze-btn" ${!hasResume ? 'disabled' : ''}>
              Analyze Resume & Open Dashboard →
            </button>
          </div>
        </div>
      `;
    }
  }

  function attachOnboardingEventListeners() {
    document.getElementById('onboard-brand-btn')?.addEventListener('click', () => navigate('/'));
    document.getElementById('onboard-exit-btn')?.addEventListener('click', () => navigate('/'));

    document.querySelectorAll('.stepper-node').forEach(node => {
      node.addEventListener('click', () => {
        const targetStep = parseInt(node.getAttribute('data-step'), 10);
        if (targetStep <= state.onboardingStep) {
          state.onboardingStep = targetStep;
          render();
        }
      });
    });

    document.getElementById('ob-back-btn')?.addEventListener('click', () => {
      if (state.onboardingStep > 1) {
        state.onboardingStep--;
        render();
      }
    });

    // Step 1: Account
    const pwdInput = document.getElementById('ob-password');
    const pwdHint = document.getElementById('ob-password-hint');
    pwdInput?.addEventListener('input', () => {
      const val = pwdInput.value;
      if (val.length >= 8 && /[0-9!@#$%^&*]/.test(val)) {
        if (pwdHint) {
          pwdHint.innerHTML = `<span style="color:var(--color-teal);">✓</span> <span style="color:var(--color-teal); font-weight:600;">Strong password requirements met.</span>`;
        }
      } else {
        if (pwdHint) {
          pwdHint.innerHTML = `<span>🔒</span> <span>Must be at least 8 characters with at least one number or symbol.</span>`;
        }
      }
    });

    document.getElementById('onboard-step1-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ob-name')?.value.trim();
      const email = document.getElementById('ob-email')?.value.trim();
      const pwd = document.getElementById('ob-password')?.value;
      if (name) {
        state.onboardingData.fullName = name;
        state.user.name = name;
      }
      if (email) state.onboardingData.email = email;
      if (pwd) state.onboardingData.password = pwd;
      state.onboardingStep = 2;
      render();
    });

    // Step 2: Verification
    const idFileInput = document.getElementById('ob-id-file-input');
    const triggerIdCheck = (filename, size, shouldFail = false) => {
      state.onboardingData.idCardFile = filename;
      state.onboardingData.idCardFileSize = size;
      state.onboardingData.idCardVerificationState = 'verifying';
      render();

      setTimeout(() => {
        if (shouldFail) {
          state.onboardingData.idCardVerificationState = 'failed';
          state.onboardingData.idCardVerificationError = 'Please re-upload a clear, original college ID card. Enrollment roll number or college seal could not be verified.';
        } else {
          state.onboardingData.idCardVerificationState = 'verified';
          state.onboardingData.idCardVerificationError = '';
        }
        render();
      }, 1200);
    };

    document.getElementById('id-dropzone')?.addEventListener('click', () => {
      idFileInput?.click();
    });
    document.getElementById('ob-remove-id-btn')?.addEventListener('click', () => {
      idFileInput?.click();
    });
    document.getElementById('ob-reupload-id-btn')?.addEventListener('click', () => {
      idFileInput?.click();
    });
    idFileInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const sizeStr = (file.size / (1024 * 1024)).toFixed(1) + ' MB';
        triggerIdCheck(file.name, sizeStr, false);
      }
    });
    document.getElementById('ob-sample-id-btn')?.addEventListener('click', () => {
      triggerIdCheck('dtu_student_id.pdf', '1.4 MB', false);
    });
    document.getElementById('ob-simulate-fail-id-btn')?.addEventListener('click', () => {
      triggerIdCheck('scanned_id_unclear.jpg', '2.1 MB', true);
    });
    document.getElementById('ob-verify-later-link')?.addEventListener('click', () => {
      const college = document.getElementById('ob-college')?.value.trim();
      const roll = document.getElementById('ob-roll')?.value.trim();
      if (college) {
        state.onboardingData.institution = college;
        state.user.institution = college;
      }
      if (roll) state.onboardingData.rollNumber = roll;
      state.onboardingStep = 3;
      render();
    });
    document.getElementById('onboard-step2-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.onboardingData.idCardVerificationState === 'verifying') return;
      if (state.onboardingData.idCardVerificationState === 'failed') return;
      const college = document.getElementById('ob-college')?.value.trim();
      const roll = document.getElementById('ob-roll')?.value.trim();
      if (college) {
        state.onboardingData.institution = college;
        state.user.institution = college;
      }
      if (roll) state.onboardingData.rollNumber = roll;
      state.user.verificationStatus = 'verified';
      state.onboardingStep = 3;
      render();
    });

    // Step 3: Academics & Strict Decimal Validation
    document.getElementById('ob-scale-cgpa-btn')?.addEventListener('click', () => {
      state.onboardingData.gradingScale = 'cgpa';
      const input = document.getElementById('ob-score-input');
      const val = parseFloat(input?.value);
      if (!isNaN(val) && val > 10.0) {
        // convert from percentage e.g. 82.5 -> 8.65
        state.onboardingData.scoreValue = (val / 9.5).toFixed(2);
      }
      render();
    });
    document.getElementById('ob-scale-pct-btn')?.addEventListener('click', () => {
      state.onboardingData.gradingScale = 'percentage';
      const input = document.getElementById('ob-score-input');
      const val = parseFloat(input?.value);
      if (!isNaN(val) && val <= 10.0) {
        // convert from cgpa e.g. 8.6 -> 81.70
        state.onboardingData.scoreValue = (val * 9.5).toFixed(2);
      }
      render();
    });

    const scoreInput = document.getElementById('ob-score-input');
    const scoreError = document.getElementById('ob-score-error');
    const submitBtnStep3 = document.getElementById('ob-step3-submit');

    scoreInput?.addEventListener('input', () => {
      const val = scoreInput.value.trim();
      const scale = state.onboardingData.gradingScale || 'cgpa';
      const res = validateAcademicScore(val, scale);
      if (!res.valid) {
        if (scoreError) {
          scoreError.style.display = 'block';
          scoreError.innerText = res.error;
        }
        scoreInput.style.borderColor = 'var(--color-coral)';
        if (submitBtnStep3) submitBtnStep3.disabled = true;
      } else {
        if (scoreError) scoreError.style.display = 'none';
        scoreInput.style.borderColor = '';
        if (submitBtnStep3) submitBtnStep3.disabled = false;
        state.onboardingData.scoreValue = val;
      }
    });

    document.getElementById('onboard-step3-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = scoreInput?.value.trim() || '';
      const scale = state.onboardingData.gradingScale || 'cgpa';
      const res = validateAcademicScore(val, scale);
      if (!res.valid) {
        if (scoreError) {
          scoreError.style.display = 'block';
          scoreError.innerText = res.error;
        }
        scoreInput?.focus();
        return;
      }

      state.onboardingData.degree = document.getElementById('ob-degree')?.value || 'B.Tech / B.E.';
      state.onboardingData.branch = document.getElementById('ob-branch')?.value || 'Computer Science (CSE)';
      state.onboardingData.yearOfStudy = document.getElementById('ob-year')?.value || 'Final Year';
      state.onboardingData.graduationYear = document.getElementById('ob-grad-year')?.value || '2025';
      state.onboardingData.scoreValue = val;
      state.onboardingData.cgpa = scale === 'cgpa' ? val : (val ? val + '%' : '');
      state.onboardingStep = 4;
      render();
    });

    // Step 4: Certificates & Subjects
    document.querySelectorAll('.subject-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const subj = chip.getAttribute('data-subject');
        const idx = state.onboardingData.studiedSubjects.indexOf(subj);
        if (idx >= 0) {
          state.onboardingData.studiedSubjects.splice(idx, 1);
        } else {
          state.onboardingData.studiedSubjects.push(subj);
        }
        render();
      });
    });

    document.getElementById('ob-add-subject-btn')?.addEventListener('click', () => {
      const input = document.getElementById('ob-new-subject-input');
      const val = input?.value.trim();
      if (val && !state.onboardingData.studiedSubjects.includes(val)) {
        state.onboardingData.studiedSubjects.push(val);
        render();
      }
    });

    // Certificate attachment file picker
    let attachedCertProof = '';
    const certProofInput = document.getElementById('ob-cert-file-input');
    const certFilenameDisplay = document.getElementById('ob-cert-filename-display');
    document.getElementById('ob-cert-browse-btn')?.addEventListener('click', () => {
      certProofInput?.click();
    });
    certProofInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        attachedCertProof = e.target.files[0].name;
        if (certFilenameDisplay) {
          certFilenameDisplay.innerHTML = `<span style="color:var(--color-teal); font-weight:600;">✓ Attached: ${attachedCertProof}</span>`;
        }
      }
    });

    document.getElementById('ob-add-cert-btn')?.addEventListener('click', () => {
      const name = document.getElementById('ob-cert-name')?.value.trim();
      const issuer = document.getElementById('ob-cert-issuer')?.value.trim();

      if (!name) return;

      state.onboardingData.certificatesList.push({
        name,
        issuer: issuer || 'Self-Reported',
        file: attachedCertProof || ''
      });
      state.onboardingData.certifications = state.onboardingData.certificatesList.map(c => c.name);
      render();
    });

    document.querySelectorAll('.ob-remove-cert-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        state.onboardingData.certificatesList.splice(idx, 1);
        state.onboardingData.certifications = state.onboardingData.certificatesList.map(c => c.name);
        render();
      });
    });

    document.getElementById('ob-skip-step4-link')?.addEventListener('click', () => {
      state.onboardingStep = 5;
      render();
    });

    document.getElementById('onboard-step4-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.onboardingStep = 5;
      render();
    });

    // Step 5: Target Goals
    const compSelect = document.getElementById('ob-target-company');
    const roleSelect = document.getElementById('ob-target-role');
    const benchText = document.getElementById('ob-benchmark-text');
    const updateBenchmark = () => {
      if (benchText && compSelect && roleSelect) {
        benchText.innerText = getBenchmarkText(compSelect.value, roleSelect.value);
      }
    };
    compSelect?.addEventListener('change', updateBenchmark);
    roleSelect?.addEventListener('change', updateBenchmark);

    document.getElementById('onboard-step5-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      state.onboardingData.careerStage = document.getElementById('ob-exp-level')?.value || 'Fresher / Campus Student';
      state.onboardingData.targetCompany = document.getElementById('ob-target-company')?.value || 'Amazon';
      state.onboardingData.targetRole = document.getElementById('ob-target-role')?.value || 'Software Engineer (SDE-1)';
      state.onboardingData.prepTimeline = document.getElementById('ob-timeline')?.value || '60 Days';
      state.user.targetCompany = state.onboardingData.targetCompany;
      state.user.targetRole = state.onboardingData.targetRole;
      state.onboardingStep = 6;
      render();
    });

    // Step 6: Resume Upload
    const resumeFileInput = document.getElementById('ob-resume-file-input');
    document.getElementById('resume-dropzone')?.addEventListener('click', () => {
      resumeFileInput?.click();
    });
    document.getElementById('ob-change-resume-btn')?.addEventListener('click', () => {
      resumeFileInput?.click();
    });
    resumeFileInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        state.onboardingData.resumeFile = file.name;
        state.onboardingData.resumeFileSize = (file.size / 1024).toFixed(0) + ' KB';
        render();
      }
    });
    document.getElementById('ob-sample-resume-btn')?.addEventListener('click', () => {
      state.onboardingData.resumeFile = 'Aakash_Verma_Resume.pdf';
      state.onboardingData.resumeFileSize = '240 KB';
      render();
    });

    document.getElementById('ob-analyze-btn')?.addEventListener('click', () => {
      const container = document.getElementById('ob-parsing-container');
      const stepText = document.getElementById('ob-parsing-step');
      const progressBar = document.getElementById('ob-parsing-bar');
      const analyzeBtn = document.getElementById('ob-analyze-btn');
      const backBtn = document.getElementById('ob-back-btn');

      if (container && stepText && progressBar) {
        container.style.display = 'block';
        if (analyzeBtn) analyzeBtn.disabled = true;
        if (backBtn) backBtn.disabled = true;

        // Stage 1: 0ms
        stepText.innerText = '1. Reading resume text...';
        progressBar.style.width = '33%';

        // Stage 2: 500ms
        setTimeout(() => {
          stepText.innerText = '2. Extracting skills & projects...';
          progressBar.style.width = '66%';
        }, 500);

        // Stage 3: 1000ms
        setTimeout(() => {
          stepText.innerText = '3. Building your study plan...';
          progressBar.style.width = '100%';
        }, 1000);

        // Finish: 1500ms
        setTimeout(() => {
          navigate('/dashboard');
        }, 1500);
      } else {
        navigate('/dashboard');
      }
    });
  }

  function getUserInitials(name) {
    if (!name) return 'AV';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // =========================================================================
  // 4. AUTHENTICATED APP SHELL (Sidebar + Top Bar)
  // =========================================================================
  function renderAuthenticatedApp(contentHtml) {
    const r = state.currentRoute;
    const initials = getUserInitials(state.user.name);
    const avatarHtml = state.user.avatar
      ? `<img src="${state.user.avatar}" alt="${state.user.name}" style="width:38px; height:38px; border-radius:50%; object-fit:cover; border:2px solid var(--border-mint);">`
      : `<div style="width:38px; height:38px; border-radius:50%; background:var(--bg-mint); color:var(--color-teal); display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.85rem; border:1px solid var(--border-mint);">${initials}</div>`;

    return `
      <div class="app-layout">
        <div class="sidebar-overlay" id="sidebar-overlay-backdrop"></div>
        <!-- Sidebar Navigation -->
        <aside class="app-sidebar" id="app-sidebar-element">
          <div class="sidebar-brand">
            <div class="brand-icon">A</div>
            <div>
              <span class="brand-title" style="font-size:1.15rem;">AglaStep AI</span>
            </div>
            <button class="btn btn-ghost btn-sm" id="close-sidebar-mobile-btn" style="margin-left:auto; display:none;">✕</button>
          </div>

          <div class="sidebar-menu">
            <div class="sidebar-group-title">DAILY WORKSPACE</div>
            <div class="sidebar-item ${r === '/dashboard' ? 'active' : ''}" data-nav="/dashboard">
              <span>📊</span> Dashboard
            </div>
            <div class="sidebar-item ${r === '/skill-gaps' ? 'active' : ''}" data-nav="/skill-gaps">
              <span>🎯</span> Skill Gaps
            </div>
            <div class="sidebar-item ${r === '/revision' ? 'active' : ''}" data-nav="/revision">
              <span>⚡</span> Smart Revision
            </div>
            <div class="sidebar-item ${r === '/target' ? 'active' : ''}" data-nav="/target">
              <span>🏢</span> Target Role
            </div>

            <div class="sidebar-group-title">PRACTICE & INTERVIEWS</div>
            <div class="sidebar-item ${r.startsWith('/dsa') ? 'active' : ''}" data-nav="/dsa">
              <span>💻</span> DSA Practice
            </div>
            <div class="sidebar-item ${r.startsWith('/assessment') ? 'active' : ''}" data-nav="/assessment">
              <span>⏱️</span> Assessments
            </div>
            <div class="sidebar-item ${r.startsWith('/interview') ? 'active' : ''}" data-nav="/interview">
              <span>🎙️</span> Mock Interviews
            </div>
            <div class="sidebar-item ${r === '/aptitude' ? 'active' : ''}" data-nav="/aptitude">
              <span>📐</span> Aptitude
            </div>
            <div class="sidebar-item ${r === '/verbal' ? 'active' : ''}" data-nav="/verbal">
              <span>🗣️</span> Verbal Ability
            </div>

            <div class="sidebar-group-title">INSIGHTS & ACCOUNT</div>
            <div class="sidebar-item ${r === '/analytics' ? 'active' : ''}" data-nav="/analytics">
              <span>📈</span> Analytics
            </div>
            <div class="sidebar-item ${r === '/recommendations' ? 'active' : ''}" data-nav="/recommendations">
              <span>💡</span> Recommendations
            </div>
            <div class="sidebar-item ${r === '/settings' ? 'active' : ''}" data-nav="/settings">
              <span>⚙️</span> Settings
            </div>
          </div>

          <!-- Sticky Bottom User Profile Card -->
          <div class="sidebar-user-footer">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              ${avatarHtml}
              <div style="overflow:hidden; flex:1;">
                <div style="font-size:0.875rem; font-weight:700; color:var(--text-navy); white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">
                  ${state.user.name}
                </div>
                <div style="font-size:0.75rem; color:var(--text-muted); white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">
                  ${state.user.institution}
                </div>
              </div>
            </div>
            <div style="display:flex; gap:8px;">
              <button class="btn btn-secondary btn-sm" id="sidebar-profile-btn" style="flex:1; padding:6px 8px; font-size:0.8rem;">
                My Profile
              </button>
              <button class="btn btn-ghost btn-sm sidebar-logout-btn" id="sidebar-logout-btn" style="flex:1; padding:6px 8px; font-size:0.8rem;">
                Logout
              </button>
            </div>
          </div>
        </aside>

        <!-- Main Body -->
        <div class="app-main">
          <!-- Top Bar with Student-Useful Contextual Controls -->
          <header class="app-topbar">
            <div style="display:flex; align-items:center; gap:14px;">
              <button class="mobile-sidebar-toggle" id="open-sidebar-mobile-btn" aria-label="Toggle Navigation">☰</button>
              <div class="topbar-target-pill">
                <span style="font-size:1rem;">🎯</span>
                <span style="color:var(--text-body);">Target: <strong style="color:var(--text-navy);">${state.user.targetCompany}</strong> · ${state.user.targetRole}</span>
                <button class="topbar-change-target-link" id="topbar-change-target-btn">Change</button>
              </div>
            </div>

            <div style="display:flex; align-items:center; gap:12px;">
              <div class="topbar-streak-pill" title="Keep up your daily practice streak!">
                🔥 ${state.user.streakDays || 4}-Day Streak
              </div>
              <div class="topbar-goal-pill" title="Daily study checklist">
                ✓ ${state.user.dailyTasksCompleted || 2}/${state.user.dailyTasksTotal || 3} Tasks Done Today
              </div>
              <div style="position:relative;">
                <button class="topbar-bell-btn" id="topbar-bell-btn" aria-label="Notifications" title="${state.user.unreadNotifications || 0} unread notifications">
                  🔔
                  ${(state.user.unreadNotifications || 0) > 0 ? '<span class="bell-dot"></span>' : ''}
                </button>
                ${state.notificationsOpen ? `
                  <div class="notifications-dropdown-menu" id="notifications-popover" style="position:absolute; right:0; top:42px; width:330px; background:#FFFFFF; border:1px solid var(--border-light); border-radius:var(--radius-md); box-shadow:var(--shadow-lg); z-index:150; padding:16px;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid var(--border-light); padding-bottom:8px;">
                      <strong style="color:var(--text-navy); font-size:0.9rem;">Notifications (${state.user.unreadNotifications || 0})</strong>
                      ${(state.user.unreadNotifications || 0) > 0 ? `
                        <button class="btn btn-ghost btn-sm" id="mark-all-read-btn" style="font-size:0.75rem; color:var(--color-teal); padding:2px 6px;">Mark all as read</button>
                      ` : `
                        <span style="font-size:0.75rem; color:var(--text-muted);">All caught up</span>
                      `}
                    </div>
                    <div style="display:flex; flex-direction:column; gap:8px;">
                      <div style="font-size:0.8125rem; padding:8px 10px; background:var(--bg-ivory); border-radius:var(--radius-sm); border-left:3px solid var(--color-teal);">
                        <strong style="color:var(--text-navy);">🎯 Target Benchmark Calibrated</strong><br>
                        <span style="color:var(--text-muted); font-size:0.78rem;">${state.user.targetCompany} · ${state.user.targetRole} profile active.</span>
                      </div>
                      <div style="font-size:0.8125rem; padding:8px 10px; background:var(--bg-ivory); border-radius:var(--radius-sm); border-left:3px solid var(--color-gold);">
                        <strong style="color:var(--text-navy);">⚡ Smart Revision Recommended</strong><br>
                        <span style="color:var(--text-muted); font-size:0.78rem;">Rapid drill ready for ${state.activeNextStep?.topic || 'Database Indexing'}.</span>
                      </div>
                      <div style="font-size:0.8125rem; padding:8px 10px; background:var(--bg-ivory); border-radius:var(--radius-sm); border-left:3px solid var(--color-coral);">
                        <strong style="color:var(--text-navy);">🔥 Consistency Streak Active</strong><br>
                        <span style="color:var(--text-muted); font-size:0.78rem;">${state.user.streakDays}-day streak maintained! Keep up daily tasks.</span>
                      </div>
                    </div>
                  </div>
                ` : ''}
              </div>
            </div>
          </header>

          <!-- Dynamic Content -->
          <main class="app-content">
            ${contentHtml}
          </main>
        </div>

        <!-- Global Modals & Notifications -->
        ${renderGlobalModals()}
      </div>
    `;
  }

  function renderGlobalModals() {
    let modalHtml = '';

    // 1. Re-upload College ID Modal
    if (state.reuploadModalOpen) {
      modalHtml += `
        <div class="app-modal-overlay" id="reupload-modal-overlay">
          <div class="app-modal-card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:1.4rem;">🪪</span>
                <h3 style="margin:0; font-size:1.2rem;">Re-upload Institutional College ID</h3>
              </div>
              <button class="btn btn-ghost btn-sm" id="close-reupload-modal-btn">✕</button>
            </div>
            <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:20px;">
              Upload a clear photo or scanned PDF of your College ID Card or enrollment certificate to verify student status.
            </p>
            <div style="border:2px dashed var(--border-light); border-radius:var(--radius-md); padding:24px; text-align:center; background:var(--bg-ivory); margin-bottom:16px;">
              <span style="font-size:2rem;">📄</span>
              <div style="font-weight:700; color:var(--text-navy); margin-top:6px;">Select New College ID File</div>
              <p style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">Supports PDF, JPG, PNG (Max 5MB)</p>
              <input type="file" id="modal-reupload-file-input" style="display:none;" accept=".pdf,.jpg,.jpeg,.png">
              <button type="button" class="btn btn-secondary btn-sm" id="modal-browse-id-btn" style="margin-top:10px;">Browse File</button>
              <div id="modal-id-chosen-filename" style="margin-top:8px; font-size:0.8rem; color:var(--color-teal); font-weight:600;"></div>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; flex-wrap:wrap; gap:10px;">
              <button type="button" class="btn btn-ghost btn-sm" id="modal-quick-sample-id-btn" style="color:var(--color-teal); text-decoration:underline;">
                Use Sample Valid ID (dtu_verified_id.pdf)
              </button>
              <div style="display:flex; gap:10px;">
                <button type="button" class="btn btn-secondary btn-sm" id="cancel-reupload-modal-btn">Cancel</button>
                <button type="button" class="btn btn-primary btn-sm" id="submit-reupload-id-btn">Submit & Verify ID →</button>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // 2. Quick Check Diagnostic Modal
    if (state.activeQuickCheckGap) {
      const gap = state.user.skillGaps.find(g => g.id === state.activeQuickCheckGap);
      if (gap) {
        modalHtml += `
          <div class="app-modal-overlay" id="quickcheck-modal-overlay">
            <div class="app-modal-card">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                <div>
                  <span class="badge badge-teal" style="font-size:0.75rem; margin-bottom:4px;">Diagnostic Quick Check · ${gap.domain}</span>
                  <h3 style="margin:0; font-size:1.15rem;">${gap.name}</h3>
                </div>
                <button class="btn btn-ghost btn-sm" id="close-quickcheck-modal-btn">✕</button>
              </div>
              <p style="font-size:0.95rem; font-weight:600; color:var(--text-navy); margin-bottom:16px;">
                ${gap.question}
              </p>
              <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:20px;">
                ${gap.options.map((opt, idx) => `
                  <label style="display:flex; align-items:center; gap:12px; padding:12px 14px; border:1px solid ${state.quickCheckSelectedOption === idx ? 'var(--color-teal)' : 'var(--border-light)'}; background:${state.quickCheckSelectedOption === idx ? 'var(--bg-mint-light)' : '#FFFFFF'}; border-radius:var(--radius-md); cursor:pointer;">
                    <input type="radio" name="quickcheck-opt" value="${idx}" ${state.quickCheckSelectedOption === idx ? 'checked' : ''} ${state.quickCheckSubmitted ? 'disabled' : ''}>
                    <span style="font-size:0.875rem; color:var(--text-navy);">${opt}</span>
                  </label>
                `).join('')}
              </div>

              ${state.quickCheckSubmitted ? `
                <div style="background:${state.quickCheckSelectedOption === gap.correct ? 'var(--bg-mint)' : 'var(--color-coral-light)'}; border:1px solid ${state.quickCheckSelectedOption === gap.correct ? 'var(--border-mint)' : 'var(--color-coral)'}; padding:14px; border-radius:var(--radius-md); margin-bottom:18px;">
                  <strong style="color:${state.quickCheckSelectedOption === gap.correct ? 'var(--color-teal)' : 'var(--color-coral)'}; font-size:0.95rem;">
                    ${state.quickCheckSelectedOption === gap.correct ? '✓ Correct! Skill gap verified & matched.' : '✕ Incorrect answer.'}
                  </strong>
                  <p style="font-size:0.85rem; color:var(--text-body); margin-top:4px; margin-bottom:0;">
                    ${gap.explanation}
                  </p>
                  ${state.quickCheckSelectedOption === gap.correct ? `
                    <div style="margin-top:8px; font-size:0.8rem; color:var(--color-teal); font-weight:700;">
                      +2% Estimated Readiness · Competency proficiency boosted to ${gap.userProf}%!
                    </div>
                  ` : `
                    <div style="margin-top:8px; font-size:0.8rem; color:var(--color-coral); font-weight:700;">
                      Logged to Mistake Error Log for targeted practice in Smart Revision.
                    </div>
                  `}
                </div>
              ` : ''}

              <div style="display:flex; justify-content:flex-end; gap:10px;">
                ${state.quickCheckSubmitted ? `
                  <button type="button" class="btn btn-primary" id="done-quickcheck-btn">Return to Matrix</button>
                ` : `
                  <button type="button" class="btn btn-secondary" id="cancel-quickcheck-btn">Cancel</button>
                  <button type="button" class="btn btn-primary" id="submit-quickcheck-btn" ${state.quickCheckSelectedOption === null ? 'disabled' : ''}>
                    Submit Answer →
                  </button>
                `}
              </div>
            </div>
          </div>
        `;
      }
    }

    // 3. Error Retest Modal
    if (state.activeRetestError) {
      const err = state.errorLog.find(e => e.id === state.activeRetestError);
      if (err) {
        modalHtml += `
          <div class="app-modal-overlay" id="retest-modal-overlay">
            <div class="app-modal-card">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                <div>
                  <span class="badge badge-coral" style="font-size:0.75rem; margin-bottom:4px;">Mistake Re-test · ${err.id} (${err.topic})</span>
                  <h3 style="margin:0; font-size:1.15rem;">Review & Re-test Core Concept</h3>
                </div>
                <button class="btn btn-ghost btn-sm" id="close-retest-modal-btn">✕</button>
              </div>
              <p style="font-size:0.95rem; font-weight:600; color:var(--text-navy); margin-bottom:16px;">
                ${err.question}
              </p>
              <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:20px;">
                ${err.options.map((opt, idx) => `
                  <label style="display:flex; align-items:center; gap:12px; padding:12px 14px; border:1px solid ${state.retestSelectedOption === idx ? 'var(--color-teal)' : 'var(--border-light)'}; background:${state.retestSelectedOption === idx ? 'var(--bg-mint-light)' : '#FFFFFF'}; border-radius:var(--radius-md); cursor:pointer;">
                    <input type="radio" name="retest-opt" value="${idx}" ${state.retestSelectedOption === idx ? 'checked' : ''} ${state.retestSubmitted ? 'disabled' : ''}>
                    <span style="font-size:0.875rem; color:var(--text-navy);">${opt}</span>
                  </label>
                `).join('')}
              </div>

              ${state.retestSubmitted ? `
                <div style="background:${state.retestSelectedOption === err.correct ? 'var(--bg-mint)' : 'var(--color-coral-light)'}; border:1px solid ${state.retestSelectedOption === err.correct ? 'var(--border-mint)' : 'var(--color-coral)'}; padding:14px; border-radius:var(--radius-md); margin-bottom:18px;">
                  <strong style="color:${state.retestSelectedOption === err.correct ? 'var(--color-teal)' : 'var(--color-coral)'}; font-size:0.95rem;">
                    ${state.retestSelectedOption === err.correct ? '✓ Correct! Status updated to Mastered.' : '✕ Incorrect answer.'}
                  </strong>
                  <p style="font-size:0.85rem; color:var(--text-body); margin-top:4px; margin-bottom:0;">
                    ${err.hint}
                  </p>
                </div>
              ` : ''}

              <div style="display:flex; justify-content:flex-end; gap:10px;">
                ${state.retestSubmitted ? `
                  <button type="button" class="btn btn-primary" id="done-retest-btn">Done</button>
                ` : `
                  <button type="button" class="btn btn-secondary" id="cancel-retest-btn">Cancel</button>
                  <button type="button" class="btn btn-primary" id="submit-retest-btn" ${state.retestSelectedOption === null ? 'disabled' : ''}>
                    Submit Re-test Answer →
                  </button>
                `}
              </div>
            </div>
          </div>
        `;
      }
    }

    // 4. Toast Notification
    if (state.toastMessage) {
      modalHtml += `
        <div class="toast-notification" id="app-toast-box">
          <span>✓</span>
          <span>${state.toastMessage}</span>
          <button id="close-toast-btn" style="background:none; border:none; color:#FFFFFF; margin-left:12px; cursor:pointer; font-size:1.1rem;">✕</button>
        </div>
      `;
    }

    return modalHtml;
  }

  function attachAppEventListeners() {
    const sidebar = document.getElementById('app-sidebar-element');
    const overlay = document.getElementById('sidebar-overlay-backdrop');

    document.getElementById('open-sidebar-mobile-btn')?.addEventListener('click', () => {
      sidebar?.classList.add('open');
      overlay?.classList.add('active');
    });

    const closeSidebar = () => {
      sidebar?.classList.remove('open');
      overlay?.classList.remove('active');
    };

    document.getElementById('close-sidebar-mobile-btn')?.addEventListener('click', closeSidebar);
    overlay?.addEventListener('click', closeSidebar);

    document.querySelectorAll('.sidebar-item').forEach(item => {
      item.addEventListener('click', () => {
        closeSidebar();
        const target = item.getAttribute('data-nav');
        if (target) navigate(target);
      });
    });

    document.getElementById('sidebar-profile-btn')?.addEventListener('click', () => {
      closeSidebar();
      navigate('/profile');
    });

    document.getElementById('sidebar-logout-btn')?.addEventListener('click', () => {
      navigate('/');
    });

    document.getElementById('topbar-change-target-btn')?.addEventListener('click', () => {
      navigate('/target');
    });

    document.getElementById('topbar-bell-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.notificationsOpen = !state.notificationsOpen;
      render();
    });

    document.getElementById('mark-all-read-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.user.unreadNotifications = 0;
      state.notificationsOpen = false;
      triggerToast('✓ All notifications marked as read.');
      render();
    });

    // Close notifications popover on outside click
    if (state.notificationsOpen) {
      const handleOutsideClick = (e) => {
        const popover = document.getElementById('notifications-popover');
        const bellBtn = document.getElementById('topbar-bell-btn');
        if (popover && !popover.contains(e.target) && !bellBtn.contains(e.target)) {
          state.notificationsOpen = false;
          document.removeEventListener('click', handleOutsideClick);
          render();
        }
      };
      setTimeout(() => document.addEventListener('click', handleOutsideClick), 50);
    }

    // Purge Modal Listeners
    document.getElementById('close-purge-modal-btn')?.addEventListener('click', () => {
      state.purgeModalOpen = false;
      render();
    });
    document.getElementById('cancel-purge-modal-btn')?.addEventListener('click', () => {
      state.purgeModalOpen = false;
      render();
    });
    document.getElementById('confirm-purge-modal-btn')?.addEventListener('click', () => {
      state.settingsDocPurged = true;
      state.onboardingData.idCardFile = '';
      state.purgeModalOpen = false;
      triggerToast('✓ Verification document permanently purged. Student status preserved.');
      render();
    });

    // Delete Account Modal Listeners
    document.getElementById('close-delete-modal-btn')?.addEventListener('click', () => {
      state.deleteAccountModalOpen = false;
      render();
    });
    document.getElementById('cancel-delete-modal-btn')?.addEventListener('click', () => {
      state.deleteAccountModalOpen = false;
      render();
    });
    document.getElementById('confirm-delete-modal-btn')?.addEventListener('click', () => {
      state.deleteAccountModalOpen = false;
      triggerToast('Account data reset. Redirecting to home...');
      navigate('/');
    });

    // Re-upload ID Modal Listeners
    let modalUploadedFileName = '';
    const modalFileInput = document.getElementById('modal-reupload-file-input');
    const modalFilenameDisplay = document.getElementById('modal-id-chosen-filename');

    document.getElementById('dash-reupload-id-btn')?.addEventListener('click', () => {
      state.reuploadModalOpen = true;
      render();
    });

    document.getElementById('close-reupload-modal-btn')?.addEventListener('click', () => {
      state.reuploadModalOpen = false;
      render();
    });

    document.getElementById('cancel-reupload-modal-btn')?.addEventListener('click', () => {
      state.reuploadModalOpen = false;
      render();
    });

    document.getElementById('modal-browse-id-btn')?.addEventListener('click', () => {
      modalFileInput?.click();
    });

    modalFileInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        modalUploadedFileName = e.target.files[0].name;
        if (modalFilenameDisplay) modalFilenameDisplay.innerText = `Selected: ${modalUploadedFileName}`;
      }
    });

    document.getElementById('modal-quick-sample-id-btn')?.addEventListener('click', () => {
      modalUploadedFileName = 'dtu_verified_id.pdf';
      if (modalFilenameDisplay) modalFilenameDisplay.innerText = `Selected: ${modalUploadedFileName}`;
    });

    document.getElementById('submit-reupload-id-btn')?.addEventListener('click', () => {
      state.user.verificationStatus = 'verified';
      state.reuploadModalOpen = false;
      state.toastMessage = '✓ College ID re-uploaded & verified successfully! Full workspace active.';
      render();
    });

    // Quick Check Modal Listeners
    document.getElementById('close-quickcheck-modal-btn')?.addEventListener('click', () => {
      state.activeQuickCheckGap = null;
      state.quickCheckSelectedOption = null;
      state.quickCheckSubmitted = false;
      render();
    });

    document.getElementById('cancel-quickcheck-btn')?.addEventListener('click', () => {
      state.activeQuickCheckGap = null;
      state.quickCheckSelectedOption = null;
      state.quickCheckSubmitted = false;
      render();
    });

    document.querySelectorAll('input[name="quickcheck-opt"]').forEach(opt => {
      opt.addEventListener('change', (e) => {
        state.quickCheckSelectedOption = parseInt(e.target.value, 10);
        const submitBtn = document.getElementById('submit-quickcheck-btn');
        if (submitBtn) submitBtn.disabled = false;
      });
    });

    document.getElementById('submit-quickcheck-btn')?.addEventListener('click', () => {
      const gap = state.user.skillGaps.find(g => g.id === state.activeQuickCheckGap);
      if (gap && state.quickCheckSelectedOption !== null) {
        state.quickCheckSubmitted = true;
        if (state.quickCheckSelectedOption === gap.correct) {
          gap.userProf = Math.min(100, gap.reqProf + 5);
          gap.priority = 'Matched';
          state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 2);
        } else {
          // Log missed question to error log if not already there
          if (!state.errorLog.some(e => e.question === gap.question)) {
            state.errorLog.unshift({
              id: `ERR-${state.errorLog.length + 1}`,
              topic: gap.actionTopic || gap.domain,
              question: gap.question,
              missedIn: 'Skill-Gap Quick Check',
              status: 'Needs Review',
              options: gap.options,
              correct: gap.correct,
              hint: gap.explanation
            });
          }
        }
        render();
      }
    });

    document.getElementById('done-quickcheck-btn')?.addEventListener('click', () => {
      state.activeQuickCheckGap = null;
      state.quickCheckSelectedOption = null;
      state.quickCheckSubmitted = false;
      render();
    });

    // Retest Error Modal Listeners
    document.getElementById('close-retest-modal-btn')?.addEventListener('click', () => {
      state.activeRetestError = null;
      state.retestSelectedOption = null;
      state.retestSubmitted = false;
      render();
    });

    document.getElementById('cancel-retest-btn')?.addEventListener('click', () => {
      state.activeRetestError = null;
      state.retestSelectedOption = null;
      state.retestSubmitted = false;
      render();
    });

    document.querySelectorAll('input[name="retest-opt"]').forEach(opt => {
      opt.addEventListener('change', (e) => {
        state.retestSelectedOption = parseInt(e.target.value, 10);
        const submitBtn = document.getElementById('submit-retest-btn');
        if (submitBtn) submitBtn.disabled = false;
      });
    });

    document.getElementById('submit-retest-btn')?.addEventListener('click', () => {
      const err = state.errorLog.find(e => e.id === state.activeRetestError);
      if (err && state.retestSelectedOption !== null) {
        state.retestSubmitted = true;
        if (state.retestSelectedOption === err.correct) {
          err.status = 'Mastered';
          state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 1);
        }
        render();
      }
    });

    document.getElementById('done-retest-btn')?.addEventListener('click', () => {
      state.activeRetestError = null;
      state.retestSelectedOption = null;
      state.retestSubmitted = false;
      render();
    });

    // Toast Close
    document.getElementById('close-toast-btn')?.addEventListener('click', () => {
      state.toastMessage = '';
      render();
    });

    // Dashboard Active Sprint Checkbox Logic
    document.querySelectorAll('.dash-sprint-task-chk').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const taskId = chk.getAttribute('data-taskid');
        const activeSprint = state.roadmapSprints.find(s => s.status === 'In Progress') || state.roadmapSprints[1];
        if (activeSprint) {
          const task = activeSprint.tasks.find(t => t.id === taskId);
          if (task) {
            task.done = e.target.checked;
            const completedCount = activeSprint.tasks.filter(t => t.done).length;
            activeSprint.progress = Math.round((completedCount / activeSprint.tasks.length) * 100);

            if (e.target.checked) {
              state.user.dailyTasksCompleted = Math.min(state.user.dailyTasksTotal, state.user.dailyTasksCompleted + 1);
              state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 2);
            } else {
              state.user.dailyTasksCompleted = Math.max(0, state.user.dailyTasksCompleted - 1);
              state.user.estimatedReadiness = Math.max(40, state.user.estimatedReadiness - 2);
            }

            // Update Next Best Step
            const pending = activeSprint.tasks.find(t => !t.done);
            if (pending) {
              state.activeNextStep = {
                title: `${pending.name} Practice Drill`,
                topic: pending.topic || 'Database Indexing',
                tag: 'Next Sprint Milestone',
                estTime: '8 minutes'
              };
            } else {
              state.activeNextStep = {
                title: `${state.user.targetCompany} Comprehensive Mock Simulation`,
                topic: 'OS Concurrency',
                tag: 'Sprint Complete · Rehearsal Ready',
                estTime: '45 minutes'
              };
            }
            render();
          }
        }
      });
    });

    document.getElementById('dash-advance-sprint-btn')?.addEventListener('click', () => {
      const s2 = state.roadmapSprints.find(s => s.id === 2);
      const s3 = state.roadmapSprints.find(s => s.id === 3);
      if (s2) s2.status = 'Completed';
      if (s3) {
        s3.status = 'In Progress';
        s3.expanded = true;
      }
      state.toastMessage = '🎉 Sprint 2 completed! Sprint 3 unlocked with tailored mock simulations.';
      render();
    });

    // Dashboard specific launchers
    document.getElementById('dash-start-step-btn')?.addEventListener('click', () => {
      state.revisionActiveTopic = state.activeNextStep?.topic || 'Database Indexing';
      state.revisionActiveTab = 'drills';
      navigate('/revision');
    });
    document.getElementById('dash-view-full-roadmap-btn')?.addEventListener('click', () => navigate('/roadmap'));
    document.getElementById('dash-view-all-gaps-btn')?.addEventListener('click', () => navigate('/skill-gaps'));
    document.getElementById('dash-view-resume-results-btn')?.addEventListener('click', () => navigate('/resume/results/job-101'));
    document.getElementById('dash-update-resume-btn')?.addEventListener('click', () => navigate('/resume/upload'));
    document.getElementById('dash-launch-interview-btn')?.addEventListener('click', () => navigate('/interview'));
    document.getElementById('dash-open-revision-btn')?.addEventListener('click', () => navigate('/revision'));
  }

  // =========================================================================
  // 5. DASHBOARD SCREEN (SCR-G01) — UNIFIED STUDENT PREPARATION WORKSPACE
  // =========================================================================
  function renderDashboardContent() {
    const vStatus = state.user.verificationStatus;
    let verificationBannerHtml = '';
    if (vStatus === 'unsuccessful') {
      verificationBannerHtml = `
        <div class="card" style="margin-bottom:20px; border-left:5px solid var(--color-coral); background:var(--color-coral-light); padding:16px 20px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
            <div style="display:flex; align-items:center; gap:12px;">
              <span style="font-size:1.75rem;">⚠️</span>
              <div>
                <strong style="color:var(--color-coral); font-size:1rem;">College ID Verification Unsuccessful</strong>
                <p style="font-size:0.85rem; color:var(--text-body); margin-top:2px; margin-bottom:0;">
                  Your uploaded ID could not be verified by institutional audit. Please re-upload a clear college ID card.
                </p>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm" id="dash-reupload-id-btn" style="border-color:var(--color-coral); color:var(--color-coral); font-weight:700;">
              Re-upload College ID →
            </button>
          </div>
        </div>
      `;
    } else if (vStatus === 'pending') {
      verificationBannerHtml = `
        <div style="margin-bottom:20px; background:#FEF3C7; border:1px solid #FCD34D; border-radius:var(--radius-md); padding:12px 18px; display:flex; align-items:center; justify-content:space-between; gap:12px;">
          <div style="display:flex; align-items:center; gap:10px; font-size:0.875rem; color:#92400E;">
            <span>⏳</span>
            <span><strong>College ID Verification in Review</strong> — Full student workspace unlocked while our team verifies your college ID.</span>
          </div>
          <span class="badge badge-gold" style="font-size:0.75rem;">In Review</span>
        </div>
      `;
    }

    // Active Sprint
    const activeSprint = state.roadmapSprints.find(s => s.status === 'In Progress') || state.roadmapSprints[1] || state.roadmapSprints[0];
    const completedTasks = activeSprint ? activeSprint.tasks.filter(t => t.done).length : 0;
    const totalTasks = activeSprint ? activeSprint.tasks.length : 1;
    const sprintProgress = Math.round((completedTasks / totalTasks) * 100);
    if (activeSprint) activeSprint.progress = sprintProgress;

    // Next best step resolution
    const firstPending = activeSprint ? activeSprint.tasks.find(t => !t.done) : null;
    const nextStep = firstPending ? {
      title: `${firstPending.name} Practice Drill`,
      topic: firstPending.topic || 'Database Indexing',
      tag: 'Recommended Today · Sprint Milestone',
      estTime: '8 minutes'
    } : (state.activeNextStep || {
      title: `${state.user.targetCompany} Comprehensive Mock Simulation`,
      topic: 'OS Concurrency',
      tag: 'Sprint Complete · Rehearsal Ready',
      estTime: '45 minutes'
    });

    const vBadge = vStatus === 'verified'
      ? '<span class="badge badge-teal badge-gold-contrast" style="margin-bottom:8px;">✓ Verified Student Edition Active</span>'
      : (vStatus === 'pending'
        ? '<span class="badge badge-gold badge-gold-contrast" style="margin-bottom:8px;">Student Edition Active (Pending Verification)</span>'
        : '<span class="badge badge-coral badge-gold-contrast" style="margin-bottom:8px;">⚠️ Verification Action Required</span>');

    return `
      ${verificationBannerHtml}

      <!-- 1. Top Welcome & Readiness Banner -->
      <div class="dash-header-card">
        <div class="dash-header-info">
          ${vBadge}
          <h2>Welcome back, ${state.user.name}!</h2>
          <p>Target Role: <strong>${state.user.targetRole}</strong> at <strong>${state.user.targetCompany}</strong> · Timeline: <strong>${state.user.prepTimeline || '60 Days'}</strong></p>
        </div>
        <div class="dash-readiness-box">
          <div class="readiness-ring">${state.user.estimatedReadiness}%</div>
          <div>
            <div style="font-weight:700; font-size:1.05rem;">Estimated Readiness</div>
            <div style="font-size:0.75rem; color:#CBD5E1;">Live score across drills & mocks</div>
          </div>
        </div>
      </div>

      <!-- 2. Next Best Step Card -->
      <div class="next-step-card">
        <div class="next-step-left">
          <div class="next-step-icon">⚡</div>
          <div>
            <span class="badge badge-coral" style="margin-bottom:4px;">${nextStep.tag}</span>
            <h3 style="font-size:1.15rem; margin-bottom:2px;">${nextStep.title}</h3>
            <p style="font-size:0.875rem; color:var(--text-muted); margin:0;">
              Key screening topic for ${state.user.targetCompany}. Estimated time: ${nextStep.estTime}.
            </p>
          </div>
        </div>
        <button class="btn btn-primary" id="dash-start-step-btn" data-topic="${nextStep.topic}">
          ${firstPending ? 'Start Practice Drill →' : 'Launch Mock Interview →'}
        </button>
      </div>

      <!-- 3. Personalized Preparation: Roadmap & Skill Gaps Inline -->
      <div style="display:grid; grid-template-columns:1.2fr 1fr; gap:24px; margin-bottom:28px;">
        <!-- Current Study Sprint -->
        <div class="card" style="border-left:4px solid ${sprintProgress === 100 ? 'var(--color-teal)' : 'var(--color-gold)'};">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <div>
              <span class="badge ${sprintProgress === 100 ? 'badge-teal' : 'badge-gold'}" style="margin-bottom:4px;">${activeSprint ? activeSprint.title.split(':')[0] : 'Active Sprint'}</span>
              <h3 style="font-size:1.15rem;">${activeSprint ? activeSprint.title.split(':')[1] || activeSprint.title : 'Sprint Milestones'}</h3>
            </div>
            <span style="font-size:0.85rem; font-weight:700; color:${sprintProgress === 100 ? 'var(--color-teal)' : '#8C6A0A'};">${sprintProgress}% Done</span>
          </div>

          ${sprintProgress === 100 ? `
            <div style="background:var(--bg-mint); border:1px solid var(--border-mint); border-radius:var(--radius-md); padding:14px; margin-bottom:14px; text-align:center;">
              <strong style="color:var(--color-teal); font-size:0.95rem;">🎉 Sprint Completed! All milestones achieved.</strong>
              <div style="margin-top:8px;">
                <button class="btn btn-primary btn-sm" id="dash-advance-sprint-btn">Unlock Next Sprint →</button>
              </div>
            </div>
          ` : `
            <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:14px;">
              Check off tasks as you finish them to raise your company readiness:
            </p>
          `}

          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:16px;">
            ${activeSprint ? activeSprint.tasks.map(t => `
              <label style="display:flex; align-items:center; gap:10px; font-size:0.875rem; cursor:pointer;">
                <input type="checkbox" class="dash-sprint-task-chk" data-taskid="${t.id}" ${t.done ? 'checked' : ''} style="cursor:pointer; accent-color:var(--color-teal); width:16px; height:16px;">
                <span style="${t.done ? 'text-decoration:line-through; color:var(--text-muted);' : 'font-weight:600; color:var(--text-navy);'}">
                  ${t.name}
                </span>
              </label>
            `).join('') : ''}
          </div>
          <button class="btn btn-secondary btn-sm" id="dash-view-full-roadmap-btn">View Full Preparation Roadmap →</button>
        </div>

        <!-- Priority Skill Gaps Inline -->
        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <h3 style="font-size:1.15rem;">Priority Skill Gaps</h3>
            <button class="btn btn-ghost btn-sm" id="dash-view-all-gaps-btn">All Gaps (${state.user.skillGaps.length}) →</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${state.user.skillGaps.slice(0, 3).map(gap => `
              <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; background:var(--bg-ivory); border-radius:var(--radius-md);">
                <div>
                  <strong style="font-size:0.9rem;">${gap.name}</strong>
                  <div style="font-size:0.75rem; color:var(--text-muted);">${gap.domain} · Benchmark ${gap.reqProf}%</div>
                </div>
                <span class="badge ${gap.priority === 'High' ? 'badge-coral' : (gap.priority === 'Medium' ? 'badge-gold' : 'badge-teal')}" style="font-size:0.7rem;">
                  ${gap.priority}
                </span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- 4. Resume Summary & Quick Re-Upload Strip -->
      <div class="card" style="margin-bottom:28px; background:var(--bg-mint-light); border:1px solid var(--border-mint); padding:18px 24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:14px;">
          <div style="display:flex; align-items:center; gap:14px;">
            <span style="font-size:1.75rem;">📄</span>
            <div>
              <div style="font-weight:700; color:var(--text-navy); font-size:0.95rem;">
                ${state.onboardingData.resumeFile}
              </div>
              <div style="font-size:0.8125rem; color:var(--text-muted);">
                Analyzed for ${state.user.targetCompany} · ATS Match Score: <strong style="color:var(--color-teal);">${state.currentAtsScore || 78}/100</strong>
              </div>
            </div>
          </div>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-secondary btn-sm" id="dash-view-resume-results-btn">View Extracted Skills</button>
            <button class="btn btn-primary btn-sm" id="dash-update-resume-btn">Upload Updated Resume →</button>
          </div>
        </div>
      </div>

      <!-- 5. Bottom Section — Mock Interviews & Smart Revision Quick Launchers -->
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
        <!-- Mock Interviews Launcher -->
        <div class="card" style="border-top:4px solid var(--color-coral);">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="font-size:1.5rem;">🎙️</span>
              <h3 style="font-size:1.2rem;">Mock Interviews</h3>
            </div>
            <span class="badge badge-coral">Interview Rehearsal</span>
          </div>
          <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:16px;">
            Practice realistic technical, system design, or HR interview rounds with interactive AI follow-up probes.
          </p>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.8rem; color:var(--text-navy); font-weight:600;">${state.user.targetCompany} ${state.user.targetRole} Ready</span>
            <button class="btn btn-coral btn-sm" id="dash-launch-interview-btn">Launch Mock Interview →</button>
          </div>
        </div>

        <!-- Smart Revision Launcher -->
        <div class="card" style="border-top:4px solid var(--color-teal); background:#FAFDFC;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <span style="font-size:1.5rem;">⚡</span>
              <h3 style="font-size:1.2rem;">Smart Revision</h3>
            </div>
            <span class="badge badge-teal">Quick Revision</span>
          </div>
          <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:16px;">
            Review concise concept cheat sheets, take 5-minute micro-drills, and re-test past errors from your mistake log.
          </p>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.8rem; color:var(--text-navy); font-weight:600;">${state.errorLog.filter(e => e.status !== 'Mastered').length} Missed in Error Log</span>
            <button class="btn btn-primary btn-sm" id="dash-open-revision-btn">Open Smart Revision Hub →</button>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 6. INDEPENDENT SMART REVISION HUB (SCR-S01) — PILLAR 4
  // =========================================================================
  function renderSmartRevisionContent() {
    const topicData = revisionTopicsData[state.revisionActiveTopic] || revisionTopicsData['Database Indexing'];
    const searchQ = (state.revisionSearchQuery || '').toLowerCase();

    const allTopicKeys = Object.keys(revisionTopicsData);
    const filteredTopicKeys = allTopicKeys.filter(k => {
      if (!searchQ) return true;
      const t = revisionTopicsData[k];
      return k.toLowerCase().includes(searchQ) || t.domain.toLowerCase().includes(searchQ) || t.label.toLowerCase().includes(searchQ);
    });

    return `
      <div class="revision-header">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Pillar 4 · Independent Revision Hub</span>
            <h2>Smart Revision Hub (/revision)</h2>
          </div>
          <button class="btn btn-primary btn-sm" id="rev-rapid-test-btn">Take 10-Min Diagnostic Quiz ⏱️</button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:20px;">
          Independent topic revision: select any subject, study high-yield formulas, practice micro-drills, and retest questions from your error log without altering your overall preparation roadmap.
        </p>
      </div>

      <!-- Autonomous Topic Selector with Live Search -->
      <div class="card" style="margin-bottom:24px; padding:18px 24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:12px;">
          <label style="font-weight:700; font-size:0.9rem; color:var(--text-navy);">Topic Selector (5 Comprehensive Domains):</label>
          <div style="max-width:320px; width:100%;">
            <input type="text" id="rev-topic-search" class="form-input" placeholder="🔍 Search topics (e.g. Concurrency, DP, B-Trees)..." value="${state.revisionSearchQuery || ''}" style="padding:6px 12px; font-size:0.85rem;">
          </div>
        </div>

        <div style="display:flex; gap:8px; flex-wrap:wrap;" id="rev-topic-buttons-container">
          ${filteredTopicKeys.length === 0 ? `
            <span style="font-size:0.85rem; color:var(--text-muted);">No revision topics matching "${state.revisionSearchQuery}".</span>
          ` : filteredTopicKeys.map(key => {
            const isAct = state.revisionActiveTopic === key;
            return `
              <button class="btn ${isAct ? 'btn-primary' : 'btn-secondary'} btn-sm rev-topic-btn" data-topic="${key}">
                ${revisionTopicsData[key].label}
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Revision Navigation Tabs -->
      <div class="revision-tabs">
        <div class="revision-tab ${state.revisionActiveTab === 'cheatsheet' ? 'active' : ''}" data-tab="cheatsheet">Concept Cheat Sheet</div>
        <div class="revision-tab ${state.revisionActiveTab === 'drills' ? 'active' : ''}" data-tab="drills">5-Min Rapid Drill</div>
        <div class="revision-tab ${state.revisionActiveTab === 'quiz' ? 'active' : ''}" data-tab="quiz">10-Min Diagnostic Quiz</div>
        <div class="revision-tab ${state.revisionActiveTab === 'errorlog' ? 'active' : ''}" data-tab="errorlog">
          Mistake Error Log (${state.errorLog.filter(e => e.status !== 'Mastered').length})
        </div>
      </div>

      <!-- Tab Content Area -->
      <div id="revision-tab-content">
        ${renderRevisionTabBody()}
      </div>
    `;
  }

  function renderRevisionTabBody() {
    const topicData = revisionTopicsData[state.revisionActiveTopic] || revisionTopicsData['Database Indexing'];

    // 1. CONCEPT CHEAT SHEET TAB
    if (state.revisionActiveTab === 'cheatsheet') {
      const cs = topicData.cheatsheet;
      return `
        <div class="cheat-sheet-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:10px;">
            <div>
              <span class="badge badge-mint" style="margin-bottom:4px;">${topicData.domain} · ${topicData.badge}</span>
              <h3 style="font-size:1.25rem; margin:0;">High-Yield Concept Notes: ${topicData.name}</h3>
            </div>
            <button class="btn btn-primary btn-sm" id="jump-to-drill-btn">Start 5-Min Drill on this Topic →</button>
          </div>

          <!-- Formulas Grid -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:14px; margin-bottom:20px;">
            ${cs.formulas.map(f => `
              <div style="background:#FFFFFF; border:1px solid var(--border-light); border-radius:var(--radius-md); padding:12px 16px;">
                <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase;">${f.name}</div>
                <div style="font-size:0.95rem; font-weight:700; color:var(--color-teal); margin-top:4px;">${f.val}</div>
              </div>
            `).join('')}
          </div>

          <!-- ASCII Architectural Diagram -->
          <div style="background:#18324B; color:#E2E8F0; padding:18px; border-radius:var(--radius-md); font-family:monospace; font-size:0.85rem; line-height:1.45; overflow-x:auto; margin-bottom:20px;">
            <div style="color:var(--color-gold); font-weight:700; margin-bottom:8px; font-family:var(--font-sans);">📐 Structural / Execution Flow Diagram:</div>
            <pre style="margin:0; font-family:inherit;">${cs.asciiDiagram}</pre>
          </div>

          <!-- Key Notes Grid -->
          <div class="cheat-grid" style="margin-bottom:20px;">
            ${cs.keyNotes.map(n => `
              <div class="cheat-item">
                <strong style="color:var(--color-teal);">${n.title}</strong>
                <p style="font-size:0.85rem; margin-top:6px; color:var(--text-body); line-height:1.5;">${n.desc}</p>
              </div>
            `).join('')}
          </div>

          <!-- Interviewer Tip -->
          <div style="background:var(--bg-mint-light); border:1px solid var(--border-mint); border-radius:var(--radius-md); padding:14px 18px; display:flex; align-items:flex-start; gap:12px;">
            <span style="font-size:1.4rem;">💡</span>
            <div>
              <strong style="color:var(--text-navy); font-size:0.9rem;">Lead Examiner Tip:</strong>
              <p style="font-size:0.85rem; color:var(--text-body); margin:2px 0 0;">${cs.interviewTip}</p>
            </div>
          </div>
        </div>
      `;
    }

    // 2. 5-MIN RAPID DRILL TAB
    if (state.revisionActiveTab === 'drills') {
      const drills = topicData.drills || [];
      const qIdx = state.drillQuestionIndex || 0;
      const currentQ = drills[qIdx] || drills[0];

      if (state.drillCompleted) {
        let correctCount = 0;
        drills.forEach((q, idx) => {
          if (state.drillAnswers[idx] === q.correct) correctCount++;
        });
        const pct = Math.round((correctCount / drills.length) * 100);

        return `
          <div class="card" style="text-align:center; padding:40px 24px; max-width:640px; margin:0 auto;">
            <span style="font-size:3rem;">🏆</span>
            <h3 style="margin-top:12px; font-size:1.35rem; color:var(--text-navy);">5-Minute Rapid Drill Completed!</h3>
            <p style="color:var(--text-muted); font-size:0.95rem; margin-top:4px;">
              Topic: <strong>${topicData.name}</strong>
            </p>

            <div style="display:flex; justify-content:center; gap:24px; margin:24px 0;">
              <div style="padding:16px 24px; background:var(--bg-ivory); border-radius:var(--radius-md); border:1px solid var(--border-light);">
                <div style="font-size:0.8rem; color:var(--text-muted);">Score</div>
                <div style="font-size:1.75rem; font-weight:800; color:var(--color-teal);">${correctCount} / ${drills.length}</div>
              </div>
              <div style="padding:16px 24px; background:var(--bg-ivory); border-radius:var(--radius-md); border:1px solid var(--border-light);">
                <div style="font-size:0.8rem; color:var(--text-muted);">Accuracy</div>
                <div style="font-size:1.75rem; font-weight:800; color:${pct >= 66 ? 'var(--color-teal)' : 'var(--color-coral)'};">${pct}%</div>
              </div>
              <div style="padding:16px 24px; background:var(--bg-mint); border-radius:var(--radius-md); border:1px solid var(--border-mint);">
                <div style="font-size:0.8rem; color:var(--text-muted);">Readiness Impact</div>
                <div style="font-size:1.75rem; font-weight:800; color:var(--color-teal);">+2%</div>
              </div>
            </div>

            <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:24px;">
              ${pct < 100 ? 'Any missed questions have been automatically logged into your Mistake Error Log for re-testing.' : 'Flawless performance! All concepts in this drill mastered.'}
            </p>

            <div style="display:flex; justify-content:center; gap:12px;">
              <button class="btn btn-secondary" id="restart-drill-btn">Practice Drill Again</button>
              <button class="btn btn-primary" id="go-errorlog-btn">View Mistake Error Log (${state.errorLog.length}) →</button>
            </div>
          </div>
        `;
      }

      const isAnswered = state.drillSubmitted;
      const selectedOpt = state.drillAnswers[qIdx];
      const isCorrect = selectedOpt === currentQ.correct;

      return `
        <div class="card" style="max-width:760px; margin:0 auto;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <div>
              <span class="badge badge-coral" style="margin-bottom:4px;">5-Minute Practice Drill</span>
              <div style="font-size:0.85rem; color:var(--text-muted);">Topic: <strong>${topicData.name}</strong></div>
            </div>
            <span class="badge badge-navy" style="font-size:0.8rem;">Question ${qIdx + 1} of ${drills.length}</span>
          </div>

          <h3 style="font-size:1.1rem; margin-bottom:16px; color:var(--text-navy); line-height:1.5;">
            ${currentQ.question}
          </h3>

          <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:20px;">
            ${currentQ.options.map((opt, oIdx) => `
              <label style="display:flex; align-items:center; gap:12px; padding:12px 16px; border:1px solid ${selectedOpt === oIdx ? 'var(--color-teal)' : 'var(--border-light)'}; background:${selectedOpt === oIdx ? 'var(--bg-mint-light)' : '#FFFFFF'}; border-radius:var(--radius-md); cursor:pointer;">
                <input type="radio" name="drill-opt" value="${oIdx}" ${selectedOpt === oIdx ? 'checked' : ''} ${isAnswered ? 'disabled' : ''}>
                <span style="font-size:0.9rem; color:var(--text-navy);">${opt}</span>
              </label>
            `).join('')}
          </div>

          ${isAnswered ? `
            <div style="background:${isCorrect ? 'var(--bg-mint)' : 'var(--color-coral-light)'}; border:1px solid ${isCorrect ? 'var(--border-mint)' : 'var(--color-coral)'}; padding:16px; border-radius:var(--radius-md); margin-bottom:20px;">
              <strong style="color:${isCorrect ? 'var(--color-teal)' : 'var(--color-coral)'}; font-size:0.95rem;">
                ${isCorrect ? '✓ Correct!' : '✕ Incorrect Answer'}
              </strong>
              <p style="font-size:0.85rem; color:var(--text-body); margin:6px 0 0; line-height:1.5;">
                ${currentQ.explanation}
              </p>
              ${!isCorrect ? `
                <div style="margin-top:8px; font-size:0.8rem; color:var(--color-coral); font-weight:600;">
                  ⚡ Automatically logged to your Mistake Error Log for concept re-testing.
                </div>
              ` : ''}
            </div>
          ` : ''}

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              ${qIdx > 0 ? `<button class="btn btn-ghost btn-sm" id="prev-drill-q-btn">← Previous</button>` : ''}
            </div>
            <div style="display:flex; gap:10px;">
              ${!isAnswered ? `
                <button class="btn btn-primary" id="rev-submit-drill-btn" ${selectedOpt === undefined ? 'disabled' : ''}>
                  Submit Answer →
                </button>
              ` : `
                <button class="btn btn-primary" id="next-drill-q-btn">
                  ${qIdx < drills.length - 1 ? 'Next Question →' : 'View Drill Scorecard 🏆'}
                </button>
              `}
            </div>
          </div>
        </div>
      `;
    }

    // 3. 10-MIN DIAGNOSTIC QUIZ TAB
    if (state.revisionActiveTab === 'quiz') {
      if (state.quizSubmitted) {
        let qScore = 0;
        diagnosticQuizBank.forEach((q, idx) => {
          if (state.quizAnswers[idx] === q.correct) qScore++;
        });
        const qPct = Math.round((qScore / diagnosticQuizBank.length) * 100);

        return `
          <div class="card" style="max-width:760px; margin:0 auto; padding:32px;">
            <div style="text-align:center; margin-bottom:24px;">
              <span style="font-size:2.8rem;">📊</span>
              <h3 style="margin-top:10px; font-size:1.35rem; color:var(--text-navy);">10-Min Diagnostic Quiz Results</h3>
              <p style="color:var(--text-muted); font-size:0.9rem;">Screening assessment benchmarked against ${state.user.targetCompany}</p>
              
              <div style="display:inline-flex; align-items:center; gap:20px; background:var(--bg-mint); border:1px solid var(--border-mint); border-radius:var(--radius-lg); padding:16px 28px; margin-top:14px;">
                <div>
                  <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">Overall Score</div>
                  <div style="font-size:1.75rem; font-weight:800; color:var(--color-teal);">${qScore} / ${diagnosticQuizBank.length} (${qPct}%)</div>
                </div>
                <div style="border-left:1px solid var(--border-mint); padding-left:20px;">
                  <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase;">Performance Tier</div>
                  <div style="font-size:1.1rem; font-weight:700; color:var(--text-navy);">${qPct >= 75 ? 'Strong Screening Fit' : 'Requires Core Review'}</div>
                </div>
              </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:28px;">
              ${diagnosticQuizBank.map((q, idx) => {
                const userAns = state.quizAnswers[idx];
                const isPass = userAns === q.correct;
                return `
                  <div style="padding:14px 18px; border:1px solid ${isPass ? 'var(--border-mint)' : 'var(--color-coral)'}; background:${isPass ? '#FAFDFC' : 'var(--color-coral-light)'}; border-radius:var(--radius-md);">
                    <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                      <span class="badge ${isPass ? 'badge-teal' : 'badge-coral'}" style="font-size:0.7rem;">Q${idx + 1} · ${q.domain}</span>
                      <strong style="color:${isPass ? 'var(--color-teal)' : 'var(--color-coral)'}; font-size:0.85rem;">${isPass ? '✓ Correct' : '✕ Missed'}</strong>
                    </div>
                    <div style="font-weight:600; font-size:0.9rem; color:var(--text-navy); margin-bottom:6px;">${q.question}</div>
                    <div style="font-size:0.8125rem; color:var(--text-body);">${q.explanation}</div>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="display:flex; justify-content:center; gap:12px;">
              <button class="btn btn-secondary" id="retake-quiz-btn">Retake Quiz</button>
              <button class="btn btn-primary" id="quiz-done-btn">Return to Dashboard →</button>
            </div>
          </div>
        `;
      }

      return `
        <div class="card" style="max-width:760px; margin:0 auto;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; padding-bottom:14px; border-bottom:1px solid var(--border-light); flex-wrap:wrap; gap:10px;">
            <div>
              <span class="badge badge-teal" style="margin-bottom:4px;">Live Timed Assessment</span>
              <h3 style="margin:0; font-size:1.2rem;">10-Minute Core CS & DSA Diagnostic</h3>
            </div>
            <div style="display:flex; align-items:center; gap:8px; background:var(--bg-ivory); border:1px solid var(--border-light); padding:6px 14px; border-radius:var(--radius-full);">
              <span style="font-size:1.1rem;">⏱️</span>
              <span style="font-weight:700; color:var(--color-teal); font-family:monospace; font-size:1rem;" id="quiz-timer-display">09:42 Remaining</span>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:24px; margin-bottom:28px;">
            ${diagnosticQuizBank.map((q, idx) => `
              <div style="background:var(--bg-ivory); border:1px solid var(--border-light); border-radius:var(--radius-md); padding:16px 20px;">
                <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                  <span class="badge badge-navy" style="font-size:0.7rem;">Question ${idx + 1} of ${diagnosticQuizBank.length} · ${q.domain}</span>
                </div>
                <p style="font-size:0.95rem; font-weight:600; color:var(--text-navy); margin-bottom:14px;">
                  ${q.question}
                </p>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  ${q.options.map((opt, oIdx) => `
                    <label style="display:flex; align-items:center; gap:12px; padding:10px 14px; background:#FFFFFF; border:1px solid ${state.quizAnswers[idx] === oIdx ? 'var(--color-teal)' : 'var(--border-light)'}; border-radius:var(--radius-sm); cursor:pointer;">
                      <input type="radio" name="quiz-q-${idx}" value="${oIdx}" ${state.quizAnswers[idx] === oIdx ? 'checked' : ''}>
                      <span style="font-size:0.875rem; color:var(--text-navy);">${opt}</span>
                    </label>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span style="font-size:0.8rem; color:var(--text-muted);">Timed mock test mode — All answers submitted upon completion.</span>
            <button class="btn btn-primary btn-lg" id="submit-diagnostic-quiz-btn">Submit Diagnostic Quiz →</button>
          </div>
        </div>
      `;
    }

    // 4. MISTAKE ERROR LOG TAB
    if (state.revisionActiveTab === 'errorlog') {
      const filter = state.errorLogFilter || 'all';
      const allErrors = state.errorLog || [];
      const needsReviewCount = allErrors.filter(e => e.status !== 'Mastered').length;
      const masteredCount = allErrors.filter(e => e.status === 'Mastered').length;

      const filteredErrors = allErrors.filter(e => {
        if (filter === 'needs_review') return e.status !== 'Mastered';
        if (filter === 'mastered') return e.status === 'Mastered';
        return true;
      });

      return `
        <div>
          <!-- Filter Bar -->
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
            <div style="display:flex; gap:8px;">
              <button class="btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm err-filter-btn" data-errfilter="all">
                All Errors (${allErrors.length})
              </button>
              <button class="btn ${filter === 'needs_review' ? 'btn-primary' : 'btn-secondary'} btn-sm err-filter-btn" data-errfilter="needs_review">
                Needs Review (${needsReviewCount})
              </button>
              <button class="btn ${filter === 'mastered' ? 'btn-primary' : 'btn-secondary'} btn-sm err-filter-btn" data-errfilter="mastered">
                Mastered (${masteredCount})
              </button>
            </div>
            <span style="font-size:0.8rem; color:var(--text-muted);">
              Questions missed across assessments, mocks, and drills are logged here.
            </span>
          </div>

          ${filteredErrors.length === 0 ? `
            <div class="card" style="text-align:center; padding:48px 24px;">
              <span style="font-size:3rem;">🎉</span>
              <h3 style="margin-top:12px; font-size:1.25rem; color:var(--text-navy);">All Mistakes Mastered!</h3>
              <p style="color:var(--text-muted); font-size:0.9rem; max-width:440px; margin:8px auto 20px;">
                Your error log is clean. You have resolved all recorded errors and are primed for your ${state.user.targetCompany} interview.
              </p>
              <button class="btn btn-secondary btn-sm err-filter-btn" data-errfilter="all">View Complete Error History</button>
            </div>
          ` : `
            <div class="card" style="padding:0; overflow:hidden;">
              <table class="error-log-table">
                <thead>
                  <tr>
                    <th>Error ID</th>
                    <th>Topic</th>
                    <th>Missed Question & Core Concept</th>
                    <th>Origin</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  ${filteredErrors.map(err => {
                    const isM = err.status === 'Mastered';
                    return `
                      <tr>
                        <td><strong>${err.id}</strong></td>
                        <td><span class="badge badge-mint">${err.topic}</span></td>
                        <td>
                          <div style="font-weight:600; color:var(--text-navy);">${err.question}</div>
                          ${err.hint ? `<div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">Hint: ${err.hint}</div>` : ''}
                        </td>
                        <td><span style="font-size:0.8rem; color:var(--text-muted);">${err.missedIn}</span></td>
                        <td>
                          <span class="badge ${isM ? 'badge-teal' : 'badge-coral'}">
                            ${isM ? '✓ Mastered' : 'Needs Review'}
                          </span>
                        </td>
                        <td>
                          <button class="btn ${isM ? 'btn-ghost' : 'btn-secondary'} btn-sm retest-err-btn" data-id="${err.id}">
                            ${isM ? 'Review' : 'Re-test ⚡'}
                          </button>
                        </td>
                      </tr>
                    `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          `}
        </div>
      `;
    }

    return '';
  }

  function attachRevisionEventListeners() {
    // Live Topic Search
    const searchInput = document.getElementById('rev-topic-search');
    searchInput?.addEventListener('input', (e) => {
      state.revisionSearchQuery = e.target.value;
      render();
      // Keep focus on input after re-render
      const newInp = document.getElementById('rev-topic-search');
      if (newInp) {
        newInp.focus();
        newInp.selectionStart = newInp.selectionEnd = newInp.value.length;
      }
    });

    document.querySelectorAll('.rev-topic-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.revisionActiveTopic = btn.getAttribute('data-topic');
        state.drillQuestionIndex = 0;
        state.drillSubmitted = false;
        state.drillCompleted = false;
        render();
      });
    });

    document.querySelectorAll('.revision-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        state.revisionActiveTab = tab.getAttribute('data-tab');
        render();
      });
    });

    document.getElementById('rev-rapid-test-btn')?.addEventListener('click', () => {
      state.revisionActiveTab = 'quiz';
      render();
    });

    document.getElementById('jump-to-drill-btn')?.addEventListener('click', () => {
      state.revisionActiveTab = 'drills';
      state.drillQuestionIndex = 0;
      state.drillSubmitted = false;
      state.drillCompleted = false;
      render();
    });

    // 5-Min Drill Listeners
    const topicData = revisionTopicsData[state.revisionActiveTopic] || revisionTopicsData['Database Indexing'];
    const drills = topicData.drills || [];
    const qIdx = state.drillQuestionIndex || 0;

    document.querySelectorAll('input[name="drill-opt"]').forEach(opt => {
      opt.addEventListener('change', (e) => {
        state.drillAnswers[qIdx] = parseInt(e.target.value, 10);
        const submitBtn = document.getElementById('rev-submit-drill-btn');
        if (submitBtn) submitBtn.disabled = false;
      });
    });

    document.getElementById('rev-submit-drill-btn')?.addEventListener('click', () => {
      state.drillSubmitted = true;
      const currentQ = drills[qIdx];
      const selected = state.drillAnswers[qIdx];
      // If incorrect, add to mistake error log if not already there
      if (currentQ && selected !== currentQ.correct) {
        if (!state.errorLog.some(e => e.question === currentQ.question)) {
          state.errorLog.unshift({
            id: `ERR-${state.errorLog.length + 1}`,
            topic: topicData.name,
            question: currentQ.question,
            missedIn: '5-Min Rapid Drill',
            status: 'Needs Review',
            options: currentQ.options,
            correct: currentQ.correct,
            hint: currentQ.explanation
          });
        }
      }
      render();
    });

    document.getElementById('prev-drill-q-btn')?.addEventListener('click', () => {
      if (state.drillQuestionIndex > 0) {
        state.drillQuestionIndex--;
        state.drillSubmitted = state.drillAnswers[state.drillQuestionIndex] !== undefined;
        render();
      }
    });

    document.getElementById('next-drill-q-btn')?.addEventListener('click', () => {
      if (state.drillQuestionIndex < drills.length - 1) {
        state.drillQuestionIndex++;
        state.drillSubmitted = state.drillAnswers[state.drillQuestionIndex] !== undefined;
        render();
      } else {
        state.drillCompleted = true;
        state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 2);
        render();
      }
    });

    document.getElementById('restart-drill-btn')?.addEventListener('click', () => {
      state.drillQuestionIndex = 0;
      state.drillAnswers = {};
      state.drillSubmitted = false;
      state.drillCompleted = false;
      render();
    });

    document.getElementById('go-errorlog-btn')?.addEventListener('click', () => {
      state.revisionActiveTab = 'errorlog';
      render();
    });

    // 10-Min Diagnostic Quiz Listeners
    diagnosticQuizBank.forEach((q, idx) => {
      document.querySelectorAll(`input[name="quiz-q-${idx}"]`).forEach(opt => {
        opt.addEventListener('change', (e) => {
          state.quizAnswers[idx] = parseInt(e.target.value, 10);
        });
      });
    });

    document.getElementById('submit-diagnostic-quiz-btn')?.addEventListener('click', () => {
      state.quizSubmitted = true;
      state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 3);
      render();
    });

    document.getElementById('retake-quiz-btn')?.addEventListener('click', () => {
      state.quizSubmitted = false;
      state.quizAnswers = {};
      render();
    });

    document.getElementById('quiz-done-btn')?.addEventListener('click', () => {
      navigate('/dashboard');
    });

    // Error Log Listeners
    document.querySelectorAll('.err-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.errorLogFilter = btn.getAttribute('data-errfilter');
        render();
      });
    });

    document.querySelectorAll('.retest-err-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        state.activeRetestError = id;
        state.retestSelectedOption = null;
        state.retestSubmitted = false;
        render();
      });
    });
  }

  // =========================================================================
  // 7. PILLAR 1: RESUME INTELLIGENCE (SCR-D01, SCR-D02, SCR-D03)
  // =========================================================================
  function renderResumeUploadContent() {
    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Pillar 1 · Resume Ingestion</span>
            <h2>Resume Upload & ATS Compatibility (SCR-D01)</h2>
          </div>
          <button class="btn btn-secondary btn-sm" id="view-extracted-results-btn">View Latest Extracted Profile →</button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Ingest your academic or technical resume. Our AI parser extracts verified skills, audits project impact, and calculates initial baseline alignment with ${state.user.targetCompany}.
        </p>

        <div class="card" style="margin-bottom:28px;">
          <div class="dropzone-box" id="active-resume-dropzone" style="padding:48px 24px;">
            <div style="font-size:2.75rem; margin-bottom:12px;">📄</div>
            <div style="font-size:1.15rem; font-weight:700; color:var(--text-navy);">${state.onboardingData.resumeFile}</div>
            <p style="color:var(--text-muted); font-size:0.875rem; margin-top:6px;">
              PDF or DOCX format · Maximum file size 10MB
            </p>
            <div style="display:flex; justify-content:center; gap:12px; margin-top:20px;">
              <button class="btn btn-primary" id="start-analysis-btn">Begin AI Resume Analysis →</button>
            </div>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:20px;">
          <div class="card">
            <h4>ATS Keyword & Pattern Match</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:6px;">
              Cross-references keywords with official ${state.user.targetCompany} ${state.user.targetRole} benchmarks.
            </p>
          </div>
          <div class="card">
            <h4>Project Depth Verification</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:6px;">
              Audits full stack and distributed system complexity, identifying architecture gaps.
            </p>
          </div>
          <div class="card">
            <h4>Skill-Gap Mapping</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-top:6px;">
              Directly feeds missing competencies into your Personalized Preparation Roadmap.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  function attachResumeUploadEventListeners() {
    document.getElementById('view-extracted-results-btn')?.addEventListener('click', () => navigate('/resume/results/latest'));
    document.getElementById('start-analysis-btn')?.addEventListener('click', () => {
      state.analyzingProgress = 25;
      navigate('/resume/analyzing/job-101');
    });
  }

  function renderResumeAnalyzingContent() {
    const p = state.analyzingProgress;
    return `
      <div>
        <div style="text-align:center; max-width:640px; margin:40px auto 30px;">
          <span class="badge badge-teal" style="margin-bottom:8px;">AI Parsing Engine · SCR-D02</span>
          <h2>Analyzing Your Resume</h2>
          <p style="color:var(--text-muted); font-size:0.95rem;">
            Extracting competencies, evaluating ATS criteria, and cross-referencing benchmarks.
          </p>
        </div>

        <div class="card" style="max-width:680px; margin:0 auto; padding:36px;">
          <!-- Progress Bar -->
          <div style="margin-bottom:30px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:700; font-size:0.875rem;">
              <span>Overall Analysis Progress</span>
              <span style="color:var(--color-teal);">${p}%</span>
            </div>
            <div class="competency-bar-track" style="height:12px;">
              <div class="competency-bar-fill" style="width:${p}%; background:var(--color-teal);"></div>
            </div>
          </div>

          <!-- 4 Extraction Stages -->
          <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:32px;">
            <div style="display:flex; align-items:center; gap:14px; padding:12px; background:${p >= 25 ? 'var(--bg-mint)' : 'var(--bg-ivory)'}; border-radius:var(--radius-md);">
              <span style="font-size:1.2rem;">${p >= 25 ? '✓' : '○'}</span>
              <div style="flex-grow:1;">
                <strong>1. Text & Structural Extraction</strong>
                <div style="font-size:0.8rem; color:var(--text-muted);">PDF tokenized · Contact details & academic credentials validated</div>
              </div>
              <span class="badge ${p >= 25 ? 'badge-teal' : 'badge-navy'}">${p >= 25 ? 'Completed' : 'Queued'}</span>
            </div>

            <div style="display:flex; align-items:center; gap:14px; padding:12px; background:${p >= 50 ? 'var(--bg-mint)' : 'var(--bg-ivory)'}; border-radius:var(--radius-md);">
              <span style="font-size:1.2rem;">${p >= 50 ? '✓' : '○'}</span>
              <div style="flex-grow:1;">
                <strong>2. Technical Skill & Tool Categorization</strong>
                <div style="font-size:0.8rem; color:var(--text-muted);">Discovered languages, databases, framework proficiencies</div>
              </div>
              <span class="badge ${p >= 50 ? 'badge-teal' : 'badge-navy'}">${p >= 50 ? 'Completed' : (p === 25 ? 'In Progress' : 'Queued')}</span>
            </div>

            <div style="display:flex; align-items:center; gap:14px; padding:12px; background:${p >= 75 ? 'var(--bg-mint)' : 'var(--bg-ivory)'}; border-radius:var(--radius-md);">
              <span style="font-size:1.2rem;">${p >= 75 ? '✓' : '○'}</span>
              <div style="flex-grow:1;">
                <strong>3. Project Depth & Architectural Analysis</strong>
                <div style="font-size:0.8rem; color:var(--text-muted);">Asynchronous queues, distributed patterns, test coverage metrics</div>
              </div>
              <span class="badge ${p >= 75 ? 'badge-teal' : 'badge-navy'}">${p >= 75 ? 'Completed' : (p === 50 ? 'In Progress' : 'Queued')}</span>
            </div>

            <div style="display:flex; align-items:center; gap:14px; padding:12px; background:${p >= 100 ? 'var(--bg-mint)' : 'var(--bg-ivory)'}; border-radius:var(--radius-md);">
              <span style="font-size:1.2rem;">${p >= 100 ? '✓' : '○'}</span>
              <div style="flex-grow:1;">
                <strong>4. Target Benchmark Calibration</strong>
                <div style="font-size:0.8rem; color:var(--text-muted);">Calculated match score vs ${state.user.targetCompany} rubrics</div>
              </div>
              <span class="badge ${p >= 100 ? 'badge-teal' : 'badge-navy'}">${p >= 100 ? 'Completed' : (p === 75 ? 'In Progress' : 'Queued')}</span>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button class="btn btn-secondary btn-sm" id="step-simulation-btn">
              ${p < 100 ? `Advance Simulation (+25%)` : `Simulation Complete`}
            </button>
            <button class="btn btn-primary" id="view-profile-results-btn" ${p < 100 ? '' : ''}>
              ${p < 100 ? `Skip to Profile Review →` : `Review Extracted Profile →`}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function attachResumeAnalyzingEventListeners() {
    document.getElementById('step-simulation-btn')?.addEventListener('click', () => {
      if (state.analyzingProgress < 100) {
        state.analyzingProgress += 25;
        if (state.analyzingProgress >= 100) {
          state.currentAtsScore = 85;
          state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 3);
          triggerToast('AI Resume Ingestion Complete: ATS Match Score updated to 85/100 (+3% Readiness boost)!');
        }
        render();
      }
    });

    document.getElementById('view-profile-results-btn')?.addEventListener('click', () => {
      if (state.analyzingProgress < 100) {
        state.analyzingProgress = 100;
        state.currentAtsScore = 85;
        state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 3);
      }
      navigate('/resume/results/job-101');
    });
  }

  function renderResumeResultsContent() {
    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Profile Verification · SCR-D03</span>
            <h2>Extracted Profile Review & Skill Calibration</h2>
          </div>
          <button class="btn btn-primary" id="confirm-profile-dashboard-btn">Confirm Profile & Go to Dashboard →</button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Review and verify extracted technical capabilities. Add missing skills or remove false detections before roadmap generation.
        </p>

        <!-- ATS Score Banner -->
        <div class="card" style="background:var(--bg-mint); border:1px solid var(--border-mint); margin-bottom:24px; padding:20px 28px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
          <div>
            <h3 style="color:var(--color-teal); margin-bottom:4px;">ATS Match Score: ${state.currentAtsScore || 78} / 100</h3>
            <p style="font-size:0.875rem; color:var(--text-navy);">
              Strong baseline for <strong>${state.user.targetCompany} · ${state.user.targetRole}</strong>. Core competencies verified against target rubric.
            </p>
          </div>
          <button class="btn btn-secondary btn-sm" id="jump-to-skillgaps-btn">View Full Skill-Gap Breakdown →</button>
        </div>

        <!-- Categorized Skill Tag Clouds -->
        <div class="card" style="margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
            <h3>Verified Skills by Domain</h3>
            <div style="display:flex; gap:8px; align-items:center;">
              <select id="new-skill-cat-select" class="form-select" style="width:130px; padding:6px 10px; font-size:0.85rem; border-radius:var(--radius-sm); border:1px solid var(--border-light);">
                <option value="Languages">Languages</option>
                <option value="Frameworks">Frameworks</option>
                <option value="Databases">Databases</option>
                <option value="Tools">Tools</option>
              </select>
              <input type="text" id="new-skill-input" class="form-input" placeholder="e.g. Docker, Redis..." style="width:170px; padding:6px 12px; font-size:0.85rem;">
              <button class="btn btn-secondary btn-sm" id="add-skill-chip-btn">+ Add Skill</button>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:20px;">
            ${Object.keys(state.skillCategories).map(cat => `
              <div style="background:var(--bg-ivory); border-radius:var(--radius-md); padding:16px; border:1px solid var(--border-light);">
                <div style="font-weight:700; font-size:0.85rem; color:var(--text-navy); margin-bottom:10px; text-transform:uppercase;">
                  ${cat}
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  ${state.skillCategories[cat].map(s => `
                    <span class="badge badge-mint" style="display:inline-flex; align-items:center; gap:6px; font-size:0.8rem; padding:6px 10px; text-transform:none;">
                      ${s}
                      <span class="remove-skill-tag-btn" data-category="${cat}" data-skill="${s}" style="cursor:pointer; font-weight:800; color:var(--color-coral);" title="Remove skill">✕</span>
                    </span>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Extracted Projects -->
        <div class="card">
          <h3 style="margin-bottom:16px;">Verified Project Architectures</h3>
          <div style="display:flex; flex-direction:column; gap:16px;">
            ${state.projects.map(prj => `
              <div style="padding:16px; border:1px solid var(--border-light); border-radius:var(--radius-md); background:#FFFFFF;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="font-size:1rem; color:var(--text-navy);">${prj.title}</strong>
                  <span class="badge badge-navy">${prj.tech}</span>
                </div>
                <p style="font-size:0.875rem; color:var(--text-body); line-height:1.5;">${prj.summary}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function attachResumeResultsEventListeners() {
    document.getElementById('confirm-profile-dashboard-btn')?.addEventListener('click', () => navigate('/dashboard'));
    document.getElementById('jump-to-skillgaps-btn')?.addEventListener('click', () => navigate('/skill-gaps'));

    document.getElementById('add-skill-chip-btn')?.addEventListener('click', () => {
      const input = document.getElementById('new-skill-input');
      const catSelect = document.getElementById('new-skill-cat-select');
      const val = input ? input.value.trim() : '';
      const chosenCat = catSelect ? catSelect.value : 'Languages';
      if (val) {
        if (!state.skillCategories[chosenCat]) {
          state.skillCategories[chosenCat] = [];
        }
        if (!state.skillCategories[chosenCat].includes(val)) {
          state.skillCategories[chosenCat].push(val);
        }
        if (!state.user.verifiedSkills.includes(val)) {
          state.user.verifiedSkills.push(val);
        }

        const lower = val.toLowerCase();
        const matchedGap = state.user.skillGaps.find(g => {
          const gapName = (g.name || g.skill || '').toLowerCase();
          return gapName.includes(lower) || lower.includes(gapName);
        });
        if (matchedGap && matchedGap.priority !== 'Matched') {
          matchedGap.userProf = Math.max(matchedGap.userProf, matchedGap.reqProf + 5);
          matchedGap.priority = 'Matched';
          state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 2);
          triggerToast(`Verified skill "${val}" resolved skill gap "${matchedGap.name || matchedGap.skill}"! Readiness boosted to ${state.user.estimatedReadiness}%.`);
        } else {
          triggerToast(`Added "${val}" to verified technical skills.`);
        }

        input.value = '';
        render();
      }
    });

    document.querySelectorAll('.remove-skill-tag-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const cat = btn.getAttribute('data-category');
        const s = btn.getAttribute('data-skill');
        if (cat && s && state.skillCategories[cat]) {
          state.skillCategories[cat] = state.skillCategories[cat].filter(item => item !== s);
          state.user.verifiedSkills = state.user.verifiedSkills.filter(item => item !== s);
          triggerToast(`Removed "${s}" from profile.`);
          render();
        }
      });
    });
  }

  // =========================================================================
  // 8. PROFILE & PROFILE EDITOR (SCR-E01, SCR-E02)
  // =========================================================================
  function renderProfileContent() {
    const v = state.user.verificationStatus;
    const vBadge = v === 'verified' ? 'badge-teal' : (v === 'pending' ? 'badge-gold' : 'badge-coral');
    const vText = v === 'verified' ? '✓ Verified Student' : (v === 'pending' ? '⏳ Verification In Progress' : '⚠️ Verification Unsuccessful');
    const initials = getUserInitials(state.user.name);
    const avatarHtml = state.user.avatar
      ? `<img src="${state.user.avatar}" alt="${state.user.name}" style="width:68px; height:68px; border-radius:var(--radius-full); object-fit:cover; border:2px solid var(--border-mint);">`
      : `<div style="width:68px; height:68px; border-radius:var(--radius-full); background:var(--bg-mint); color:var(--color-teal); display:flex; align-items:center; justify-content:center; font-size:1.75rem; font-weight:800; border:1px solid var(--border-mint);">${initials}</div>`;

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Student Profile · SCR-E01</span>
            <h2>Candidate Profile & Academic Portfolio</h2>
          </div>
          <div style="display:flex; gap:12px;">
            <button class="btn btn-secondary btn-sm" id="toggle-verify-state-btn">Toggle Verification Status Preview</button>
            <button class="btn btn-primary btn-sm" id="edit-profile-btn">Edit Profile (SCR-E02) →</button>
          </div>
        </div>

        <!-- Student Header Card -->
        <div class="card" style="margin-bottom:24px; padding:28px;">
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:20px;">
            <div style="display:flex; align-items:center; gap:20px;">
              ${avatarHtml}
              <div>
                <h3 style="font-size:1.4rem; margin-bottom:4px;">${state.user.name}</h3>
                <div style="color:var(--text-muted); font-size:0.9rem; margin-bottom:6px;">${state.user.institution} · Roll: ${state.onboardingData.rollNumber}</div>
                <div style="display:flex; flex-wrap:wrap; gap:16px; font-size:0.875rem; color:var(--text-body); margin-bottom:10px;">
                  <span>📧 ${state.user.email}</span>
                  <span>📱 ${state.user.phone || '+91 98765 43210'}</span>
                </div>
                <div style="display:flex; align-items:center; flex-wrap:wrap; gap:8px;">
                  <span class="badge ${vBadge}">${vText}</span>
                  <span class="badge badge-navy">Target: ${state.user.targetCompany}</span>
                </div>
              </div>
            </div>

            <div style="text-align:right;">
              <div style="font-size:0.8125rem; color:var(--text-muted);">Estimated Readiness Gauge</div>
              <div style="font-size:1.85rem; font-weight:800; color:var(--color-teal);">${state.user.estimatedReadiness}%</div>
            </div>
          </div>

          <!-- Social & Coding Profiles Strip -->
          <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:20px; padding-top:16px; border-top:1px solid var(--border-light);">
            <a href="${state.user.linkedin?.startsWith('http') ? state.user.linkedin : 'https://' + (state.user.linkedin || 'linkedin.com')}" target="_blank" rel="noopener noreferrer" class="profile-social-badge">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25c-.97 0-1.75.79-1.75 1.76s.78 1.76 1.75 1.76 1.75-.79 1.75-1.76-.78-1.76-1.75-1.76Z"/></svg>
              <span>${state.user.linkedin || 'LinkedIn'}</span>
              <span style="font-size:0.75rem; color:var(--text-muted);">↗</span>
            </a>
            <a href="${state.user.github?.startsWith('http') ? state.user.github : 'https://' + (state.user.github || 'github.com')}" target="_blank" rel="noopener noreferrer" class="profile-social-badge">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>
              <span>${state.user.github || 'GitHub'}</span>
              <span style="font-size:0.75rem; color:var(--text-muted);">↗</span>
            </a>
            <a href="${state.user.leetcode?.startsWith('http') ? state.user.leetcode : 'https://' + (state.user.leetcode || 'leetcode.com')}" target="_blank" rel="noopener noreferrer" class="profile-social-badge">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .666-1.794l3.76-4.025 5.312-5.696a1.376 1.376 0 0 0-.285-2.222A1.365 1.365 0 0 0 13.483 0zm-2.88 7.283a1.378 1.378 0 0 0-.003 1.954l4.269 4.264a1.378 1.378 0 0 0 1.95-.003 1.378 1.378 0 0 0 .003-1.954l-4.269-4.264a1.378 1.378 0 0 0-1.95.003zm-.81 5.92a1.378 1.378 0 0 0-.003 1.954l2.134 2.132a1.378 1.378 0 0 0 1.95-.003 1.378 1.378 0 0 0 .003-1.954l-2.134-2.132a1.378 1.378 0 0 0-1.95.003z"/></svg>
              <span>${state.user.leetcode || 'LeetCode'}</span>
              <span style="font-size:0.75rem; color:var(--text-muted);">↗</span>
            </a>
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
          <!-- Academic Record -->
          <div class="card">
            <h4 style="margin-bottom:14px;">Academic Record</h4>
            <div style="display:flex; flex-direction:column; gap:10px; font-size:0.9rem;">
              <div><strong>Degree & Branch:</strong> ${state.onboardingData.degree} · ${state.onboardingData.branch}</div>
              <div><strong>Graduation Year:</strong> ${state.onboardingData.graduationYear} (Final Year)</div>
              <div><strong>Cumulative CGPA:</strong> ${state.onboardingData.cgpa} / 10.0</div>
              <div><strong>Institutional Status:</strong> Institutional documents reviewed under Student-First policy</div>
            </div>

            <!-- Studied College Subjects -->
            <div style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border-light);">
              <div style="font-size:0.8125rem; font-weight:700; color:var(--text-navy); margin-bottom:8px;">Studied College Subjects:</div>
              <div style="display:flex; flex-wrap:wrap; gap:6px;">
                ${(state.onboardingData.studiedSubjects || []).map(s => `
                  <span class="badge badge-mint" style="font-size:0.75rem; text-transform:none;">${s}</span>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- Active Certifications -->
          <div class="card">
            <h4 style="margin-bottom:14px;">Certifications & Coursework</h4>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${(state.onboardingData.certificatesList || []).map(c => `
                <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 12px; background:var(--bg-ivory); border-radius:var(--radius-sm); font-size:0.85rem;">
                  <div>
                    <strong>${c.name}</strong>
                    <div style="font-size:0.75rem; color:var(--text-muted); margin-top:2px;">${c.issuer || 'Institutional'} ${c.file ? `· 📄 ${c.file}` : ''}</div>
                  </div>
                  <span class="badge badge-teal">Verified</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- Resume Documents History Table -->
        <div class="card" style="margin-top:24px; padding:0; overflow:hidden;">
          <div style="padding:16px 20px; border-bottom:1px solid var(--border-light); font-weight:700;">Uploaded Resumes & Parsing History</div>
          <table class="error-log-table">
            <thead>
              <tr>
                <th>Document Name</th>
                <th>Upload Date</th>
                <th>ATS Baseline</th>
                <th>Target Role Match</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${state.onboardingData.resumeFile}</strong></td>
                <td>20 Nov 2026</td>
                <td><span class="badge badge-teal">78 / 100</span></td>
                <td>Amazon SDE-1</td>
                <td><button class="btn btn-secondary btn-sm" id="reparse-resume-table-btn">Reparse / Re-upload</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function attachProfileEventListeners() {
    document.getElementById('edit-profile-btn')?.addEventListener('click', () => navigate('/profile/edit'));
    document.getElementById('reparse-resume-table-btn')?.addEventListener('click', () => navigate('/resume/upload'));

    document.getElementById('toggle-verify-state-btn')?.addEventListener('click', () => {
      if (state.user.verificationStatus === 'pending') state.user.verificationStatus = 'verified';
      else if (state.user.verificationStatus === 'verified') state.user.verificationStatus = 'unsuccessful';
      else state.user.verificationStatus = 'pending';
      render();
    });
  }

  function renderProfileEditContent() {
    const tab = state.profileEditActiveTab;
    const initials = getUserInitials(state.user.name);

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Editor · SCR-E02</span>
            <h2>Edit Candidate Profile</h2>
          </div>
          <button class="btn btn-secondary btn-sm" id="exit-edit-profile-btn">← Cancel / Back to Profile</button>
        </div>

        <!-- Profile Edit Tabs -->
        <div class="revision-tabs">
          <div class="revision-tab ${tab === 'personal' ? 'active' : ''}" data-edittab="personal">Personal Details</div>
          <div class="revision-tab ${tab === 'academics' ? 'active' : ''}" data-edittab="academics">Academics</div>
          <div class="revision-tab ${tab === 'skills' ? 'active' : ''}" data-edittab="skills">Skills & Tools</div>
          <div class="revision-tab ${tab === 'projects' ? 'active' : ''}" data-edittab="projects">Projects</div>
        </div>

        <div class="card" style="max-width:720px;">
          <form id="profile-edit-form">
            ${tab === 'personal' ? `
              <div style="display:flex; align-items:center; gap:20px; margin-bottom:24px; padding:16px; background:var(--bg-ivory); border:1px solid var(--border-light); border-radius:var(--radius-md);">
                <div id="edit-avatar-preview-box" style="width:72px; height:72px; border-radius:50%; overflow:hidden; display:flex; align-items:center; justify-content:center; background:var(--bg-mint); border:2px solid var(--border-mint); flex-shrink:0;">
                  ${state.user.avatar ? `<img src="${state.user.avatar}" alt="${state.user.name}" style="width:100%; height:100%; object-fit:cover;">` : `<span style="font-size:1.75rem; font-weight:800; color:var(--color-teal);">${initials}</span>`}
                </div>
                <div>
                  <div style="font-weight:700; margin-bottom:4px;">Profile Photo</div>
                  <div style="font-size:0.8125rem; color:var(--text-muted); margin-bottom:10px;">Recommended: Square JPG or PNG, max 2MB. Updates in sidebar immediately.</div>
                  <input type="file" id="edit-avatar-file-input" accept="image/*" style="display:none;">
                  <div style="display:flex; gap:8px;">
                    <button type="button" class="btn btn-secondary btn-sm" id="edit-change-avatar-btn">📷 Change Photo</button>
                    ${state.user.avatar ? `<button type="button" class="btn btn-ghost btn-sm" id="edit-remove-avatar-btn" style="color:var(--color-coral);">Remove Photo</button>` : ''}
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label">Full Name</label>
                <input type="text" class="form-input" id="edit-name" value="${state.user.name}" required>
              </div>
              <div class="form-group">
                <label class="form-label">College Email</label>
                <input type="email" class="form-input" id="edit-email" value="${state.user.email}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Mobile Number</label>
                <input type="tel" class="form-input" id="edit-phone" value="${state.user.phone || ''}" placeholder="+91 98765 43210">
              </div>
              <div class="form-group">
                <label class="form-label">LinkedIn Profile URL</label>
                <input type="text" class="form-input" id="edit-linkedin" value="${state.user.linkedin || ''}" placeholder="linkedin.com/in/username">
              </div>
              <div class="form-group">
                <label class="form-label">GitHub Profile URL</label>
                <input type="text" class="form-input" id="edit-github" value="${state.user.github || ''}" placeholder="github.com/username">
              </div>
              <div class="form-group">
                <label class="form-label">LeetCode Profile URL</label>
                <input type="text" class="form-input" id="edit-leetcode" value="${state.user.leetcode || ''}" placeholder="leetcode.com/u/username">
              </div>
            ` : ''}

            ${tab === 'academics' ? `
              <div class="form-group">
                <label class="form-label">College / University</label>
                <input type="text" class="form-input" id="edit-college" value="${state.user.institution}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Degree & Branch</label>
                <input type="text" class="form-input" id="edit-degree" value="${state.onboardingData.degree}" required>
              </div>
              <div class="form-group">
                <label class="form-label">Cumulative CGPA</label>
                <input type="text" class="form-input" id="edit-cgpa" value="${state.onboardingData.cgpa}" required>
              </div>
            ` : ''}

            ${tab === 'skills' ? `
              <div class="form-group">
                <label class="form-label">Verified Core Skills (Comma Separated)</label>
                <input type="text" class="form-input" id="edit-skills-flat" value="${state.user.verifiedSkills.join(', ')}">
                <div class="form-helper">Changes update your skill-gap diagnostic matrix in real time.</div>
              </div>
            ` : ''}

            ${tab === 'projects' ? `
              <div class="form-group">
                <label class="form-label">Project 1 Title</label>
                <input type="text" class="form-input" id="edit-project-title" value="${state.projects[0].title}">
              </div>
              <div class="form-group">
                <label class="form-label">Project 1 Architectural Summary</label>
                <textarea class="form-textarea" id="edit-project-summary" rows="3">${state.projects[0].summary}</textarea>
              </div>
            ` : ''}

            <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:24px;">
              <button type="button" class="btn btn-secondary" id="cancel-profile-edit-btn">Cancel</button>
              <button type="submit" class="btn btn-primary">Save Profile Changes →</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  function attachProfileEditEventListeners() {
    document.getElementById('exit-edit-profile-btn')?.addEventListener('click', () => navigate('/profile'));
    document.getElementById('cancel-profile-edit-btn')?.addEventListener('click', () => navigate('/profile'));

    document.querySelectorAll('.revision-tab[data-edittab]').forEach(tab => {
      tab.addEventListener('click', () => {
        state.profileEditActiveTab = tab.getAttribute('data-edittab');
        render();
      });
    });

    const fileInput = document.getElementById('edit-avatar-file-input');
    document.getElementById('edit-change-avatar-btn')?.addEventListener('click', () => {
      fileInput?.click();
    });

    fileInput?.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          state.user.avatar = ev.target.result;
          const preview = document.getElementById('edit-avatar-preview-box');
          if (preview) {
            preview.innerHTML = `<img src="${state.user.avatar}" alt="${state.user.name}" style="width:100%; height:100%; object-fit:cover;">`;
          }
          render();
        };
        reader.readAsDataURL(e.target.files[0]);
      }
    });

    document.getElementById('edit-remove-avatar-btn')?.addEventListener('click', () => {
      state.user.avatar = '';
      render();
    });

    document.getElementById('profile-edit-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('edit-name');
      const emailInput = document.getElementById('edit-email');
      const phoneInput = document.getElementById('edit-phone');
      const linkedinInput = document.getElementById('edit-linkedin');
      const githubInput = document.getElementById('edit-github');
      const leetcodeInput = document.getElementById('edit-leetcode');
      const collegeInput = document.getElementById('edit-college');
      const degreeInput = document.getElementById('edit-degree');
      const cgpaInput = document.getElementById('edit-cgpa');
      const skillsInput = document.getElementById('edit-skills-flat');
      const projectTitleInput = document.getElementById('edit-project-title');
      const projectSummaryInput = document.getElementById('edit-project-summary');

      if (nameInput) {
        state.user.name = nameInput.value.trim();
        state.onboardingData.fullName = state.user.name;
      }
      if (emailInput) state.user.email = emailInput.value.trim();
      if (phoneInput) state.user.phone = phoneInput.value.trim();
      if (linkedinInput) state.user.linkedin = linkedinInput.value.trim();
      if (githubInput) state.user.github = githubInput.value.trim();
      if (leetcodeInput) state.user.leetcode = leetcodeInput.value.trim();

      if (collegeInput) state.user.institution = collegeInput.value.trim();
      if (degreeInput) state.onboardingData.degree = degreeInput.value.trim();
      if (cgpaInput) state.onboardingData.cgpa = cgpaInput.value.trim();
      if (skillsInput) {
        state.user.verifiedSkills = skillsInput.value.split(',').map(s => s.trim()).filter(Boolean);
      }
      if (projectTitleInput && state.projects[0]) {
        state.projects[0].title = projectTitleInput.value.trim();
      }
      if (projectSummaryInput && state.projects[0]) {
        state.projects[0].summary = projectSummaryInput.value.trim();
      }

      navigate('/profile');
    });
  }

  // =========================================================================
  // 9. TARGET ALIGNMENT & SELECTION (SCR-F01)
  // =========================================================================
  function renderTargetSelectionContent() {
    const profile = companyProfiles[state.user.targetCompany] || companyProfiles['Amazon'];
    const pattern = profile.hiringPattern || [];

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Target Alignment · SCR-F01</span>
            <h2>Target Company & Role Alignment</h2>
          </div>
          <button class="btn btn-primary btn-sm" id="view-skillgaps-from-target-btn">Analyze Skill Gaps (${state.user.skillGaps.length}) →</button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Select your target employer to recalibrate question frequency, ATS benchmarks, and mock interview rubric standards across your dashboard and roadmap.
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-bottom:28px;">
          <!-- Target Switcher Card -->
          <div class="card">
            <h3 style="margin-bottom:16px;">Select Target Configuration</h3>
            <div class="form-group">
              <label class="form-label">Target Company</label>
              <select class="form-select" id="target-company-select">
                <option value="Amazon" ${state.user.targetCompany === 'Amazon' ? 'selected' : ''}>Amazon (Tier-1 Product)</option>
                <option value="Microsoft" ${state.user.targetCompany === 'Microsoft' ? 'selected' : ''}>Microsoft (Enterprise Cloud & AI)</option>
                <option value="Google" ${state.user.targetCompany === 'Google' ? 'selected' : ''}>Google (L3 Software Engineer)</option>
                <option value="TCS Digital" ${state.user.targetCompany === 'TCS Digital' ? 'selected' : ''}>TCS Digital / Prime Drive</option>
                <option value="Infosys / Cognizant" ${state.user.targetCompany === 'Infosys / Cognizant' ? 'selected' : ''}>Infosys Specialist Programmer</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Target Role</label>
              <select class="form-select" id="target-role-select">
                <option value="Software Development Engineer I (SDE-1)" ${state.user.targetRole.includes('SDE-1') ? 'selected' : ''}>Software Development Engineer I (SDE-1)</option>
                <option value="Software Engineer (L59/L60)" ${state.user.targetRole.includes('L59') ? 'selected' : ''}>Software Engineer (L59/L60)</option>
                <option value="Software Engineer (L3)" ${state.user.targetRole.includes('L3') ? 'selected' : ''}>Software Engineer (L3)</option>
                <option value="Digital Cadre Systems Engineer" ${state.user.targetRole.includes('Digital') ? 'selected' : ''}>Digital Cadre Systems Engineer</option>
                <option value="Specialist Programmer (Power Programmer)" ${state.user.targetRole.includes('Specialist') ? 'selected' : ''}>Specialist Programmer (Power Programmer)</option>
                <option value="Full Stack Developer" ${state.user.targetRole === 'Full Stack Developer' ? 'selected' : ''}>Full Stack Developer</option>
                <option value="Backend Software Engineer" ${state.user.targetRole === 'Backend Software Engineer' ? 'selected' : ''}>Backend Software Engineer</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">Preparation Timeline</label>
              <select class="form-select" id="target-timeline-select">
                <option value="30 Days" ${state.user.prepTimeline === '30 Days' ? 'selected' : ''}>30 Days (Accelerated Sprint)</option>
                <option value="60 Days" ${(state.user.prepTimeline === '60 Days' || !state.user.prepTimeline) ? 'selected' : ''}>60 Days (Balanced Campus Prep)</option>
                <option value="90 Days" ${state.user.prepTimeline === '90 Days' ? 'selected' : ''}>90 Days (Comprehensive Foundation)</option>
              </select>
            </div>

            <div style="background:var(--bg-mint-light); border:1px solid var(--border-mint); border-radius:var(--radius-md); padding:14px; margin-bottom:18px;">
              <div style="font-weight:700; color:var(--text-navy); font-size:0.875rem; margin-bottom:4px;">Benchmark Target Rubric:</div>
              <div style="font-size:0.8125rem; color:var(--text-body);" id="target-benchmark-desc">
                ${profile.benchmarkDesc}
              </div>
            </div>

            <button class="btn btn-primary btn-block" id="apply-target-change-btn" ${state.targetRecalibrating ? 'disabled' : ''}>
              ${state.targetRecalibrating ? '⚡ Calibrating Company Rubrics...' : 'Save Target & Recalibrate →'}
            </button>
          </div>

          <!-- Interview Pattern Card -->
          <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <h3 style="margin:0;">Hiring Pattern: ${state.user.targetCompany}</h3>
              <span class="badge badge-navy">ATS Threshold: ${profile.atsScore}/100</span>
            </div>
            <div style="display:flex; flex-direction:column; gap:12px; font-size:0.875rem;" id="target-hiring-pattern-box">
              ${pattern.map(p => `
                <div style="padding:12px 14px; background:var(--bg-ivory); border-radius:var(--radius-md); border:1px solid var(--border-light);">
                  <strong style="color:var(--text-navy);">${p.round}</strong>
                  <p style="color:var(--text-muted); margin:4px 0 0; font-size:0.825rem;">${p.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachTargetSelectionEventListeners() {
    document.getElementById('view-skillgaps-from-target-btn')?.addEventListener('click', () => navigate('/skill-gaps'));

    const compSelect = document.getElementById('target-company-select');
    compSelect?.addEventListener('change', (e) => {
      const selectedComp = e.target.value;
      const profile = companyProfiles[selectedComp];
      if (profile) {
        const descEl = document.getElementById('target-benchmark-desc');
        const patternBox = document.getElementById('target-hiring-pattern-box');
        const roleSelect = document.getElementById('target-role-select');

        if (descEl) descEl.innerText = profile.benchmarkDesc;
        if (roleSelect) roleSelect.value = profile.targetRole;
        if (patternBox && profile.hiringPattern) {
          patternBox.innerHTML = profile.hiringPattern.map(p => `
            <div style="padding:12px 14px; background:var(--bg-ivory); border-radius:var(--radius-md); border:1px solid var(--border-light);">
              <strong style="color:var(--text-navy);">${p.round}</strong>
              <p style="color:var(--text-muted); margin:4px 0 0; font-size:0.825rem;">${p.desc}</p>
            </div>
          `).join('');
        }
      }
    });

    document.getElementById('apply-target-change-btn')?.addEventListener('click', () => {
      const comp = document.getElementById('target-company-select');
      const role = document.getElementById('target-role-select');
      const timeline = document.getElementById('target-timeline-select');

      const compVal = comp ? comp.value : state.user.targetCompany;
      const roleVal = role ? role.value : state.user.targetRole;
      const timelineVal = timeline ? timeline.value : (state.user.prepTimeline || '60 Days');

      state.targetRecalibrating = true;
      render();

      setTimeout(() => {
        state.user.targetCompany = compVal;
        state.user.targetRole = roleVal;
        state.user.prepTimeline = timelineVal;

        const profile = companyProfiles[compVal];
        if (profile) {
          state.user.estimatedReadiness = profile.baseReadiness;
          state.currentAtsScore = profile.atsScore;
          state.user.skillGaps = cloneData(profile.skillGaps);
          state.roadmapSprints = cloneData(profile.sprints);
          state.activeNextStep = cloneData(profile.nextBestStep);
        }

        state.targetRecalibrating = false;
        state.toastMessage = `✓ Target recalibrated to ${state.user.targetCompany} (${state.user.targetRole}) with tailored ${timelineVal} roadmap!`;
        navigate('/dashboard');
      }, 800);
    });
  }

  // =========================================================================
  // 10. SKILL-GAP DIAGNOSTIC (SCR-H01)
  // =========================================================================
  function renderSkillGapsContent() {
    const tab = state.skillGapsTab || 'all';
    const allGaps = state.user.skillGaps || [];

    const totalCount = allGaps.length;
    const coreCount = allGaps.filter(g => g.domain === 'Core CS').length;
    const dsaCount = allGaps.filter(g => g.domain.includes('DSA')).length;
    const sysCount = allGaps.filter(g => g.domain === 'System Design').length;
    const highCount = allGaps.filter(g => g.priority === 'High').length;
    const matchedCount = allGaps.filter(g => g.priority === 'Matched').length;

    let filteredGaps = allGaps.filter(g => {
      if (tab === 'core_cs') return g.domain === 'Core CS';
      if (tab === 'dsa') return g.domain.includes('DSA');
      if (tab === 'system_design') return g.domain === 'System Design';
      return true;
    });

    if (state.showCriticalGapsOnly) {
      filteredGaps = filteredGaps.filter(g => g.priority === 'High');
    }

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-coral" style="margin-bottom:6px;">Diagnostic Intelligence · SCR-H01</span>
            <h2>Skill-Gap Diagnostic Matrix</h2>
          </div>
          <button class="btn btn-primary btn-sm" id="recalc-roadmap-from-gaps-btn">Generate Recalibrated Roadmap →</button>
        </div>

        <!-- Fit Summary Banner -->
        <div class="card" style="background:var(--bg-mint); border:1px solid var(--border-mint); padding:20px 24px; margin-bottom:24px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
            <div>
              <h3 style="color:var(--text-navy); margin-bottom:4px;">
                ${matchedCount} Matched Competencies · ${allGaps.length - matchedCount} Priority Gaps
              </h3>
              <p style="font-size:0.875rem; color:var(--text-body); margin:0;">
                Benchmarked against <strong>${state.user.targetCompany} (${state.user.targetRole})</strong> rubric expectations.
              </p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <span class="badge badge-coral">${highCount} Critical High-Priority</span>
              <span class="badge badge-teal">${matchedCount} Verified Matched</span>
            </div>
          </div>
        </div>

        <!-- Domain Filter Tabs & Critical Toggle -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
          <div class="revision-tabs" style="margin-bottom:0;">
            <div class="revision-tab ${tab === 'all' ? 'active' : ''}" data-gaptab="all">All Domains (${totalCount})</div>
            <div class="revision-tab ${tab === 'core_cs' ? 'active' : ''}" data-gaptab="core_cs">Core CS (${coreCount})</div>
            <div class="revision-tab ${tab === 'dsa' ? 'active' : ''}" data-gaptab="dsa">DSA & Algorithms (${dsaCount})</div>
            <div class="revision-tab ${tab === 'system_design' ? 'active' : ''}" data-gaptab="system_design">System Design (${sysCount})</div>
          </div>

          <label class="critical-gaps-switch">
            <input type="checkbox" id="toggle-critical-gaps" ${state.showCriticalGapsOnly ? 'checked' : ''}>
            <span>Show Critical Gaps Only</span>
          </label>
        </div>

        <!-- Competency Comparison Bars -->
        <div class="card">
          ${filteredGaps.length === 0 ? `
            <div style="text-align:center; padding:48px 24px;">
              <span style="font-size:3rem;">🎉</span>
              <h3 style="margin-top:12px; color:var(--text-navy); font-size:1.25rem;">Zero Skill Gaps in this Category!</h3>
              <p style="color:var(--text-muted); max-width:440px; margin:8px auto 20px; font-size:0.9rem;">
                Your verified proficiency meets or exceeds all ${state.user.targetCompany} benchmark thresholds for this category.
              </p>
              <button class="btn btn-secondary btn-sm" id="reset-gaps-filter-btn">Reset Filters to View All Competencies</button>
            </div>
          ` : `
            <div style="display:flex; flex-direction:column; gap:20px;">
              ${filteredGaps.map(g => {
                const delta = g.userProf >= g.reqProf ? `+${g.userProf - g.reqProf}% (Matched)` : `-${g.reqProf - g.userProf}%`;
                const pClass = g.priority === 'High' ? 'badge-coral' : (g.priority === 'Medium' ? 'badge-gold' : 'badge-teal');
                const barColor = g.priority === 'High' ? 'var(--color-coral)' : (g.priority === 'Medium' ? 'var(--color-gold)' : 'var(--color-teal)');

                return `
                  <div class="competency-item">
                    <div class="competency-header">
                      <div>
                        <strong>${g.name}</strong>
                        <span class="badge badge-navy" style="font-size:0.7rem; margin-left:8px;">${g.domain}</span>
                      </div>
                      <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                        <span style="font-size:0.8125rem; color:var(--text-muted);">
                          Proficiency: <strong style="color:var(--color-teal);">${g.userProf}%</strong> / Target: <strong>${g.reqProf}%</strong>
                          <span style="margin-left:6px; font-weight:700; color:${g.userProf >= g.reqProf ? 'var(--color-teal)' : 'var(--color-coral)'};">(${delta})</span>
                        </span>
                        <span class="badge ${pClass}">
                          ${g.priority === 'Matched' ? '✓ Matched' : `${g.priority} Priority`}
                        </span>
                      </div>
                    </div>

                    <div class="competency-bar-track" style="margin:8px 0 12px;">
                      <div class="competency-bar-fill" style="width:${g.userProf}%; background:${barColor};"></div>
                      <div class="competency-benchmark-pin" style="left:${g.reqProf}%;" title="Target Benchmark (${g.reqProf}%)"></div>
                    </div>

                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                      <span style="font-size:0.75rem; color:var(--text-muted);">
                        Pin denotes ${state.user.targetCompany} requirement threshold.
                      </span>
                      <div style="display:flex; gap:8px;">
                        <button class="btn btn-secondary btn-sm gap-revise-btn" data-topic="${g.actionTopic || 'Database Indexing'}">
                          Revise Topic →
                        </button>
                        <button class="btn btn-primary btn-sm gap-quickcheck-btn" data-gapid="${g.id}">
                          Quick Check ⚡
                        </button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>
      </div>
    `;
  }

  function attachSkillGapsEventListeners() {
    document.getElementById('recalc-roadmap-from-gaps-btn')?.addEventListener('click', () => navigate('/roadmap'));

    document.querySelectorAll('.revision-tab[data-gaptab]').forEach(tab => {
      tab.addEventListener('click', () => {
        state.skillGapsTab = tab.getAttribute('data-gaptab');
        render();
      });
    });

    document.getElementById('toggle-critical-gaps')?.addEventListener('change', (e) => {
      state.showCriticalGapsOnly = e.target.checked;
      render();
    });

    document.getElementById('reset-gaps-filter-btn')?.addEventListener('click', () => {
      state.skillGapsTab = 'all';
      state.showCriticalGapsOnly = false;
      render();
    });

    document.querySelectorAll('.gap-revise-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const topic = btn.getAttribute('data-topic') || 'Database Indexing';
        state.revisionActiveTopic = topic;
        state.revisionActiveTab = 'cheatsheet';
        navigate('/revision');
      });
    });

    document.querySelectorAll('.gap-quickcheck-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeQuickCheckGap = btn.getAttribute('data-gapid');
        state.quickCheckSelectedOption = null;
        state.quickCheckSubmitted = false;
        render();
      });
    });
  }

  // =========================================================================
  // 11. PERSONALIZED ROADMAP (SCR-I01)
  // =========================================================================
  function renderRoadmapContent() {
    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-gold" style="margin-bottom:6px;">Pillar 2 · Adaptive Roadmap (SCR-I01)</span>
            <h2>Personalized Preparation Roadmap</h2>
          </div>
          <button class="btn btn-primary btn-sm" id="recalc-roadmap-action-btn">
            ${state.roadmapRecalculating ? 'Recalculating...' : '⚡ Recalculate Roadmap from Newest Results'}
          </button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Dynamic milestone sprints tailored to your verified background and ${state.user.targetCompany} interview timelines.
        </p>

        <!-- Sprints Accordion List -->
        <div style="display:flex; flex-direction:column; gap:18px;">
          ${state.roadmapSprints.map(s => `
            <div class="card" style="border-left:5px solid ${s.status === 'Completed' ? 'var(--color-teal)' : (s.status === 'In Progress' ? 'var(--color-gold)' : 'var(--border-light)')};">
              <div style="display:flex; justify-content:space-between; align-items:center; cursor:pointer;" class="sprint-header-toggle" data-sprintid="${s.id}">
                <div>
                  <div style="display:flex; align-items:center; gap:10px;">
                    <h3 style="font-size:1.15rem;">${s.title}</h3>
                    <span class="badge ${s.status === 'Completed' ? 'badge-teal' : (s.status === 'In Progress' ? 'badge-gold' : 'badge-navy')}">
                      ${s.status}
                    </span>
                  </div>
                  <div style="font-size:0.8125rem; color:var(--text-muted); margin-top:4px;">
                    Sprint Completion: <strong>${s.progress}%</strong>
                  </div>
                </div>
                <div style="font-size:1.2rem; color:var(--text-navy); font-weight:700;">
                  ${s.expanded ? '▲' : '▼'}
                </div>
              </div>

              ${s.expanded ? `
                <div style="margin-top:18px; padding-top:16px; border-top:1px solid var(--border-light);">
                  <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:16px;">
                    ${s.tasks.map((t, idx) => `
                      <label style="display:flex; align-items:center; gap:12px; font-size:0.9rem; cursor:pointer;">
                        <input type="checkbox" class="sprint-task-checkbox" data-sprintid="${s.id}" data-taskidx="${idx}" ${t.done ? 'checked' : ''}>
                        <span style="${t.done ? 'text-decoration:line-through; color:var(--text-muted);' : 'font-weight:600; color:var(--text-navy);'}">
                          ${t.name}
                        </span>
                      </label>
                    `).join('')}
                  </div>
                  ${s.status === 'In Progress' ? `
                    <button class="btn btn-primary btn-sm" id="sprint-go-revision-btn">
                      Revise In-Progress Concepts in Smart Revision →
                    </button>
                  ` : ''}
                </div>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function attachRoadmapEventListeners() {
    document.getElementById('sprint-go-revision-btn')?.addEventListener('click', () => navigate('/revision'));

    document.querySelectorAll('.sprint-header-toggle').forEach(header => {
      header.addEventListener('click', () => {
        const id = parseInt(header.getAttribute('data-sprintid'), 10);
        const sprint = state.roadmapSprints.find(s => s.id === id);
        if (sprint) {
          sprint.expanded = !sprint.expanded;
          render();
        }
      });
    });

    document.querySelectorAll('.sprint-task-checkbox').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const sprintId = parseInt(chk.getAttribute('data-sprintid'), 10);
        const taskIdx = parseInt(chk.getAttribute('data-taskidx'), 10);
        const sprint = state.roadmapSprints.find(s => s.id === sprintId);
        if (sprint && sprint.tasks[taskIdx]) {
          sprint.tasks[taskIdx].done = e.target.checked;
          const completedCount = sprint.tasks.filter(t => t.done).length;
          sprint.progress = Math.round((completedCount / sprint.tasks.length) * 100);
          if (sprint.progress === 100) sprint.status = 'Completed';
          else if (sprint.progress > 0) sprint.status = 'In Progress';
          render();
        }
      });
    });

    document.getElementById('recalc-roadmap-action-btn')?.addEventListener('click', () => {
      state.roadmapRecalculating = true;
      render();
      setTimeout(() => {
        state.roadmapRecalculating = false;
        state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 3);
        render();
      }, 700);
    });
  }

  // =========================================================================
  // 12. PRACTICE MODULES: DSA & CODE WORKSPACE (SCR-J01, SCR-J02)
  // =========================================================================
  function renderDsaLibraryContent() {
    let filtered = state.dsaProblems.filter(p => {
      if (state.dsaTopicFilter !== 'all' && p.topic !== state.dsaTopicFilter) return false;
      if (state.dsaDifficultyFilter !== 'all' && p.difficulty !== state.dsaDifficultyFilter) return false;
      if (state.dsaSearchQuery && !p.title.toLowerCase().includes(state.dsaSearchQuery.toLowerCase())) return false;
      return true;
    });

    if (state.dsaPrioritizeWeak) {
      filtered.sort((a, b) => (b.weak ? 1 : 0) - (a.weak ? 1 : 0));
    }

    const solvedCount = state.dsaProblems.filter(p => p.solved).length;
    const totalCount = state.dsaProblems.length;

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Technical Practice · SCR-J01</span>
            <h2>DSA & Coding Problem Library</h2>
          </div>
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="badge badge-mint" style="font-size:0.85rem; padding:6px 12px;">${solvedCount}/${totalCount} Solved</span>
            <button class="btn btn-primary btn-sm" id="dsa-quick-solve-btn">Launch Recommended Problem →</button>
          </div>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Targeted algorithmic problem solving calibrated for ${state.user.targetCompany} technical rounds.
        </p>

        <!-- Controls Bar -->
        <div class="card" style="margin-bottom:24px; padding:20px;">
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
              <input type="text" id="dsa-search-input" class="form-input" placeholder="Search problems (e.g. LRU, Dijkstra)..." value="${state.dsaSearchQuery}" style="max-width:320px;">
              
              <div style="display:flex; gap:6px; flex-wrap:wrap;">
                <button class="btn ${state.dsaTopicFilter === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm dsa-topic-btn" data-topic="all">All Topics</button>
                <button class="btn ${state.dsaTopicFilter === 'Arrays' ? 'btn-primary' : 'btn-secondary'} btn-sm dsa-topic-btn" data-topic="Arrays">Arrays</button>
                <button class="btn ${state.dsaTopicFilter === 'Trees' ? 'btn-primary' : 'btn-secondary'} btn-sm dsa-topic-btn" data-topic="Trees">Trees</button>
                <button class="btn ${state.dsaTopicFilter === 'Graphs' ? 'btn-primary' : 'btn-secondary'} btn-sm dsa-topic-btn" data-topic="Graphs">Graphs</button>
                <button class="btn ${state.dsaTopicFilter === 'Dynamic Programming' ? 'btn-primary' : 'btn-secondary'} btn-sm dsa-topic-btn" data-topic="Dynamic Programming">DP</button>
              </div>

              <div style="margin-left:auto; display:flex; align-items:center; gap:8px;">
                <label style="display:flex; align-items:center; gap:8px; font-size:0.85rem; font-weight:700; color:var(--text-navy); cursor:pointer;">
                  <input type="checkbox" id="dsa-toggle-weak" ${state.dsaPrioritizeWeak ? 'checked' : ''}>
                  Prioritize My Weak Areas
                </label>
              </div>
            </div>
          </div>
        </div>

        <!-- Problems Table or Empty State -->
        ${filtered.length === 0 ? `
          <div class="card" style="text-align:center; padding:48px 24px;">
            <div style="font-size:2.5rem; margin-bottom:12px;">🔍</div>
            <h3 style="margin-bottom:8px;">No Problems Found Matching Filters</h3>
            <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:20px;">
              No questions match your current search "${state.dsaSearchQuery}" or topic/difficulty filter combinations.
            </p>
            <button class="btn btn-secondary btn-sm" id="dsa-reset-filters-btn">Reset All Filters</button>
          </div>
        ` : `
          <div class="card" style="padding:0; overflow:hidden;">
            <table class="error-log-table">
              <thead>
                <tr>
                  <th style="width:60px;">Status</th>
                  <th>Problem Title</th>
                  <th>Topic</th>
                  <th>Difficulty</th>
                  <th>Company Tag</th>
                  <th style="text-align:right;">Action</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(p => `
                  <tr>
                    <td>${p.solved ? '✅' : '⭕'}</td>
                    <td>
                      <strong>${p.title}</strong>
                      ${p.weak ? `<span class="badge badge-coral" style="font-size:0.65rem; margin-left:6px;">Weak Area</span>` : ''}
                    </td>
                    <td><span class="badge badge-mint">${p.topic}</span></td>
                    <td>
                      <span class="badge ${p.difficulty === 'Hard' ? 'badge-coral' : (p.difficulty === 'Medium' ? 'badge-gold' : 'badge-teal')}">
                        ${p.difficulty}
                      </span>
                    </td>
                    <td style="font-size:0.8rem; color:var(--text-muted);">${p.company}</td>
                    <td style="text-align:right;">
                      <button class="btn btn-primary btn-sm open-problem-btn" data-problemid="${p.id}">${p.solved ? 'Review / Solve →' : 'Solve →'}</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
  }

  function attachDsaLibraryEventListeners() {
    document.getElementById('dsa-quick-solve-btn')?.addEventListener('click', () => {
      const rec = state.dsaProblems.find(p => !p.solved || p.weak) || state.dsaProblems[0];
      navigate(`/dsa/${rec.id}`);
    });

    document.getElementById('dsa-reset-filters-btn')?.addEventListener('click', () => {
      state.dsaSearchQuery = '';
      state.dsaTopicFilter = 'all';
      state.dsaDifficultyFilter = 'all';
      state.dsaPrioritizeWeak = false;
      render();
    });

    document.getElementById('dsa-search-input')?.addEventListener('input', (e) => {
      state.dsaSearchQuery = e.target.value;
      render();
    });

    document.querySelectorAll('.dsa-topic-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.dsaTopicFilter = btn.getAttribute('data-topic');
        render();
      });
    });

    document.getElementById('dsa-toggle-weak')?.addEventListener('change', (e) => {
      state.dsaPrioritizeWeak = e.target.checked;
      render();
    });

    document.querySelectorAll('.open-problem-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-problemid') || 'two-sum';
        navigate(`/dsa/${id}`);
      });
    });
  }

  function renderCodeWorkspaceContent() {
    const rawId = state.currentRoute.replace('/dsa/', '').trim();
    const problemId = rawId || 'two-sum';
    const problem = state.dsaProblems.find(p => p.id === problemId) || state.dsaProblems[0];
    state.activeDsaProblemId = problem.id;

    const lang = state.codeWorkspaceLang || 'python';
    const codeKey = `${problem.id}_${lang}`;
    if (state.dsaUserCode[codeKey] === undefined) {
      state.dsaUserCode[codeKey] = problem.starterCode[lang] || '';
    }
    const currentCode = state.dsaUserCode[codeKey];

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; align-items:center; gap:12px;">
            <button class="btn btn-secondary btn-sm" id="back-to-dsa-list-btn">← Back to DSA Library</button>
            <span class="badge badge-gold">${problem.company} Frequent</span>
            ${problem.solved ? '<span class="badge badge-teal">✅ Solved</span>' : '<span class="badge badge-navy">⭕ Unsolved</span>'}
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button class="btn btn-secondary btn-sm" id="toggle-hints-btn">
              💡 ${state.codeHintsOpen ? 'Hide Hints' : 'AI Conceptual Hint'}
            </button>
            <button class="btn btn-secondary btn-sm" id="load-optimal-code-btn" title="Quick demo: loads working optimal implementation">
              ⚡ Load Optimal Solution
            </button>
            <button class="btn btn-secondary btn-sm" id="run-code-btn">▶ Run Test Cases</button>
            <button class="btn btn-primary btn-sm" id="submit-code-btn">Submit Solution ✓</button>
          </div>
        </div>

        <!-- Collapsible Progressive Hints -->
        ${state.codeHintsOpen ? `
          <div class="card" style="background:var(--bg-mint); border:1px solid var(--border-mint); margin-bottom:16px; padding:16px 20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <strong>Progressive Hint ${state.activeHintIndex + 1} of 3</strong>
              <div style="display:flex; gap:6px;">
                <button class="btn btn-secondary btn-sm prev-hint-btn" ${state.activeHintIndex === 0 ? 'disabled' : ''}>← Prev</button>
                <button class="btn btn-secondary btn-sm next-hint-btn" ${state.activeHintIndex === 2 ? 'disabled' : ''}>Next →</button>
              </div>
            </div>
            <p style="font-size:0.875rem; color:var(--text-navy);">
              ${problem.hints[state.activeHintIndex]}
            </p>
          </div>
        ` : ''}

        <!-- Dual-Pane Workspace -->
        <div class="code-workspace-container">
          <!-- Left Pane: Problem Description -->
          <div class="code-problem-panel">
            <h3 style="margin-bottom:8px;">${problem.title}</h3>
            <div style="margin-bottom:16px; display:flex; gap:8px;">
              <span class="badge ${problem.difficulty === 'Hard' ? 'badge-coral' : (problem.difficulty === 'Medium' ? 'badge-gold' : 'badge-teal')}">Difficulty: ${problem.difficulty}</span>
              <span class="badge badge-mint">${problem.topic}</span>
            </div>
            <p style="font-size:0.9rem; color:var(--text-body); line-height:1.6; margin-bottom:16px;">
              ${problem.description}
            </p>

            <div style="margin-bottom:16px;">
              ${problem.examples.map((ex, idx) => `
                <div style="background:var(--bg-ivory); border-radius:var(--radius-md); padding:12px; margin-bottom:10px; font-family:var(--font-mono); font-size:0.8125rem; border:1px solid var(--border-light);">
                  <strong>Example ${idx + 1}:</strong><br>
                  Input: <code>${ex.input}</code><br>
                  Output: <code>${ex.output}</code><br>
                  Explanation: ${ex.explanation}
                </div>
              `).join('')}
            </div>

            <div style="font-size:0.85rem; color:var(--text-muted); margin-top:auto; padding-top:12px; border-top:1px solid var(--border-light);">
              <strong>Constraints:</strong><br>
              ${problem.constraints.map(c => `• ${c}<br>`).join('')}
            </div>
          </div>

          <!-- Right Pane: Code Editor + Test Console -->
          <div class="code-editor-panel">
            <div class="code-editor-toolbar">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="font-size:0.8rem; font-weight:700; color:var(--text-navy);">Language:</span>
                <select class="form-select" id="code-lang-select" style="padding:4px 8px; font-size:0.8rem; width:130px;">
                  <option value="python" ${state.codeWorkspaceLang === 'python' ? 'selected' : ''}>Python 3</option>
                  <option value="java" ${state.codeWorkspaceLang === 'java' ? 'selected' : ''}>Java 17</option>
                  <option value="cpp" ${state.codeWorkspaceLang === 'cpp' ? 'selected' : ''}>C++ 20</option>
                  <option value="javascript" ${state.codeWorkspaceLang === 'javascript' ? 'selected' : ''}>JavaScript</option>
                </select>
              </div>
              <span style="font-size:0.75rem; color:var(--text-muted);">Auto-saved in session</span>
            </div>

            <textarea class="code-textarea" id="active-code-editor" spellcheck="false">${currentCode}</textarea>

            <div class="code-test-console">
              <div class="console-tab-header">
                <button class="console-tab-btn active">Execution Console</button>
              </div>
              <pre style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-navy); margin:0; white-space:pre-wrap;">${state.codeOutputConsole}</pre>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachCodeWorkspaceEventListeners() {
    const rawId = state.currentRoute.replace('/dsa/', '').trim();
    const problemId = rawId || 'two-sum';
    const problem = state.dsaProblems.find(p => p.id === problemId) || state.dsaProblems[0];
    const lang = state.codeWorkspaceLang || 'python';
    const codeKey = `${problem.id}_${lang}`;

    document.getElementById('back-to-dsa-list-btn')?.addEventListener('click', () => navigate('/dsa'));

    document.getElementById('toggle-hints-btn')?.addEventListener('click', () => {
      state.codeHintsOpen = !state.codeHintsOpen;
      render();
    });

    document.querySelector('.prev-hint-btn')?.addEventListener('click', () => {
      if (state.activeHintIndex > 0) {
        state.activeHintIndex--;
        render();
      }
    });

    document.querySelector('.next-hint-btn')?.addEventListener('click', () => {
      if (state.activeHintIndex < 2) {
        state.activeHintIndex++;
        render();
      }
    });

    document.getElementById('code-lang-select')?.addEventListener('change', (e) => {
      const editor = document.getElementById('active-code-editor');
      if (editor) {
        state.dsaUserCode[codeKey] = editor.value;
      }
      state.codeWorkspaceLang = e.target.value;
      render();
    });

    document.getElementById('active-code-editor')?.addEventListener('input', (e) => {
      state.dsaUserCode[codeKey] = e.target.value;
    });

    document.getElementById('load-optimal-code-btn')?.addEventListener('click', () => {
      const opt = problem.optimalSolution[state.codeWorkspaceLang] || '';
      state.dsaUserCode[codeKey] = opt;
      state.codeOutputConsole = `⚡ Optimal solution loaded for ${problem.title} (${state.codeWorkspaceLang.toUpperCase()}).\nClick '▶ Run Test Cases' to verify edge cases.`;
      render();
    });

    document.getElementById('run-code-btn')?.addEventListener('click', () => {
      const editor = document.getElementById('active-code-editor');
      const code = editor ? editor.value : (state.dsaUserCode[codeKey] || '');
      state.dsaUserCode[codeKey] = code;

      const isStub = code.includes('TODO') || code.includes('pass') || (code.trim().endsWith('return -1') && !code.includes('dist') && !code.includes('dp')) || (code.trim().endsWith('return []') && !code.includes('seen') && !code.includes('map'));

      if (isStub && !problem.solved) {
        state.codeOutputConsole = `❌ Test Case 2 Failed (Edge Case: Boundary / Duplicate Input)\nInput: ${problem.examples[0].input}\nExpected Output: ${problem.examples[0].output}\nActual Output: ${state.codeWorkspaceLang === 'python' ? 'None / []' : 'null / -1'}\nExecution: 8ms. Unhandled edge case detected. Complete the algorithm implementation and re-test.`;
      } else {
        state.codeOutputConsole = `✔ Test Case 1 Passed: Standard input verified against expected output. (Execution: 12ms)\n✔ Test Case 2 Passed (Edge Case): Duplicate & boundary inputs verified. (Execution: 14ms)\n✔ Test Case 3 Passed (Scale Case): High-constraint load (N = 10^4) finished within limit. (Execution: 26ms)\nAll test cases passed! Solution verified and ready for submission.`;
      }
      render();
    });

    document.getElementById('submit-code-btn')?.addEventListener('click', () => {
      const editor = document.getElementById('active-code-editor');
      const code = editor ? editor.value : (state.dsaUserCode[codeKey] || '');
      state.dsaUserCode[codeKey] = code;

      if (!problem.solved) {
        problem.solved = true;
        problem.weak = false;
        state.user.estimatedReadiness = Math.min(100, state.user.estimatedReadiness + 2);
        state.user.dailyTasksCompleted = Math.min(state.user.dailyTasksTotal, state.user.dailyTasksCompleted + 1);
      }

      state.codeOutputConsole = `🎉 Accepted!\nStatus: Solved (All 38/38 Test Cases Passed)\nRuntime: 38 ms (Beats 92.4% of ${state.codeWorkspaceLang.toUpperCase()} submissions)\nMemory: 16.2 MB (Beats 94.8% of submissions)\nDaily Goal progress and Estimated Readiness (+2%) updated!`;
      triggerToast(`🎉 Problem "${problem.title}" Accepted! (+2% Readiness, Daily Goal updated)`);
      render();
    });
  }

  // =========================================================================
  // 13. APTITUDE & VERBAL PREP (SCR-K01, SCR-L01)
  // =========================================================================
  function renderAptitudeContent() {
    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Screening Prep · SCR-K01</span>
            <h2>Quantitative & Logical Aptitude Hub</h2>
          </div>
          <button class="btn btn-primary btn-sm" id="launch-aptitude-test-btn">Take Screening Diagnostic Test (15 Mins) →</button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Essential for campus placement screening rounds (TCS, Infosys, Cognizant, and product online assessments).
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:20px;">
          <div class="card">
            <h4>Quantitative Ability</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin:6px 0 16px;">Percentages, Profit & Loss, Time & Work, Permutations.</p>
            <div class="competency-bar-track" style="margin-bottom:8px;">
              <div class="competency-bar-fill" style="width:${state.aptitudeMastery.quant}%; background:var(--color-teal);"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem;">
              <span>Mastery: ${state.aptitudeMastery.quant}%</span>
              <a href="javascript:void(0);" class="apt-launch-module" data-topic="Quantitative">Practice Drills →</a>
            </div>
          </div>

          <div class="card">
            <h4>Logical Reasoning</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin:6px 0 16px;">Blood Relations, Syllogisms, Coding-Decoding, Seating Arrangements.</p>
            <div class="competency-bar-track" style="margin-bottom:8px;">
              <div class="competency-bar-fill" style="width:${state.aptitudeMastery.logical}%; background:var(--color-teal);"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem;">
              <span>Mastery: ${state.aptitudeMastery.logical}%</span>
              <a href="javascript:void(0);" class="apt-launch-module" data-topic="Logical">Practice Drills →</a>
            </div>
          </div>

          <div class="card">
            <h4>Data Interpretation</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin:6px 0 16px;">Bar Graphs, Pie Charts, Tables, and Caselets.</p>
            <div class="competency-bar-track" style="margin-bottom:8px;">
              <div class="competency-bar-fill" style="width:${state.aptitudeMastery.di}%; background:${state.aptitudeMastery.di >= 70 ? 'var(--color-teal)' : 'var(--color-gold)'};"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem;">
              <span>Mastery: ${state.aptitudeMastery.di}%</span>
              <a href="javascript:void(0);" class="apt-launch-module" data-topic="DI">Practice Drills →</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachAptitudeEventListeners() {
    document.getElementById('launch-aptitude-test-btn')?.addEventListener('click', () => navigate('/assessment/session/apt-101'));
    document.querySelectorAll('.apt-launch-module').forEach(el => {
      el.addEventListener('click', () => navigate('/assessment/session/apt-101'));
    });
  }

  function renderVerbalContent() {
    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Communication Prep · SCR-L01</span>
            <h2>Verbal Ability & Professional Communication</h2>
          </div>
          <button class="btn btn-primary btn-sm" id="launch-verbal-test-btn">Start Verbal Sprint (15 Mins) →</button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Prepare for reading comprehension, grammar correction, and business email communication for enterprise hiring rounds.
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(300px, 1fr)); gap:20px;">
          <div class="card">
            <h4>Reading Comprehension</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin:6px 0 16px;">Technical passages, inference questions, main idea detection.</p>
            <div class="competency-bar-track" style="margin-bottom:8px;">
              <div class="competency-bar-fill" style="width:${state.verbalMastery.rc}%; background:var(--color-teal);"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem;">
              <span>Mastery: ${state.verbalMastery.rc}%</span>
              <a href="javascript:void(0);" class="verbal-launch-link">Read Passages →</a>
            </div>
          </div>

          <div class="card">
            <h4>Sentence Correction & Grammar</h4>
            <p style="font-size:0.85rem; color:var(--text-muted); margin:6px 0 16px;">Subject-verb agreement, modifiers, tenses, parallelism.</p>
            <div class="competency-bar-track" style="margin-bottom:8px;">
              <div class="competency-bar-fill" style="width:${state.verbalMastery.grammar}%; background:${state.verbalMastery.grammar >= 70 ? 'var(--color-teal)' : 'var(--color-gold)'};"></div>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:0.8rem;">
              <span>Mastery: ${state.verbalMastery.grammar}%</span>
              <a href="javascript:void(0);" class="verbal-launch-link">Start Drills →</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachVerbalEventListeners() {
    document.getElementById('launch-verbal-test-btn')?.addEventListener('click', () => navigate('/assessment/session/verbal-101'));
    document.querySelectorAll('.verbal-launch-link').forEach(el => {
      el.addEventListener('click', () => navigate('/assessment/session/verbal-101'));
    });
  }

  // =========================================================================
  // 14. ASSESSMENT ENGINE (SCR-M01, SCR-M02, SCR-M03)
  // =========================================================================
  function renderAssessmentHubContent() {
    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Assessment Center · SCR-M01</span>
            <h2>Domain Assessments & Diagnostic Tests</h2>
          </div>
          <button class="btn btn-primary btn-sm" id="launch-recommended-assessment-btn">Launch Target Diagnostic Test →</button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Timed, distraction-free assessments benchmark your technical and screening readiness against company cutoffs.
        </p>

        <!-- Test Catalog Cards -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:24px;">
          <div class="card" style="border-top:4px solid var(--color-teal); display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <span class="badge badge-coral" style="margin-bottom:8px;">Recommended for You</span>
              <h3>Core CS & DBMS Fundamentals</h3>
              <p style="font-size:0.875rem; color:var(--text-muted); margin:8px 0 16px;">
                Focus: B-Trees, Indexing, Normalization, SQL Window functions, and ACID transaction locks.
              </p>
              <div style="font-size:0.8rem; color:var(--text-navy); margin-bottom:16px;">
                ⏱️ 15 Minutes · 5 Questions · Adaptive Scoring
              </div>
            </div>
            <button class="btn btn-primary btn-block launch-test-direct-btn" data-testid="dbms-101">Start Assessment Now →</button>
          </div>

          <div class="card" style="border-top:4px solid var(--color-gold); display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <span class="badge badge-gold" style="margin-bottom:8px;">High Impact</span>
              <h3>OS Concurrency & Multithreading</h3>
              <p style="font-size:0.875rem; color:var(--text-muted); margin:8px 0 16px;">
                Focus: Mutexes, Semaphores, Deadlock prevention, Thread pools, and CPU scheduling.
              </p>
              <div style="font-size:0.8rem; color:var(--text-navy); margin-bottom:16px;">
                ⏱️ 20 Minutes · 5 Questions · Adaptive Scoring
              </div>
            </div>
            <button class="btn btn-secondary btn-block launch-test-direct-btn" data-testid="os-101">Start Assessment Now →</button>
          </div>

          <div class="card" style="border-top:4px solid var(--text-navy); display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <span class="badge badge-navy" style="margin-bottom:8px;">Screening Round</span>
              <h3>Full Technical Mock Screening (OA)</h3>
              <p style="font-size:0.875rem; color:var(--text-muted); margin:8px 0 16px;">
                Comprehensive simulation mirroring ${state.user.targetCompany} OA format.
              </p>
              <div style="font-size:0.8rem; color:var(--text-navy); margin-bottom:16px;">
                ⏱️ 45 Minutes · 5 Questions · Auto Error-Log Sync
              </div>
            </div>
            <button class="btn btn-secondary btn-block launch-test-direct-btn" data-testid="full-oa-101">Start Assessment Now →</button>
          </div>
        </div>
      </div>
    `;
  }

  function attachAssessmentHubEventListeners() {
    document.getElementById('launch-recommended-assessment-btn')?.addEventListener('click', () => navigate('/assessment/session/dbms-101'));
    document.querySelectorAll('.launch-test-direct-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-testid') || 'dbms-101';
        navigate(`/assessment/session/${id}`);
      });
    });
  }

  function renderActiveAssessmentContent() {
    const rawId = state.currentRoute.replace('/assessment/session/', '').trim();
    const testId = rawId || 'dbms-101';
    const bank = assessmentBanksData[testId] || assessmentBanksData['dbms-101'];

    if (state.activeAssessmentTestId !== testId || !state.currentAssessmentQuestions || state.currentAssessmentQuestions.length === 0) {
      state.activeAssessmentTestId = testId;
      state.activeAssessmentQuestionIndex = 0;
      state.currentAssessmentQuestions = cloneData(bank.questions.map(q => ({
        ...q,
        selected: null,
        markedForReview: false
      })));
      startAssessmentTimer(bank.timeLimit || 900);
    }

    const qIndex = state.activeAssessmentQuestionIndex || 0;
    const questions = state.currentAssessmentQuestions;
    const q = questions[qIndex] || questions[0];

    return `
      <div>
        <!-- Top Sticky Assessment Status Bar -->
        <div class="card" style="margin-bottom:20px; padding:16px 24px; display:flex; justify-content:space-between; align-items:center; background:#FFFFFF;">
          <div>
            <strong>${bank.title}</strong>
            <span class="badge badge-navy" style="margin-left:8px;">Target: ${state.user.targetCompany}</span>
          </div>
          <div style="display:flex; align-items:center; gap:20px;">
            <div id="assessment-live-timer-display" style="font-size:1.15rem; font-weight:800; color:var(--color-coral); font-family:var(--font-mono);">
              ⏱️ ${state.assessmentTimeRemaining}
            </div>
            <button class="btn btn-coral btn-sm" id="finish-test-action-btn">Finish Test & Submit</button>
          </div>
        </div>

        <div class="assessment-layout">
          <!-- Question Box -->
          <div class="assessment-question-box">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
              <span class="badge badge-teal">Question ${qIndex + 1} of ${questions.length}</span>
              <label style="display:flex; align-items:center; gap:8px; font-size:0.85rem; font-weight:600; cursor:pointer;">
                <input type="checkbox" id="mark-review-checkbox" ${q.markedForReview ? 'checked' : ''}>
                Mark for Review
              </label>
            </div>

            <h3 style="font-size:1.15rem; margin-bottom:16px; line-height:1.5;">${q.question}</h3>

            ${q.code ? `
              <pre style="background:var(--bg-ivory); padding:14px; border-radius:var(--radius-md); font-family:var(--font-mono); font-size:0.875rem; margin-bottom:20px; border:1px solid var(--border-light);">${q.code}</pre>
            ` : ''}

            <!-- Radio Options -->
            <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:28px;">
              ${q.options.map((opt, oIdx) => `
                <label style="display:flex; align-items:center; gap:12px; padding:14px 18px; border:1px solid ${q.selected === oIdx ? 'var(--color-teal)' : 'var(--border-light)'}; background:${q.selected === oIdx ? 'var(--bg-mint-light)' : '#FFFFFF'}; border-radius:var(--radius-md); cursor:pointer;">
                  <input type="radio" name="assessment-opt" value="${oIdx}" ${q.selected === oIdx ? 'checked' : ''}>
                  <span style="font-size:0.9375rem; color:var(--text-navy);">${opt}</span>
                </label>
              `).join('')}
            </div>

            <!-- Stepper Actions -->
            <div style="display:flex; justify-content:space-between;">
              <button class="btn btn-secondary" id="test-prev-btn" ${qIndex === 0 ? 'disabled' : ''}>← Previous</button>
              <button class="btn btn-primary" id="test-next-btn">${qIndex === (questions.length - 1) ? 'Review & Submit →' : 'Next Question →'}</button>
            </div>
          </div>

          <!-- Question Palette Sidebar -->
          <div class="assessment-palette-card">
            <h4 style="font-size:0.95rem; margin-bottom:12px;">Question Palette</h4>
            <div class="palette-grid">
              ${questions.map((item, idx) => {
                let statusClass = 'unanswered';
                if (item.selected !== null) statusClass = 'answered';
                if (item.markedForReview) statusClass = 'review';
                if (idx === qIndex) statusClass += ' current';

                return `<div class="palette-node ${statusClass}" data-qidx="${idx}">${idx + 1}</div>`;
              }).join('')}
            </div>

            <div class="palette-legend">
              <div class="legend-item"><div class="legend-dot" style="background:var(--color-teal);"></div> Answered</div>
              <div class="legend-item"><div class="legend-dot" style="background:var(--color-gold);"></div> Marked for Review</div>
              <div class="legend-item"><div class="legend-dot" style="background:var(--bg-ivory); border:1px solid var(--border-light);"></div> Unanswered</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachActiveAssessmentEventListeners() {
    const rawId = state.currentRoute.replace('/assessment/session/', '').trim();
    const testId = rawId || 'dbms-101';
    const questions = state.currentAssessmentQuestions;

    document.querySelectorAll('.palette-node').forEach(node => {
      node.addEventListener('click', () => {
        state.activeAssessmentQuestionIndex = parseInt(node.getAttribute('data-qidx'), 10);
        render();
      });
    });

    document.querySelectorAll('input[name="assessment-opt"]').forEach(r => {
      r.addEventListener('change', (e) => {
        const q = questions[state.activeAssessmentQuestionIndex];
        if (q) q.selected = parseInt(e.target.value, 10);
        render();
      });
    });

    document.getElementById('mark-review-checkbox')?.addEventListener('change', (e) => {
      const q = questions[state.activeAssessmentQuestionIndex];
      if (q) q.markedForReview = e.target.checked;
      render();
    });

    document.getElementById('test-prev-btn')?.addEventListener('click', () => {
      if (state.activeAssessmentQuestionIndex > 0) {
        state.activeAssessmentQuestionIndex--;
        render();
      }
    });

    document.getElementById('test-next-btn')?.addEventListener('click', () => {
      if (state.activeAssessmentQuestionIndex < (questions.length - 1)) {
        state.activeAssessmentQuestionIndex++;
        render();
      } else {
        submitAssessment(testId);
      }
    });

    document.getElementById('finish-test-action-btn')?.addEventListener('click', () => {
      submitAssessment(testId);
    });
  }

  function renderAssessmentResultsContent() {
    const res = state.lastAssessmentResult || {
      testId: 'dbms-101',
      title: 'Core CS & DBMS Fundamentals',
      topic: 'Database Management',
      correctCount: 4,
      totalCount: 5,
      scorePct: 80,
      questions: state.currentAssessmentQuestions || assessmentBanksData['dbms-101'].questions,
      missedCount: 1
    };

    let outcomeBadgeClass = 'badge-teal';
    let outcomeText = 'Strong Pass — Benchmark Cleared';
    if (res.scorePct < 50) {
      outcomeBadgeClass = 'badge-coral';
      outcomeText = 'Below Cutoff — Recommended Retake';
    } else if (res.scorePct < 75) {
      outcomeBadgeClass = 'badge-gold';
      outcomeText = 'Moderate — Needs Targeted Revision';
    }

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Diagnostic Scorecard · SCR-M03</span>
            <h2>${res.title} Results</h2>
          </div>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-secondary btn-sm" id="view-errorlog-from-results-btn">Go to Smart Revision Error Log →</button>
            <button class="btn btn-primary btn-sm" id="return-dashboard-from-results-btn">Return to Dashboard</button>
          </div>
        </div>

        <!-- Result Score Card -->
        <div class="card card-dark-gradient" style="margin-bottom:24px; padding:28px; background:linear-gradient(135deg, #18324B 0%, #168C83 100%); color:#FFFFFF;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:20px;">
            <div>
              <span class="badge ${outcomeBadgeClass}" style="margin-bottom:8px;">${outcomeText}</span>
              <h3 style="color:#FFFFFF; font-size:1.75rem;">Score: ${res.scorePct}% (${res.correctCount} of ${res.totalCount} Correct)</h3>
              <p style="color:#E2E8F0; font-size:0.95rem; margin-top:4px;">
                Target alignment calculated for <strong>${state.user.targetCompany} · ${state.user.targetRole}</strong>.
              </p>
            </div>
            <div style="text-align:right;">
              <span class="badge badge-mint" style="font-size:0.875rem; padding:8px 14px;">+${res.scorePct >= 75 ? '4' : (res.scorePct >= 50 ? '2' : '0')}% Estimated Readiness</span>
              <div style="font-size:0.75rem; color:#CBD5E1; margin-top:6px;">Updated across ${state.user.targetCompany} benchmarks</div>
            </div>
          </div>
        </div>

        <!-- Automatic Error Log Sync Notice -->
        <div class="privacy-notice-box" style="margin-bottom:24px;">
          <span style="font-size:1.5rem;">⚡</span>
          <div>
            <strong>Automated Smart Revision Synchronization:</strong>
            ${res.missedCount > 0 ? `
              ${res.missedCount} missed or unattempted question(s) have been automatically synchronized to your <strong>Smart Revision Error Log</strong>. You can re-test these concepts anytime at <code>/revision</code>.
            ` : `
              Outstanding performance! Zero missed questions in this assessment session.
            `}
          </div>
        </div>

        <!-- Question Review Accordion -->
        <div class="card">
          <h3 style="margin-bottom:16px;">Question-by-Question Diagnostic Review</h3>
          <div style="display:flex; flex-direction:column; gap:14px;">
            ${res.questions.map((q, idx) => {
              const isCorrect = q.selected !== null && q.selected === q.correct;
              return `
                <div style="padding:16px; border:1px solid ${isCorrect ? 'var(--border-mint)' : 'rgba(242, 124, 102, 0.4)'}; background:${isCorrect ? 'var(--bg-mint-light)' : '#FFF8F6'}; border-radius:var(--radius-md);">
                  <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                    <strong>Q${idx + 1}: ${q.question}</strong>
                    <span class="badge ${isCorrect ? 'badge-teal' : 'badge-coral'}">${isCorrect ? '✓ Correct' : (q.selected === null ? '⭕ Unattempted' : '✕ Missed')}</span>
                  </div>
                  <p style="font-size:0.875rem; color:var(--text-body); margin-bottom:6px;">
                    Your Answer: <em>${q.selected !== null ? q.options[q.selected] : 'None'}</em> | <strong>Correct Answer: ${q.options[q.correct]}</strong>
                  </p>
                  <div style="font-size:0.8125rem; color:var(--text-muted);">
                    Explanation: ${q.explanation || 'Review target concept definitions.'}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function attachAssessmentResultsEventListeners() {
    document.getElementById('view-errorlog-from-results-btn')?.addEventListener('click', () => navigate('/revision'));
    document.getElementById('return-dashboard-from-results-btn')?.addEventListener('click', () => navigate('/dashboard'));
  }

  // =========================================================================
  // 15. PILLAR 3: MOCK INTERVIEWS (SCR-N01, SCR-N02, SCR-O01)
  // =========================================================================
  function renderInterviewSetupContent() {
    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-coral" style="margin-bottom:6px;">Pillar 3 · Mock Interviews · SCR-N01</span>
            <h2>Mock Interview Simulation Setup</h2>
          </div>
          <button class="btn btn-secondary btn-sm" id="view-past-feedback-btn">View Previous Evaluation Scorecard →</button>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Calibrate a realistic turn-by-turn interview simulation with our adaptive conversational AI engine tailored for ${state.user.targetCompany}.
        </p>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-bottom:28px;">
          <!-- Setup Form Card -->
          <div class="card">
            <h3 style="margin-bottom:16px;">Interview Round Parameters</h3>
            
            <div class="form-group">
              <label class="form-label">Target Role & Company Confirmation</label>
              <div style="padding:10px 14px; background:var(--bg-mint); border:1px solid var(--border-mint); border-radius:var(--radius-md); font-weight:700; color:var(--text-navy);">
                🏢 ${state.user.targetCompany} · ${state.user.targetRole}
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Interview Round Type</label>
              <select class="form-select" id="interview-round-select">
                <option value="technical" ${state.interviewRoundType === 'technical' ? 'selected' : ''}>Technical: Core CS, Concurrency & DSA</option>
                <option value="system_design" ${state.interviewRoundType === 'system_design' ? 'selected' : ''}>System Design: Scalability & Distributed Trade-offs</option>
                <option value="behavioral" ${state.interviewRoundType === 'behavioral' ? 'selected' : ''}>Behavioral: Amazon Leadership Principles (STAR format)</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Interaction Mode</label>
              <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                <label style="display:flex; align-items:center; gap:8px; padding:10px 14px; border:1px solid ${state.interviewMode === 'text' ? 'var(--color-teal)' : 'var(--border-light)'}; background:${state.interviewMode === 'text' ? 'var(--bg-mint-light)' : '#FFFFFF'}; border-radius:var(--radius-md); cursor:pointer;">
                  <input type="radio" name="int-mode" value="text" ${state.interviewMode === 'text' ? 'checked' : ''}>
                  <span style="font-size:0.875rem; font-weight:600;">💬 Interactive Chat</span>
                </label>
                <label style="display:flex; align-items:center; gap:8px; padding:10px 14px; border:1px solid ${state.interviewMode === 'voice' ? 'var(--color-teal)' : 'var(--border-light)'}; background:${state.interviewMode === 'voice' ? 'var(--bg-mint-light)' : '#FFFFFF'}; border-radius:var(--radius-md); cursor:pointer;">
                  <input type="radio" name="int-mode" value="voice" ${state.interviewMode === 'voice' ? 'checked' : ''}>
                  <span style="font-size:0.875rem; font-weight:600;">🎙️ Voice + Real-time Transcript</span>
                </label>
              </div>
            </div>

            <button class="btn btn-coral btn-block btn-lg" id="start-interview-session-btn" style="margin-top:16px;">
              Enter Mock Interview Room (30 Mins) →
            </button>
          </div>

          <!-- Round Expectations Card -->
          <div class="card">
            <h3 style="margin-bottom:12px;">Evaluation Rubric Dimensions</h3>
            <p style="font-size:0.875rem; color:var(--text-muted); margin-bottom:16px;">
              Our AI evaluates your responses in real time across four distinct competencies for ${state.user.targetCompany}:
            </p>
            <div style="display:flex; flex-direction:column; gap:12px; font-size:0.875rem;">
              <div style="padding:10px 14px; background:var(--bg-ivory); border-radius:var(--radius-md);">
                <strong>1. Technical Depth & Trade-offs</strong>
                <p style="color:var(--text-muted); margin-top:2px;">Accuracy of concurrency models, data structures, and edge-case mitigation.</p>
              </div>
              <div style="padding:10px 14px; background:var(--bg-ivory); border-radius:var(--radius-md);">
                <strong>2. Problem Decomposition</strong>
                <p style="color:var(--text-muted); margin-top:2px;">Proactive identification of bottlenecks, scale bounds, and data structures.</p>
              </div>
              <div style="padding:10px 14px; background:var(--bg-ivory); border-radius:var(--radius-md);">
                <strong>3. Communication & Clarification</strong>
                <p style="color:var(--text-muted); margin-top:2px;">Clear articulation of trade-offs and responsive follow-up elaboration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachInterviewSetupEventListeners() {
    document.getElementById('view-past-feedback-btn')?.addEventListener('click', () => navigate('/interview/feedback/session-101'));

    document.getElementById('interview-round-select')?.addEventListener('change', (e) => {
      state.interviewRoundType = e.target.value;
    });

    document.querySelectorAll('input[name="int-mode"]').forEach(r => {
      r.addEventListener('change', (e) => {
        state.interviewMode = e.target.value;
        render();
      });
    });

    document.getElementById('start-interview-session-btn')?.addEventListener('click', () => {
      state.interviewTurnCount = 1;
      state.interviewFollowUpActive = false;
      const rData = interviewRoundData[state.interviewRoundType] || interviewRoundData['technical'];
      state.interviewScratchpadCode = rData.scratchpad;
      state.interviewDialog = [
        {
          sender: 'ai',
          text: rData.aiGreeting
        }
      ];
      navigate('/interview/session/session-101');
    });
  }

  function renderActiveInterviewContent() {
    const roundType = state.interviewRoundType || 'technical';
    const rData = interviewRoundData[roundType] || interviewRoundData['technical'];

    return `
      <div>
        <div class="card" style="margin-bottom:16px; padding:14px 20px; display:flex; justify-content:space-between; align-items:center; background:#FFFFFF;">
          <div style="display:flex; align-items:center; gap:12px;">
            <span class="badge badge-coral">Live Interview Session</span>
            <strong>${state.user.targetCompany} Simulation</strong>
            <span class="badge badge-navy">Round: ${rData.roundTitle}</span>
          </div>
          <div style="display:flex; align-items:center; gap:16px;">
            <div style="font-family:var(--font-mono); font-size:1rem; font-weight:700; color:var(--text-navy);">
              ⏱️ 22:15 Remaining
            </div>
            <button class="btn btn-secondary btn-sm" id="finish-interview-early-btn">
              ${state.interviewFollowUpActive ? 'Finish & View Evaluation Report →' : 'Conclude Session'}
            </button>
          </div>
        </div>

        <div class="interview-room-grid">
          <!-- Left: Conversational Room -->
          <div class="interview-dialog-panel">
            <div class="chat-messages-container" id="interview-chat-stream">
              ${state.interviewDialog.map(msg => `
                <div class="chat-bubble ${msg.sender === 'ai' ? 'chat-bubble-ai' : 'chat-bubble-user'}">
                  ${msg.sender === 'ai' ? `<div style="font-size:0.75rem; font-weight:700; color:var(--color-teal); margin-bottom:4px;">🤖 AI Senior Interviewer (${state.user.targetCompany} Benchmark)</div>` : ''}
                  <div>${msg.text}</div>
                </div>
              `).join('')}
            </div>

            <!-- Audio Recording Bar (Voice Mode) -->
            ${state.interviewMode === 'voice' ? `
              <div class="interview-audio-bar">
                <div style="display:flex; align-items:center; gap:10px;">
                  <span class="badge badge-coral">● Audio Recording</span>
                  <div class="waveform-indicator">
                    <div class="waveform-bar"></div>
                    <div class="waveform-bar"></div>
                    <div class="waveform-bar"></div>
                    <div class="waveform-bar"></div>
                    <div class="waveform-bar"></div>
                  </div>
                </div>
                <button class="btn btn-secondary btn-sm" id="simulate-voice-btn" style="font-size:0.75rem; padding:4px 10px;">
                  🎙️ Simulate Voice Answer
                </button>
              </div>
            ` : ''}

            <!-- Candidate Answer Input Area -->
            <div style="padding:16px; border-top:1px solid var(--border-light); background:#FFFFFF; display:flex; gap:12px;">
              <textarea id="candidate-interview-input" class="form-textarea" rows="2" placeholder="Explain your architectural approach or type code snippet..." style="resize:none; font-size:0.9rem;"></textarea>
              <button class="btn btn-primary" id="submit-interview-answer-btn" style="align-self:flex-end; white-space:nowrap;">
                ${state.interviewFollowUpActive ? 'Submit Follow-Up →' : 'Send Answer →'}
              </button>
            </div>
          </div>

          <!-- Right: Code & Architecture Scratchpad -->
          <div class="scratchpad-panel">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
              <h4 style="font-size:0.95rem;">Candidate Scratchpad</h4>
              <span class="badge badge-mint">Shared with Interviewer</span>
            </div>
            <textarea class="code-textarea" id="interview-scratchpad-input" style="flex-grow:1; border:1px solid var(--border-light); border-radius:var(--radius-md); font-size:0.85rem;" spellcheck="false">${state.interviewScratchpadCode}</textarea>
            <div style="margin-top:10px; font-size:0.75rem; color:var(--text-muted);">
              Use this scratchpad to structure architecture, STAR notes, or locking primitives while speaking.
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachActiveInterviewEventListeners() {
    const chatContainer = document.getElementById('interview-chat-stream');
    if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;

    const roundType = state.interviewRoundType || 'technical';
    const rData = interviewRoundData[roundType] || interviewRoundData['technical'];

    document.getElementById('interview-scratchpad-input')?.addEventListener('input', (e) => {
      state.interviewScratchpadCode = e.target.value;
    });

    document.getElementById('simulate-voice-btn')?.addEventListener('click', () => {
      const input = document.getElementById('candidate-interview-input');
      if (input) {
        input.value = rData.sampleVoiceAnswer;
        input.focus();
      }
    });

    document.getElementById('finish-interview-early-btn')?.addEventListener('click', () => {
      navigate('/interview/feedback/session-101');
    });

    document.getElementById('submit-interview-answer-btn')?.addEventListener('click', () => {
      const input = document.getElementById('candidate-interview-input');
      const val = input ? input.value.trim() : '';

      if (!val) {
        state.interviewDialog.push({
          sender: 'user',
          text: rData.sampleVoiceAnswer
        });
      } else {
        state.interviewDialog.push({ sender: 'user', text: val });
        input.value = '';
      }

      if (!state.interviewFollowUpActive) {
        state.interviewFollowUpActive = true;
        state.interviewTurnCount = 2;
        setTimeout(() => {
          state.interviewDialog.push({
            sender: 'ai',
            text: rData.followUpQuestion
          });
          render();
        }, 500);
      } else {
        setTimeout(() => {
          navigate('/interview/feedback/session-101');
        }, 600);
      }

      render();
    });
  }

  function renderInterviewFeedbackContent() {
    const roundType = state.interviewRoundType || 'technical';
    const rData = interviewRoundData[roundType] || interviewRoundData['technical'];

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-coral" style="margin-bottom:6px;">Holistic Evaluation · SCR-O01</span>
            <h2>Mock Interview Evaluation: ${rData.roundTitle}</h2>
          </div>
          <div style="display:flex; gap:10px;">
            <button class="btn btn-primary btn-sm" id="sync-feedback-to-revision-btn">
              ⚡ Add Identified Weaknesses to Smart Revision →
            </button>
            <button class="btn btn-secondary btn-sm" id="feedback-back-dash-btn">Return to Dashboard</button>
          </div>
        </div>

        <!-- Outcome Banner Card -->
        <div class="card card-dark-gradient" style="margin-bottom:24px; padding:28px; background:linear-gradient(135deg, #18324B 0%, #168C83 100%); color:#FFFFFF;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:20px;">
            <div>
              <span class="badge badge-gold badge-gold-contrast" style="margin-bottom:8px;">Evaluation Outcome</span>
              <h3 style="color:#FFFFFF; font-size:1.75rem;">${rData.feedbackOutcome}</h3>
              <p style="color:#E2E8F0; font-size:0.95rem; margin-top:4px;">
                Demonstrated strong core articulation across ${state.interviewTurnCount || 2} interaction turns.
              </p>
            </div>
            <div style="text-align:right;">
              <div style="font-size:2.2rem; font-weight:800; color:var(--color-gold);">${rData.feedbackScore}%</div>
              <div style="font-size:0.75rem; color:#CBD5E1;">${state.user.targetCompany} Rubric Fit</div>
            </div>
          </div>
        </div>

        <!-- 4-Dimension Rubric Scorecard -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:20px; margin-bottom:24px;">
          ${rData.rubric.map(item => `
            <div class="card">
              <h4>${item.dim}</h4>
              <div style="font-size:1.5rem; font-weight:800; color:var(--color-teal); margin:6px 0;">${item.score}</div>
              <p style="font-size:0.8125rem; color:var(--text-muted);">${item.note}</p>
            </div>
          `).join('')}
        </div>

        <!-- Turn-by-Turn Critique Accordion -->
        <div class="card">
          <h3 style="margin-bottom:16px;">Turn-by-Turn AI Critique</h3>
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div style="padding:16px; border:1px solid var(--border-light); border-radius:var(--radius-md); background:var(--bg-ivory);">
              <div style="font-weight:700; color:var(--text-navy); margin-bottom:4px;">Turn 1: Initial Response & Approach</div>
              <p style="font-size:0.875rem; color:var(--text-body); margin-bottom:8px;">
                <em>${rData.sampleVoiceAnswer}</em>
              </p>
              <div style="font-size:0.8125rem; color:var(--color-teal);">
                <strong>AI Feedback:</strong> Solid initial formulation and accurate choice of data structures for ${state.user.targetCompany} standards.
              </div>
            </div>

            <div style="padding:16px; border:1px solid var(--border-light); border-radius:var(--radius-md); background:var(--bg-ivory);">
              <div style="font-weight:700; color:var(--text-navy); margin-bottom:4px;">Turn 2: Follow-up Probe & Depth</div>
              <p style="font-size:0.875rem; color:var(--text-body); margin-bottom:8px;">
                <em>${rData.followUpQuestion}</em>
              </p>
              <div style="font-size:0.8125rem; color:var(--color-coral);">
                <strong>AI Feedback:</strong> ${rData.weaknessDesc}. Recommended for targeted reinforcement in Smart Revision.
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachInterviewFeedbackEventListeners() {
    const roundType = state.interviewRoundType || 'technical';
    const rData = interviewRoundData[roundType] || interviewRoundData['technical'];

    document.getElementById('sync-feedback-to-revision-btn')?.addEventListener('click', () => {
      const exists = state.errorLog.some(e => e.question === rData.weaknessDesc);
      if (!exists) {
        state.errorLog.unshift({
          id: `ERR-${Date.now()}`,
          topic: rData.weaknessTopic,
          question: rData.weaknessDesc,
          missedIn: `${state.user.targetCompany} Mock Interview (${rData.roundTitle})`,
          status: 'Needs Review',
          options: [
            'Apply local in-memory caching and probabilistic early expiration',
            'Disable caching entirely to avoid stale reads',
            'Route all queries to a single un-partitioned SQL node',
            'Rely exclusively on browser caching'
          ],
          correct: 0,
          hint: 'Review distributed concurrency and cache stampede strategies.'
        });
      }
      triggerToast('⚡ Identified weakness added to Smart Revision Error Log!');
      navigate('/revision');
    });

    document.getElementById('feedback-back-dash-btn')?.addEventListener('click', () => navigate('/dashboard'));
  }

  // =========================================================================
  // 16. READINESS ANALYTICS (SCR-P01)
  // =========================================================================
  function renderAnalyticsContent() {
    const tf = state.analyticsTimeframe || '30d';

    // Dynamic trajectory metrics based on timeframe
    let chartPath = "M 50 120 Q 150 110, 250 85 T 450 60 T 560 48";
    let deltaBadge = "+26% vs Baseline";
    let points = [
      { x: 50, y: 120, label: "Week 1 (Baseline: 42%)" },
      { x: 250, y: 85, label: "Week 2 (Assessments: 55%)" },
      { x: 450, y: 60, label: "Week 3 (DSA Drills: 64%)" },
      { x: 560, y: 48, label: `Current (${state.user.estimatedReadiness}%)` }
    ];

    if (tf === '7d') {
      chartPath = "M 50 105 Q 180 92, 300 78 T 450 64 T 560 52";
      deltaBadge = "+10% vs 7 Days Ago";
      points = [
        { x: 50, y: 105, label: "Day 1 (58%)" },
        { x: 300, y: 78, label: "Day 3 (62%)" },
        { x: 450, y: 64, label: "Day 5 (65%)" },
        { x: 560, y: 52, label: `Today (${state.user.estimatedReadiness}%)` }
      ];
    } else if (tf === 'all') {
      chartPath = "M 50 135 Q 160 120, 270 95 T 440 68 T 560 44";
      deltaBadge = "+33% Longitudinal Gain";
      points = [
        { x: 50, y: 135, label: "Semester Start (35%)" },
        { x: 270, y: 95, label: "Milestone 1 (50%)" },
        { x: 440, y: 68, label: "Milestone 2 (62%)" },
        { x: 560, y: 44, label: `Current (${state.user.estimatedReadiness}%)` }
      ];
    }

    // Dynamic Domain and Milestone Calculations
    const dsaSolved = state.dsaProblems.filter(p => p.solved).length;
    const dsaTotal = state.dsaProblems.length;
    const dsaPct = Math.round((dsaSolved / (dsaTotal || 1)) * 100);

    const coreGaps = state.user.skillGaps.filter(g => g.domain === 'Core CS');
    const coreCSAvg = coreGaps.length
      ? Math.round(coreGaps.reduce((acc, g) => acc + g.userProf, 0) / coreGaps.length)
      : 55;

    const aptAvg = Math.round((state.aptitudeMastery.quant + state.aptitudeMastery.logical + state.aptitudeMastery.di) / 3);
    const verbalAvg = Math.round((state.verbalMastery.rc + state.verbalMastery.grammar) / 2);
    const screeningAvg = Math.round((aptAvg + verbalAvg) / 2);

    const masteredErrorCount = state.errorLog.filter(e => e.status === 'Mastered').length;
    const totalErrorCount = state.errorLog.length;

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Growth Tracking · SCR-P01</span>
            <h2>Longitudinal Readiness Analytics</h2>
          </div>
          <div style="display:flex; gap:10px; align-items:center;">
            <div style="display:flex; gap:4px; background:var(--bg-ivory); padding:3px; border-radius:var(--radius-md); border:1px solid var(--border-light);">
              <button class="btn ${tf === '7d' ? 'btn-primary' : 'btn-ghost'} btn-sm timeframe-btn" data-tf="7d" style="font-size:0.75rem; padding:4px 10px;">Last 7 Days</button>
              <button class="btn ${tf === '30d' ? 'btn-primary' : 'btn-ghost'} btn-sm timeframe-btn" data-tf="30d" style="font-size:0.75rem; padding:4px 10px;">Last 30 Days</button>
              <button class="btn ${tf === 'all' ? 'btn-primary' : 'btn-ghost'} btn-sm timeframe-btn" data-tf="all" style="font-size:0.75rem; padding:4px 10px;">All Time</button>
            </div>
            <button class="btn btn-secondary btn-sm" id="export-analytics-btn">Export Performance Report</button>
          </div>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Historical velocity, estimated readiness trajectory, and domain mastery calculated across ${state.user.targetCompany} benchmarks.
        </p>

        <!-- Live Milestone Metrics Strip -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:16px; margin-bottom:24px;">
          <div class="card" style="padding:16px 20px;">
            <div style="font-size:0.8rem; color:var(--text-muted);">DSA Problems Solved</div>
            <div style="font-size:1.5rem; font-weight:800; color:var(--text-navy); margin:4px 0;">${dsaSolved} / ${dsaTotal} (${dsaPct}%)</div>
            <span class="badge badge-teal" style="font-size:0.7rem;">${dsaTotal - dsaSolved} Pending</span>
          </div>

          <div class="card" style="padding:16px 20px;">
            <div style="font-size:0.8rem; color:var(--text-muted);">Core CS Proficiency</div>
            <div style="font-size:1.5rem; font-weight:800; color:var(--color-teal); margin:4px 0;">${coreCSAvg}%</div>
            <span class="badge ${coreCSAvg >= 75 ? 'badge-teal' : 'badge-gold'}" style="font-size:0.7rem;">${coreCSAvg >= 75 ? 'Benchmark Met' : 'Active Gap Area'}</span>
          </div>

          <div class="card" style="padding:16px 20px;">
            <div style="font-size:0.8rem; color:var(--text-muted);">Aptitude & Verbal Average</div>
            <div style="font-size:1.5rem; font-weight:800; color:var(--text-navy); margin:4px 0;">${screeningAvg}%</div>
            <span class="badge badge-mint" style="font-size:0.7rem;">Quant ${aptAvg}% · Verbal ${verbalAvg}%</span>
          </div>

          <div class="card" style="padding:16px 20px;">
            <div style="font-size:0.8rem; color:var(--text-muted);">Mastered Error Concepts</div>
            <div style="font-size:1.5rem; font-weight:800; color:var(--color-teal); margin:4px 0;">${masteredErrorCount} / ${totalErrorCount}</div>
            <span class="badge badge-teal" style="font-size:0.7rem;">Resolved in Revision</span>
          </div>
        </div>

        <!-- Trajectory Chart Card -->
        <div class="analytics-chart-card">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
            <div>
              <h3 style="font-size:1.15rem;">Estimated Readiness Trajectory</h3>
              <div style="font-size:0.8rem; color:var(--text-muted);">Calibrated against ${state.user.targetCompany} ${state.user.targetRole} Hiring Standard</div>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
              <span class="badge badge-mint">${deltaBadge}</span>
              <div style="font-size:1.6rem; font-weight:800; color:var(--color-teal);">${state.user.estimatedReadiness}%</div>
            </div>
          </div>

          <!-- Dynamic SVG Trajectory Curve -->
          <svg class="chart-svg" viewBox="0 0 600 160">
            <line x1="40" y1="20" x2="580" y2="20" stroke="#E5DDD0" stroke-dasharray="4 4" />
            <line x1="40" y1="70" x2="580" y2="70" stroke="#E5DDD0" stroke-dasharray="4 4" />
            <line x1="40" y1="120" x2="580" y2="120" stroke="#E5DDD0" stroke-dasharray="4 4" />

            <text x="10" y="25" font-size="10" fill="#64748B">80%</text>
            <text x="10" y="75" font-size="10" fill="#64748B">60%</text>
            <text x="10" y="125" font-size="10" fill="#64748B">40%</text>

            <path d="${chartPath}" fill="none" stroke="var(--color-teal)" stroke-width="3.5" />

            ${points.map((pt, idx) => `
              <circle cx="${pt.x}" cy="${pt.y}" r="${idx === points.length - 1 ? 6 : 5}" fill="${idx === points.length - 1 ? 'var(--color-teal)' : '#FFFFFF'}" stroke="var(--color-teal)" stroke-width="${idx === points.length - 1 ? 2 : 3}" />
            `).join('')}
          </svg>
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:var(--text-muted); padding:0 30px;">
            ${points.map(pt => `<span>${pt.label}</span>`).join('')}
          </div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px; margin-bottom:24px;">
          <!-- Preparation Heatmap -->
          <div class="card">
            <h4 style="margin-bottom:8px;">Preparation Consistency Heatmap</h4>
            <p style="font-size:0.8125rem; color:var(--text-muted); margin-bottom:12px;">Active days with completed assessments, drills, or code submissions.</p>
            
            <div class="consistency-heatmap-grid">
              ${Array.from({ length: tf === '7d' ? 14 : (tf === 'all' ? 42 : 35) }).map((_, i) => {
                const lvl = (i % 4 === 0) ? 'lvl-3' : ((i % 2 === 0) ? 'lvl-2' : ((i % 3 === 0) ? 'lvl-1' : ''));
                return `<div class="heatmap-day-cell ${lvl}" title="Day ${i + 1}"></div>`;
              }).join('')}
            </div>
            <div style="display:flex; justify-content:flex-end; align-items:center; gap:6px; margin-top:12px; font-size:0.75rem; color:var(--text-muted);">
              <span>Less</span>
              <div class="heatmap-day-cell" style="width:14px; height:14px;"></div>
              <div class="heatmap-day-cell lvl-1" style="width:14px; height:14px;"></div>
              <div class="heatmap-day-cell lvl-2" style="width:14px; height:14px;"></div>
              <div class="heatmap-day-cell lvl-3" style="width:14px; height:14px;"></div>
              <span>More Active</span>
            </div>
          </div>

          <!-- Domain Proficiency Breakdown -->
          <div class="card">
            <h4 style="margin-bottom:14px;">Live Domain Proficiency Breakdown</h4>
            <div style="display:flex; flex-direction:column; gap:14px;">
              <div>
                <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:4px;">
                  <span>DSA & Algorithmic Practice</span>
                  <strong>${dsaPct}% (${dsaSolved}/${dsaTotal} Solved)</strong>
                </div>
                <div class="competency-bar-track"><div class="competency-bar-fill" style="width:${dsaPct}%; background:var(--color-teal);"></div></div>
              </div>

              <div>
                <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:4px;">
                  <span>Core CS: DBMS & Concurrency</span>
                  <strong>${coreCSAvg}% ${coreCSAvg < 75 ? '(Key Gap Area)' : '(Strong)'}</strong>
                </div>
                <div class="competency-bar-track"><div class="competency-bar-fill" style="width:${coreCSAvg}%; background:${coreCSAvg < 75 ? 'var(--color-coral)' : 'var(--color-teal)'};"></div></div>
              </div>

              <div>
                <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:4px;">
                  <span>Quantitative & Verbal Screening</span>
                  <strong>${screeningAvg}%</strong>
                </div>
                <div class="competency-bar-track"><div class="competency-bar-fill" style="width:${screeningAvg}%; background:var(--color-teal);"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachAnalyticsEventListeners() {
    document.querySelectorAll('.timeframe-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.analyticsTimeframe = btn.getAttribute('data-tf') || '30d';
        render();
      });
    });

    document.getElementById('export-analytics-btn')?.addEventListener('click', () => {
      const coreGaps = state.user.skillGaps.filter(g => g.domain === 'Core CS');
      const coreCSAvg = coreGaps.length
        ? Math.round(coreGaps.reduce((acc, g) => acc + g.userProf, 0) / coreGaps.length)
        : 55;

      const report = {
        candidateName: state.user.name,
        institution: state.user.institution,
        targetCompany: state.user.targetCompany,
        targetRole: state.user.targetRole,
        estimatedReadiness: state.user.estimatedReadiness,
        generatedAt: new Date().toISOString(),
        timeframe: state.analyticsTimeframe,
        metrics: {
          dsaProblemsSolved: `${state.dsaProblems.filter(p => p.solved).length} / ${state.dsaProblems.length}`,
          coreCSProficiency: `${coreCSAvg}%`,
          aptitudeMastery: state.aptitudeMastery,
          verbalMastery: state.verbalMastery,
          errorLogMastered: `${state.errorLog.filter(e => e.status === 'Mastered').length} / ${state.errorLog.length}`,
          streakDays: state.user.streakDays
        },
        skillGaps: state.user.skillGaps.map(g => ({
          name: g.name,
          domain: g.domain,
          userProf: g.userProf,
          reqProf: g.reqProf,
          priority: g.priority
        }))
      };

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(report, null, 2));
      const dlAnchor = document.createElement('a');
      dlAnchor.setAttribute("href", dataStr);
      dlAnchor.setAttribute("download", `agla_step_analytics_report_${state.user.name.replace(/\s+/g, '_').toLowerCase()}.json`);
      document.body.appendChild(dlAnchor);
      dlAnchor.click();
      document.body.removeChild(dlAnchor);

      triggerToast('📊 Performance Analytics Report downloaded successfully!');
    });
  }

  // =========================================================================
  // 17. RECOMMENDATIONS CENTER (SCR-Q01)
  // =========================================================================
  function renderRecommendationsContent() {
    const filter = state.recommendationsFilter || 'all';

    // 1. Un-matched Skill Gap Recommendations
    const gapRecs = state.user.skillGaps
      .filter(g => g.priority !== 'Matched')
      .map(g => ({
        id: `rec-${g.id}`,
        type: 'critical',
        tag: g.priority === 'High' ? 'Critical Gap' : 'Target Gap',
        title: `${g.name} Rapid Revision Drill`,
        time: '8 Mins',
        impact: `+${Math.max(2, Math.round((g.reqProf - g.userProf) / 5))}%`,
        rationale: `Target benchmark for ${state.user.targetCompany} requires ${g.reqProf}% proficiency (currently ${g.userProf}%).`,
        action: '/revision'
      }));

    // 2. Unresolved Mistake Concept Recommendations
    const errRecs = state.errorLog
      .filter(e => e.status === 'Needs Review')
      .map(e => ({
        id: `rec-${e.id}`,
        type: 'quick_wins',
        tag: 'Concept Review',
        title: `Re-test: ${e.topic}`,
        time: '5 Mins',
        impact: '+2%',
        rationale: `Missed in ${e.missedIn}. Re-testing ensures long-term conceptual retention.`,
        action: '/revision'
      }));

    // 3. Unsolved DSA Problem Recommendations
    const dsaRecs = state.dsaProblems
      .filter(p => !p.solved)
      .map(p => ({
        id: `rec-dsa-${p.id}`,
        type: p.weak ? 'critical' : 'quick_wins',
        tag: p.weak ? 'Weak Area Practice' : 'Coding Practice',
        title: `Solve: ${p.title}`,
        time: '15 Mins',
        impact: '+2%',
        rationale: `Frequent in ${p.company} technical screening rounds.`,
        action: `/dsa/${p.id}`
      }));

    // 4. Adaptive Mock Interview Recommendation
    const intRec = {
      id: 'rec-interview-sim',
      type: 'interviews',
      tag: 'Interview Prep',
      title: `${state.user.targetCompany} Adaptive Mock Interview (${state.interviewRoundType.toUpperCase()})`,
      time: '30 Mins',
      impact: '+6%',
      rationale: `Simulate multi-round conversational technical & architectural follow-up probes.`,
      action: '/interview'
    };

    const allCards = [...gapRecs, ...errRecs, ...dsaRecs, intRec];
    const nonDismissed = allCards.filter(c => !state.dismissedRecommendations.includes(c.id));
    const filtered = filter === 'all' ? nonDismissed : nonDismissed.filter(c => c.type === filter);

    return `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:6px;">Next Best Step Engine · SCR-Q01</span>
            <h2>Actionable Recommendations Center</h2>
          </div>
          <span style="font-size:0.85rem; color:var(--text-muted);">Live data-driven ranking (${nonDismissed.length} Active)</span>
        </div>
        <p style="color:var(--text-muted); margin-bottom:24px;">
          Prioritized preparation steps calculated from your un-matched competencies, unresolved mistakes, and ${state.user.targetCompany} benchmarks.
        </p>

        <!-- Filter Chips -->
        <div style="display:flex; gap:10px; margin-bottom:24px; flex-wrap:wrap;">
          <button class="btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm rec-filter-btn" data-filter="all">All Recommendations (${nonDismissed.length})</button>
          <button class="btn ${filter === 'critical' ? 'btn-primary' : 'btn-secondary'} btn-sm rec-filter-btn" data-filter="critical">Critical Gaps (${nonDismissed.filter(c => c.type === 'critical').length})</button>
          <button class="btn ${filter === 'quick_wins' ? 'btn-primary' : 'btn-secondary'} btn-sm rec-filter-btn" data-filter="quick_wins">Quick Wins (${nonDismissed.filter(c => c.type === 'quick_wins').length})</button>
          <button class="btn ${filter === 'interviews' ? 'btn-primary' : 'btn-secondary'} btn-sm rec-filter-btn" data-filter="interviews">Interview Prep (${nonDismissed.filter(c => c.type === 'interviews').length})</button>
        </div>

        <!-- Recommendation Cards List or Celebratory Empty State -->
        ${filtered.length === 0 ? `
          <div class="card" style="text-align:center; padding:48px 24px;">
            <div style="font-size:2.5rem; margin-bottom:12px;">🎉</div>
            <h3 style="margin-bottom:8px;">All Priority Recommendations Completed!</h3>
            <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:20px; max-width:540px; margin-left:auto; margin-right:auto;">
              Outstanding progress! All critical skill gaps, mistake re-tests, and algorithmic practice items have been resolved for ${state.user.targetCompany}.
            </p>
            <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
              ${state.dismissedRecommendations.length > 0 ? `
                <button class="btn btn-secondary btn-sm" id="restore-dismissed-recs-btn">Restore ${state.dismissedRecommendations.length} Dismissed Recommendations</button>
              ` : ''}
              <button class="btn btn-primary btn-sm" id="jump-dash-from-recs-btn">Return to Dashboard →</button>
            </div>
          </div>
        ` : `
          <div style="display:flex; flex-direction:column; gap:16px;">
            ${filtered.map(card => `
              <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px; border-left:4px solid ${card.type === 'critical' ? 'var(--color-coral)' : (card.type === 'quick_wins' ? 'var(--color-gold)' : 'var(--color-teal)')}; position:relative;">
                <div style="max-width:680px;">
                  <div style="display:flex; align-items:center; gap:10px; margin-bottom:6px; flex-wrap:wrap;">
                    <span class="badge ${card.type === 'critical' ? 'badge-coral' : (card.type === 'quick_wins' ? 'badge-gold' : 'badge-teal')}">${card.tag}</span>
                    <span style="font-size:0.8rem; color:var(--text-muted);">⏱️ ${card.time}</span>
                    <span class="badge badge-mint">${card.impact} Estimated Readiness</span>
                  </div>
                  <h3 style="font-size:1.15rem; margin-bottom:4px;">${card.title}</h3>
                  <p style="font-size:0.875rem; color:var(--text-muted); margin:0;">${card.rationale}</p>
                </div>

                <div style="display:flex; align-items:center; gap:10px;">
                  <button class="btn btn-primary btn-sm rec-start-action-btn" data-route="${card.action}">
                    Start Preparation →
                  </button>
                  <button class="btn btn-ghost btn-sm dismiss-rec-btn" data-id="${card.id}" title="Dismiss recommendation" style="color:var(--text-muted); font-size:1rem; padding:4px 8px;">
                    ✕
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `;
  }

  function attachRecommendationsEventListeners() {
    document.querySelectorAll('.rec-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.recommendationsFilter = btn.getAttribute('data-filter');
        render();
      });
    });

    document.querySelectorAll('.rec-start-action-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const route = btn.getAttribute('data-route') || '/revision';
        navigate(route);
      });
    });

    document.querySelectorAll('.dismiss-rec-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-id');
        if (id && !state.dismissedRecommendations.includes(id)) {
          state.dismissedRecommendations.push(id);
          triggerToast('Recommendation dismissed.');
          render();
        }
      });
    });

    document.getElementById('restore-dismissed-recs-btn')?.addEventListener('click', () => {
      state.dismissedRecommendations = [];
      triggerToast('✓ All dismissed recommendations restored.');
      render();
    });

    document.getElementById('jump-dash-from-recs-btn')?.addEventListener('click', () => navigate('/dashboard'));
  }

  // =========================================================================
  // 18. ACCOUNT SETTINGS & PRIVACY (SCR-R01)
  // =========================================================================
  function renderSettingsContent() {
    return `
      <div>
        <div style="margin-bottom:20px;">
          <span class="badge badge-teal" style="margin-bottom:6px;">Account & Security · SCR-R01</span>
          <h2>Settings & Institutional Privacy Controls</h2>
          <p style="color:var(--text-muted); margin-top:4px;">
            Manage credentials, review institutional privacy safeguards, and customize study goals and reminder preferences.
          </p>
        </div>

        <div style="display:flex; flex-direction:column; gap:24px; max-width:800px;">
          <!-- Institutional Document Lifecycle & Privacy Card -->
          <div class="card" style="border:2px solid var(--border-mint); background:var(--bg-mint-light);">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
              <div>
                <h3 style="color:var(--text-navy); font-size:1.15rem;">Institutional Enrollment Proof Lifecycle</h3>
                <p style="font-size:0.875rem; color:var(--text-muted); margin-top:2px;">
                  ${state.settingsDocPurged ? 'Document: <em>None (Purged)</em>' : `Uploaded ID: <strong>${state.onboardingData.idCardFile || 'dtu_student_id.pdf'}</strong> (${state.user.institution})`}
                </p>
              </div>
              <span class="badge ${state.settingsDocPurged ? 'badge-coral' : 'badge-teal'}">
                ${state.settingsDocPurged ? 'Document Purged' : 'Stored Securely in Review Queue'}
              </span>
            </div>

            <p style="font-size:0.875rem; color:var(--text-body); line-height:1.5; margin-bottom:16px;">
              Under our Student-First policy, institutional enrollment proof is reviewed solely to unlock verified student-tier simulations. We strictly never accept government IDs. Once verified, you may delete your uploaded verification document permanently.
            </p>

            ${state.settingsDocPurged ? `
              <div style="padding:10px 14px; background:var(--bg-white); border-radius:var(--radius-md); font-size:0.85rem; color:var(--color-teal); font-weight:600; border:1px solid var(--border-mint);">
                ✓ Verification document permanently purged from servers. Student verified status preserved.
              </div>
            ` : `
              <button class="btn btn-secondary btn-sm" id="purge-docs-action-btn" style="color:var(--color-coral); border-color:var(--color-coral);">
                🗑️ Purge Uploaded Verification Documents
              </button>
            `}
          </div>

          <!-- Daily Study Goal & Reminder Preferences -->
          <div class="card">
            <h3 style="margin-bottom:16px;">Daily Study Goal & Learning Reminders</h3>
            
            <div class="form-group" style="margin-bottom:20px;">
              <label class="form-label">Daily Study Goal Target</label>
              <div style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                <select class="form-select" id="settings-daily-goal-select" style="max-width:220px;">
                  <option value="2" ${(state.user.dailyTasksTotal || 3) === 2 ? 'selected' : ''}>2 Tasks / Day</option>
                  <option value="3" ${(state.user.dailyTasksTotal || 3) === 3 ? 'selected' : ''}>3 Tasks / Day (Recommended)</option>
                  <option value="4" ${(state.user.dailyTasksTotal || 3) === 4 ? 'selected' : ''}>4 Tasks / Day</option>
                  <option value="5" ${(state.user.dailyTasksTotal || 3) === 5 ? 'selected' : ''}>5 Tasks / Day (Intensive)</option>
                </select>
                <span style="font-size:0.85rem; color:var(--text-muted);">Reflects in the topbar header bar daily checklist.</span>
              </div>
            </div>

            <div style="font-size:0.875rem; font-weight:700; color:var(--text-navy); margin-bottom:12px;">Notification Channels</div>
            <div style="display:flex; flex-direction:column; gap:10px;">
              <label style="display:flex; align-items:center; gap:10px; font-size:0.875rem; cursor:pointer;">
                <input type="checkbox" id="toggle-reminder-daily" ${state.settingsReminders?.dailyPractice ? 'checked' : ''}>
                <span>Daily Practice Reminders & Streak Protection</span>
              </label>
              <label style="display:flex; align-items:center; gap:10px; font-size:0.875rem; cursor:pointer;">
                <input type="checkbox" id="toggle-reminder-weekly" ${state.settingsReminders?.weeklyDigest ? 'checked' : ''}>
                <span>Weekly Readiness Velocity Digest</span>
              </label>
              <label style="display:flex; align-items:center; gap:10px; font-size:0.875rem; cursor:pointer;">
                <input type="checkbox" id="toggle-reminder-alerts" ${state.settingsReminders?.errorAlerts ? 'checked' : ''}>
                <span>Smart Revision Spaced Repetition Alerts</span>
              </label>
            </div>
          </div>

          <!-- Account Security & Inline Password Form -->
          <div class="card">
            <h3 style="margin-bottom:16px;">Student Account Credentials</h3>
            <div class="form-group">
              <label class="form-label">Registered Email</label>
              <input type="email" class="form-input" value="${state.user.email}" disabled style="background:var(--bg-ivory);">
            </div>
            
            ${state.changePasswordFormOpen ? `
              <div style="padding:16px; background:var(--bg-ivory); border-radius:var(--radius-md); border:1px solid var(--border-light); margin-bottom:16px;">
                <h4 style="margin-bottom:12px;">Update Password</h4>
                ${state.passwordFormError ? `
                  <div style="padding:8px 12px; background:#FFF5F5; border:1px solid var(--color-coral); border-radius:var(--radius-sm); font-size:0.8125rem; color:var(--color-coral); margin-bottom:12px;">
                    ${state.passwordFormError}
                  </div>
                ` : ''}
                <div class="form-group">
                  <label class="form-label">Current Password</label>
                  <input type="password" class="form-input" id="pwd-current" placeholder="Enter current password">
                </div>
                <div class="form-group">
                  <label class="form-label">New Password (minimum 8 characters)</label>
                  <input type="password" class="form-input" id="pwd-new" placeholder="Enter new password">
                </div>
                <div class="form-group">
                  <label class="form-label">Confirm New Password</label>
                  <input type="password" class="form-input" id="pwd-confirm" placeholder="Re-enter new password">
                </div>
                <div style="display:flex; gap:10px; justify-content:flex-end;">
                  <button type="button" class="btn btn-secondary btn-sm" id="cancel-change-pwd-btn">Cancel</button>
                  <button type="button" class="btn btn-primary btn-sm" id="save-new-pwd-btn">Save New Password</button>
                </div>
              </div>
            ` : `
              <div class="form-group">
                <label class="form-label">Password</label>
                <input type="password" class="form-input" value="••••••••••••" disabled style="background:var(--bg-ivory);">
              </div>
              <button class="btn btn-secondary btn-sm" id="settings-change-pwd-btn">Change Password</button>
            `}
          </div>

          <!-- Data Portability & Account Deletion -->
          <div class="card">
            <h3 style="margin-bottom:14px;">Data Portability & Account Deletion</h3>
            <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:16px;">
              Export all your candidate telemetry or permanently wipe your account and all associated models.
            </p>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
              <button class="btn btn-secondary btn-sm" id="download-data-btn">Download My Data (JSON)</button>
              <button class="btn btn-secondary btn-sm" id="delete-account-btn" style="color:var(--color-coral); border-color:rgba(225,29,72,0.4);">
                Delete My Account
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function attachSettingsEventListeners() {
    document.getElementById('purge-docs-action-btn')?.addEventListener('click', () => {
      state.purgeModalOpen = true;
      render();
    });

    document.getElementById('settings-daily-goal-select')?.addEventListener('change', (e) => {
      state.user.dailyTasksTotal = parseInt(e.target.value, 10);
      triggerToast(`Daily study goal updated to ${state.user.dailyTasksTotal} tasks/day.`);
      render();
    });

    document.getElementById('toggle-reminder-daily')?.addEventListener('change', (e) => {
      if (!state.settingsReminders) state.settingsReminders = {};
      state.settingsReminders.dailyPractice = e.target.checked;
      triggerToast(e.target.checked ? 'Daily practice reminders enabled.' : 'Daily reminders muted.');
    });

    document.getElementById('toggle-reminder-weekly')?.addEventListener('change', (e) => {
      if (!state.settingsReminders) state.settingsReminders = {};
      state.settingsReminders.weeklyDigest = e.target.checked;
      triggerToast(e.target.checked ? 'Weekly digest enabled.' : 'Weekly digest muted.');
    });

    document.getElementById('toggle-reminder-alerts')?.addEventListener('change', (e) => {
      if (!state.settingsReminders) state.settingsReminders = {};
      state.settingsReminders.errorAlerts = e.target.checked;
      triggerToast(e.target.checked ? 'Spaced repetition alerts enabled.' : 'Alerts muted.');
    });

    document.getElementById('settings-change-pwd-btn')?.addEventListener('click', () => {
      state.changePasswordFormOpen = true;
      state.passwordFormError = '';
      render();
    });

    document.getElementById('cancel-change-pwd-btn')?.addEventListener('click', () => {
      state.changePasswordFormOpen = false;
      state.passwordFormError = '';
      render();
    });

    document.getElementById('save-new-pwd-btn')?.addEventListener('click', () => {
      const cur = document.getElementById('pwd-current')?.value;
      const pwdNew = document.getElementById('pwd-new')?.value;
      const pwdConfirm = document.getElementById('pwd-confirm')?.value;

      if (!cur) {
        state.passwordFormError = 'Please enter your current password.';
        render();
        return;
      }
      if (!pwdNew || pwdNew.length < 8) {
        state.passwordFormError = 'New password must be at least 8 characters long.';
        render();
        return;
      }
      if (pwdNew !== pwdConfirm) {
        state.passwordFormError = 'New passwords do not match.';
        render();
        return;
      }

      state.onboardingData.password = pwdNew;
      state.changePasswordFormOpen = false;
      state.passwordFormError = '';
      triggerToast('✓ Password updated successfully!');
      render();
    });

    document.getElementById('download-data-btn')?.addEventListener('click', () => {
      const exportPayload = {
        user: state.user,
        academicProfile: state.onboardingData,
        dsaStatus: state.dsaProblems.map(p => ({ id: p.id, title: p.title, solved: p.solved })),
        masteredConcepts: state.errorLog,
        aptitudeMastery: state.aptitudeMastery,
        verbalMastery: state.verbalMastery
      };
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportPayload, null, 2));
      const dlAnchor = document.createElement('a');
      dlAnchor.setAttribute("href", dataStr);
      dlAnchor.setAttribute("download", `agla_step_candidate_data_${state.user.name.replace(/\s+/g, '_').toLowerCase()}.json`);
      document.body.appendChild(dlAnchor);
      dlAnchor.click();
      document.body.removeChild(dlAnchor);
      triggerToast('Candidate data archive downloaded (JSON format).');
    });

    document.getElementById('delete-account-btn')?.addEventListener('click', () => {
      state.deleteAccountModalOpen = true;
      render();
    });
  }

  // =========================================================================
  // 19. FUTURE SCOPE PORTALS (CAMPUS & ECOSYSTEM)
  // =========================================================================
  function renderCampusAdminContent() {
    return `
      <div>
        <div style="margin-bottom:20px;">
          <span class="badge badge-gold" style="margin-bottom:6px;">FUTURE SCOPE · INSTITUTIONAL PORTAL</span>
          <h2>Campus Placement Cell Command Suite (/campus/admin)</h2>
          <p style="color:var(--text-muted); margin-top:4px;">
            Preview of planned institutional tools for Training & Placement Officers (TPOs) and Department Heads.
          </p>
        </div>

        <!-- TPO Batch Overview Cards -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:20px; margin-bottom:28px;">
          <div class="card">
            <div style="font-size:0.8125rem; color:var(--text-muted);">Batch Size (2025 Passing)</div>
            <div style="font-size:1.75rem; font-weight:800; color:var(--text-navy); margin:4px 0;">480 Students</div>
            <span class="badge badge-teal">94% Profiled</span>
          </div>

          <div class="card">
            <div style="font-size:0.8125rem; color:var(--text-muted);">Cohort Average Readiness</div>
            <div style="font-size:1.75rem; font-weight:800; color:var(--color-teal); margin:4px 0;">64.2%</div>
            <span class="badge badge-mint">+12% vs last month</span>
          </div>

          <div class="card">
            <div style="font-size:0.8125rem; color:var(--text-muted);">Upcoming Campus Drives</div>
            <div style="font-size:1.75rem; font-weight:800; color:var(--color-coral); margin:4px 0;">3 Scheduled</div>
            <span class="badge badge-coral">Amazon, TCS, Infosys</span>
          </div>
        </div>

        <!-- Department Skill-Gap Heatmap -->
        <div class="card" style="margin-bottom:28px;">
          <h3 style="margin-bottom:14px;">Department-Wise Competency Heatmap (Planned)</h3>
          <table class="error-log-table">
            <thead>
              <tr>
                <th>Branch</th>
                <th>DSA / Problem Solving</th>
                <th>Core CS (DBMS/OS)</th>
                <th>Quantitative Aptitude</th>
                <th>Drive Readiness</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Computer Science & Eng (CSE)</strong></td>
                <td><span class="badge badge-teal">76% Ready</span></td>
                <td><span class="badge badge-gold">62% Reviewing</span></td>
                <td><span class="badge badge-teal">85% Ready</span></td>
                <td><strong>74.3%</strong></td>
              </tr>
              <tr>
                <td><strong>Information Technology (IT)</strong></td>
                <td><span class="badge badge-teal">71% Ready</span></td>
                <td><span class="badge badge-coral">48% Weak</span></td>
                <td><span class="badge badge-teal">82% Ready</span></td>
                <td><strong>67.0%</strong></td>
              </tr>
              <tr>
                <td><strong>Electronics & Comm (ECE)</strong></td>
                <td><span class="badge badge-gold">58% Reviewing</span></td>
                <td><span class="badge badge-coral">42% Weak</span></td>
                <td><span class="badge badge-teal">88% Ready</span></td>
                <td><strong>62.6%</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.85rem; color:var(--text-muted);">This is a static preview shell of future institutional capabilities.</span>
          <button class="btn btn-secondary btn-sm" id="campus-return-btn">Return to Student Dashboard →</button>
        </div>
      </div>
    `;
  }

  function attachCampusAdminEventListeners() {
    document.getElementById('campus-return-btn')?.addEventListener('click', () => navigate('/dashboard'));
  }

  function renderPartnersTalentContent() {
    return `
      <div>
        <div style="margin-bottom:20px;">
          <span class="badge badge-gold" style="margin-bottom:6px;">FUTURE SCOPE · ECOSYSTEM TALENT NETWORK</span>
          <h2>Corporate Recruiter Talent Pipeline (/partners/talent)</h2>
          <p style="color:var(--text-muted); margin-top:4px;">
            Preview of planned verified candidate matching portal for corporate hiring partners.
          </p>
        </div>

        <!-- Anonymized Verified Candidate Passports -->
        <div class="card" style="margin-bottom:28px;">
          <h3 style="margin-bottom:16px;">Verified Candidate Skill Passports (Live Benchmark Matching)</h3>
          <div style="display:flex; flex-direction:column; gap:16px;">
            <div style="padding:16px; border:1px solid var(--border-light); border-radius:var(--radius-md); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
              <div>
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:4px;">
                  <strong style="color:var(--text-navy);">Candidate #DTU-4821 (Final Year B.Tech CSE)</strong>
                  <span class="badge badge-teal">Amazon SDE-1 Ready (82%)</span>
                </div>
                <div style="font-size:0.85rem; color:var(--text-muted);">
                  Verified Skills: Python, React, Concurrency, PostgreSQL · 2 Distributed Projects Audited
                </div>
              </div>
              <button class="btn btn-primary btn-sm partner-req-btn">Request Interview Preview</button>
            </div>

            <div style="padding:16px; border:1px solid var(--border-light); border-radius:var(--radius-md); display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
              <div>
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:4px;">
                  <strong style="color:var(--text-navy);">Candidate #NIT-9014 (Final Year B.Tech IT)</strong>
                  <span class="badge badge-teal">Full Stack Ready (79%)</span>
                </div>
                <div style="font-size:0.85rem; color:var(--text-muted);">
                  Verified Skills: JavaScript, Node.js, Express, MongoDB · Real-Time Web Architecture
                </div>
              </div>
              <button class="btn btn-primary btn-sm partner-req-btn">Request Interview Preview</button>
            </div>
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.85rem; color:var(--text-muted);">This is a static preview shell of future enterprise recruiter workflows.</span>
          <button class="btn btn-secondary btn-sm" id="partner-return-btn">Return to Student Dashboard →</button>
        </div>
      </div>
    `;
  }

  function attachPartnersTalentEventListeners() {
    document.getElementById('partner-return-btn')?.addEventListener('click', () => navigate('/dashboard'));
    document.querySelectorAll('.partner-req-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        triggerToast("Ecosystem Feature: Interview request routed to candidate placement coordinator.");
      });
    });
  }

  // Initial Boot
  window.addEventListener('DOMContentLoaded', () => {
    const hash = window.location.hash.replace('#', '') || '/';
    state.currentRoute = hash;
    render();
  });

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    const hash = window.location.hash.replace('#', '') || '/';
    state.currentRoute = hash;
    render();
  }

})();
