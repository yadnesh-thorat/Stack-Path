import { DataQaTopic } from './dataAndQa';

export const OS_TOPICS: DataQaTopic[] = [
  {
    id: 1,
    track: 'Data Analysis', // rendered with OS label in OsView
    level: 'Beginner',
    title: 'Process vs Thread & Process Control Block (PCB)',
    summary: 'A **Process** is an independent program in execution with its own isolated virtual address space. A **Thread** is the smallest unit of CPU execution inside a process, sharing heap/code memory with sibling threads.',
    keyPoints: [
      'PCB stores Process ID (PID), Program Counter, CPU Registers, Memory limits, and State (New, Ready, Running, Waiting, Terminated).',
      'Thread context switch is faster than Process context switch because page tables/memory mappings stay the same.',
    ],
    code: `import threading, os

def worker(name):
    print(f"Thread {name} running inside PID {os.getpid()}")

t1 = threading.Thread(target=worker, args=("A",))
t2 = threading.Thread(target=worker, args=("B",))
t1.start(); t2.start(); t1.join(); t2.join()`,
    tip: 'Interviewers love asking: "Why does Chrome use multiple processes for tabs?" -> Crash & security isolation!',
  },
  {
    id: 2,
    track: 'Data Analysis',
    level: 'Beginner',
    title: 'CPU Scheduling: FCFS, SJF, Priority & Round Robin',
    summary: 'The OS Scheduler picks which Ready process gets the CPU next. **FCFS** (FIFO queue), **SJF** (shortest burst first—optimal avg wait time), **Round Robin** (fixed time quantum `q`—best for interactive responsiveness).',
    keyPoints: [
      'Turnaround Time = Completion - Arrival; Waiting Time = Turnaround - Burst.',
      'Starvation (low-priority process never runs) is solved by **Aging** (gradually boosting priority over time).',
    ],
    code: `# Round Robin Simulation (Time Quantum = 2)
from collections import deque
q = deque([("P1", 5), ("P2", 3), ("P3", 1)])
quantum = 2
while q:
    pid, rem = q.popleft()
    run = min(rem, quantum)
    print(f"Run {pid} for {run}ms")
    if rem - run > 0:
        q.append((pid, rem - run))`,
    tip: 'Round Robin with small quantum gives great response time; too small causes excessive context-switch overhead.',
  },
  {
    id: 3,
    track: 'Data Analysis',
    level: 'Intermediate',
    title: 'Deadlock, 4 Coffman Conditions & Prevention',
    summary: 'Deadlock occurs when a set of processes are permanently blocked because each holds a resource and waits for another held by the other.',
    keyPoints: [
      '4 Necessary Conditions: 1) Mutual Exclusion, 2) Hold & Wait, 3) No Preemption, 4) Circular Wait.',
      'Break **Circular Wait** by enforcing a strict lock acquisition order (e.g., always lock `id_min` before `id_max`).',
    ],
    code: `# Deadlock-Free Lock Ordering
def transfer(acct_a, acct_b, amt):
    first, second = sorted([acct_a, acct_b], key=lambda a: a.id)
    with first.lock:
        with second.lock:
            acct_a.bal -= amt
            acct_b.bal += amt`,
    tip: 'Mention Banker’s Algorithm for Deadlock Avoidance in theory interviews.',
  },
  {
    id: 4,
    track: 'Data Analysis',
    level: 'Intermediate',
    title: 'Mutex vs Semaphore & Producer-Consumer Problem',
    summary: 'A **Mutex** is a binary lock with ownership (only the thread that locked it can unlock it). A **Semaphore** is a signaling counter (`wait`/`signal`) allowing up to `N` threads (e.g. a connection pool of 5).',
    keyPoints: [
      'Binary Semaphore (`1`) vs Counting Semaphore (`N`).',
      'Producer-Consumer uses a bounded buffer + `empty`/`full` semaphores + a mutex.',
    ],
    code: `import threading
pool_sem = threading.Semaphore(3)  # Max 3 concurrent DB connections

def query_db(i):
    with pool_sem:
        print(f"Worker {i} acquired DB slot")`,
    tip: 'Key difference: Mutex has **ownership**; Semaphore is a **signaling** counter.',
  },
  {
    id: 5,
    track: 'Data Analysis',
    level: 'Intermediate',
    title: 'Virtual Memory, Paging, TLB & Thrashing',
    summary: 'Virtual Memory gives each process a contiguous address space split into fixed-size **Pages** mapped to physical RAM **Frames** via a Page Table (cached in hardware **TLB**).',
    keyPoints: [
      '**Page Fault**: Accessing a page not currently in RAM (OS loads it from disk swap).',
      '**Thrashing**: System spends more time swapping pages to/from disk than executing instructions.',
    ],
    code: `# Page Address Translation Concept
page_size = 4096  # 4 KB
virtual_addr = 10000
page_num = virtual_addr // page_size
offset = virtual_addr % page_size
print(f"Page #{page_num}, Offset {offset}")`,
    tip: 'TLB (Translation Lookaside Buffer) is an ultra-fast hardware cache for recent Page Table lookups.',
  },
  {
    id: 6,
    track: 'Data Analysis',
    level: 'Advanced',
    title: 'Page Replacement Algorithms (FIFO vs LRU vs Optimal)',
    summary: 'When RAM frames are full and a Page Fault occurs, the OS evicts a page: **FIFO** (oldest loaded), **LRU** (Least Recently Used—great locality), **Optimal** (evicts page unused longest in future).',
    keyPoints: [
      '**Belady’s Anomaly**: In FIFO, adding MORE frames can surprisingly cause MORE page faults!',
      'LRU is implemented in `O(1)` using a HashMap + Doubly Linked List (or `OrderedDict`).',
    ],
    code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, cap):
        self.cap, self.cache = cap, OrderedDict()
    def get(self, k):
        if k not in self.cache: return -1
        self.cache.move_to_end(k); return self.cache[k]
    def put(self, k, v):
        self.cache[k] = v; self.cache.move_to_end(k)
        if len(self.cache) > self.cap: self.cache.popitem(last=False)`,
    tip: 'LRU Cache is one of the most frequently asked coding + OS crossover questions!',
  },
  {
    id: 7,
    track: 'Data Analysis',
    level: 'Beginner',
    title: 'User Mode vs Kernel Mode & System Calls (`fork`, `exec`, `wait`)',
    summary: 'CPUs run apps in restricted **User Mode** and OS code in privileged **Kernel Mode**. User apps request hardware/file/network access via **System Calls** (`open`, `read`, `fork`, `socket`).',
    keyPoints: [
      '`fork()` creates a child process (returns `0` to child, child PID to parent).',
      '`exec()` replaces the current process image with a new program.',
      'Zombie process = finished child whose parent hasn’t called `wait()` yet.',
    ],
    code: `# Classic Process Creation Flow (POSIX)
# pid = os.fork()
# if pid == 0: print("Child Process")
# else: os.wait(); print("Parent waited for Child")`,
    tip: 'Know the difference between a **Zombie** process (terminated, entry still in process table) and an **Orphan** process (parent died first, adopted by `init`/PID 1).',
  },
  {
    id: 8,
    track: 'Data Analysis',
    level: 'Beginner',
    title: 'Classic Interview Coding: Prime, Fibonacci, Factorial, GCD & Binary Search',
    summary: 'Every student gets asked these foundational programming problems in technical screens—know their `O(sqrt(n))`, `O(log n)`, and `O(n)` optimal solutions cold!',
    keyPoints: [
      'Prime check: loop `i = 2` while `i * i <= n` (`O(sqrt(n))`).',
      'Fibonacci: iterative `a, b = b, a + b` (`O(n)` time, `O(1)` space).',
      'GCD (Euclidean): `while b: a, b = b, a % b; return a` (`O(log min(a,b))`).',
    ],
    code: `def is_prime(n):
    if n < 2: return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0: return False
    return True

def gcd(a, b):
    while b: a, b = b, a % b
    return a

print("Prime 29?", is_prime(29), "| GCD(48, 18):", gcd(48, 18))`,
    tip: 'Never write exponential `O(2^n)` recursive Fibonacci in an interview without memoization or an iterative loop!',
  },
];
