export interface GitCommitNode {
  id: string;
  x: number;
  y: number;
  label: string;
  parent?: string;
  parent2?: string;
  tone?: 'ok' | 'active' | 'warn' | 'muted';
}

export interface GitBranchPtr {
  name: string;
  target: string;
}

export interface GitStep {
  cmd: string;
  narrative: string;
  working?: string[];
  staging?: string[];
  repo?: string[];
  remote?: string[];
  stash?: string[];
  commits?: GitCommitNode[];
  branches?: GitBranchPtr[];
  head?: string;
}

export interface GitQuestion {
  id: number;
  part: string;
  title: string;
  answer: string;
  steps: GitStep[];
}

export const GIT_QUESTIONS: GitQuestion[] = [
  {
    "id": 1,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What is Git?",
    "answer": "Git is a **distributed version control system (DVCS)** that tracks changes to source code over time and lets multiple developers collaborate without overwriting each other's work.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 2,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What is the difference between Git and GitHub?",
    "answer": "**Git** is the local command-line tool that tracks code history. **GitHub** (like GitLab/Bitbucket) is a cloud hosting platform for Git repositories that adds Pull Requests, Issues, and CI/CD.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 3,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What are the 3 states/areas in Git?",
    "answer": "1. **Working Directory:** Files you are currently editing on disk.\n2. **Staging Area (Index):** Snapshot of changes marked with `git add` for the next commit.\n3. **Local Repository (`.git`):** Permanently saved commit history.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 4,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What is inside the `.git` folder?",
    "answer": "The entire local Git database: commit objects, branches, tags, remotes, config, and `HEAD`. Deleting `.git` removes all Git history from the folder.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 5,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What is a Commit?",
    "answer": "A commit is a snapshot of your staged files at a point in time, identified by a unique **SHA-1 hash** (e.g., `a1b2c3d`), containing the author, timestamp, message, and pointer to its parent commit.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 6,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What is `HEAD` in Git?",
    "answer": "`HEAD` is a pointer to your **current location**\u2014usually pointing to the latest commit on the branch you currently have checked out (e.g., `HEAD -> main`).",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "Normally `HEAD -> main -> C3`. `HEAD` points to a branch name.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "v1",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "v2",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git checkout C2",
        "narrative": "Detached HEAD! `HEAD` points directly to commit `C2` instead of a branch.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "v1",
            "parent": "C1",
            "tone": "active"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "v2",
            "parent": "C2"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          }
        ],
        "head": "C2 (detached)"
      }
    ]
  },
  {
    "id": 7,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What is \"Detached HEAD\" state?",
    "answer": "When you check out a specific commit hash (`git checkout a1b2c3d`) instead of a branch name, `HEAD` points directly to a commit. Any new commits made here won't belong to any branch unless you create one (`git switch -c new-branch`).",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "Normally `HEAD -> main -> C3`. `HEAD` points to a branch name.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "v1",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "v2",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git checkout C2",
        "narrative": "Detached HEAD! `HEAD` points directly to commit `C2` instead of a branch.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "v1",
            "parent": "C1",
            "tone": "active"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "v2",
            "parent": "C2"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          }
        ],
        "head": "C2 (detached)"
      }
    ]
  },
  {
    "id": 8,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What is `.gitignore`?",
    "answer": "A file listing patterns (`node_modules/`, `.env`, `*.log`) that Git should ignore so build artifacts and secrets are never tracked or committed.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 9,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "What if a file is already tracked and you add it to `.gitignore` later?",
    "answer": "`.gitignore` only ignores *untracked* files. You must untrack it first without deleting it from disk: `git rm --cached .env`.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 10,
    "part": "Part 1: Git Fundamentals & Architecture (Q1\u2013Q10)",
    "title": "How do you check your current status and commit history?",
    "answer": "`git status` shows modified/staged/untracked files; `git log --oneline --graph` shows a compact visual commit history.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 11,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "What is `git init` vs `git clone`?",
    "answer": "`git init` creates a brand-new empty Git repo in an existing folder. `git clone <url>` downloads an existing remote repository along with its full history.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "Your Local Repo has `C1, C2`. Remote `origin` (GitHub) has a new teammate commit `C3`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "remote": [
          "C1",
          "C2",
          "C3 (origin/main)"
        ]
      },
      {
        "cmd": "git fetch origin",
        "narrative": "`git fetch` downloads `C3` metadata safely into `origin/main` without changing your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "origin/main -> C3"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      },
      {
        "cmd": "git pull / git push",
        "narrative": "`git pull` merges `C3` into your local branch; `git push` uploads your local commits to GitHub `origin`.",
        "working": [
          "Synced with C3"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3 (main)"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      }
    ]
  },
  {
    "id": 12,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "What does `git add .` vs `git add -p` do?",
    "answer": "`git add .` stages all changes in the current directory. `git add -p` (patch mode) lets you interactively review and stage specific chunks (hunks) of a file.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 13,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "What is a Branch in Git?",
    "answer": "A branch is simply a lightweight, movable pointer to a specific commit\u2014making branching and switching nearly instant.",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `HEAD -> main` at commit `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git switch -c feature/login",
        "narrative": "Creates a lightweight pointer `feature/login` at `C2` and moves `HEAD` to it.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C2"
          }
        ],
        "head": "feature/login"
      },
      {
        "cmd": "git commit -m 'feat: login'",
        "narrative": "New commit `C3` advances `feature/login`, while `main` stays untouched at `C2`!",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 78,
            "y": 110,
            "label": "login",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C3"
          }
        ],
        "head": "feature/login"
      }
    ]
  },
  {
    "id": 14,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "How do you create and switch to a new branch?",
    "answer": "Modern syntax: `git switch -c feature/login` (or older `git checkout -b feature/login`).",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `HEAD -> main` at commit `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git switch -c feature/login",
        "narrative": "Creates a lightweight pointer `feature/login` at `C2` and moves `HEAD` to it.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C2"
          }
        ],
        "head": "feature/login"
      },
      {
        "cmd": "git commit -m 'feat: login'",
        "narrative": "New commit `C3` advances `feature/login`, while `main` stays untouched at `C2`!",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 78,
            "y": 110,
            "label": "login",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C3"
          }
        ],
        "head": "feature/login"
      }
    ]
  },
  {
    "id": 15,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "How do you rename a branch?",
    "answer": "Local current branch: `git branch -m new-name`.",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `HEAD -> main` at commit `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git switch -c feature/login",
        "narrative": "Creates a lightweight pointer `feature/login` at `C2` and moves `HEAD` to it.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C2"
          }
        ],
        "head": "feature/login"
      },
      {
        "cmd": "git commit -m 'feat: login'",
        "narrative": "New commit `C3` advances `feature/login`, while `main` stays untouched at `C2`!",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 78,
            "y": 110,
            "label": "login",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C3"
          }
        ],
        "head": "feature/login"
      }
    ]
  },
  {
    "id": 16,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "How do you delete a local branch vs a remote branch?",
    "answer": "- Local: `git branch -d branch-name` (safe) or `-D` (force delete).\n- Remote: `git push origin --delete branch-name`.",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `HEAD -> main` at commit `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git switch -c feature/login",
        "narrative": "Creates a lightweight pointer `feature/login` at `C2` and moves `HEAD` to it.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C2"
          }
        ],
        "head": "feature/login"
      },
      {
        "cmd": "git commit -m 'feat: login'",
        "narrative": "New commit `C3` advances `feature/login`, while `main` stays untouched at `C2`!",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 78,
            "y": 110,
            "label": "login",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C3"
          }
        ],
        "head": "feature/login"
      }
    ]
  },
  {
    "id": 17,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "What is `git diff` vs `git diff --staged`?",
    "answer": "- `git diff`: Shows unstaged changes (Working Directory vs Staging Area).\n- `git diff --staged`: Shows staged changes ready to be committed (Staging Area vs Last Commit).",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `HEAD -> main` at commit `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git switch -c feature/login",
        "narrative": "Creates a lightweight pointer `feature/login` at `C2` and moves `HEAD` to it.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C2"
          }
        ],
        "head": "feature/login"
      },
      {
        "cmd": "git commit -m 'feat: login'",
        "narrative": "New commit `C3` advances `feature/login`, while `main` stays untouched at `C2`!",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 78,
            "y": 110,
            "label": "login",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C3"
          }
        ],
        "head": "feature/login"
      }
    ]
  },
  {
    "id": 18,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "What is `git commit --amend`?",
    "answer": "Modifies the **most recent commit** (e.g., fixing a typo in the commit message or adding a forgotten file). *Never amend commits already pushed to a shared branch.*",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 19,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "What is `origin` in Git?",
    "answer": "`origin` is simply the default alias name given to the remote repository URL you cloned from. You can view remotes with `git remote -v`.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "Your Local Repo has `C1, C2`. Remote `origin` (GitHub) has a new teammate commit `C3`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "remote": [
          "C1",
          "C2",
          "C3 (origin/main)"
        ]
      },
      {
        "cmd": "git fetch origin",
        "narrative": "`git fetch` downloads `C3` metadata safely into `origin/main` without changing your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "origin/main -> C3"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      },
      {
        "cmd": "git pull / git push",
        "narrative": "`git pull` merges `C3` into your local branch; `git push` uploads your local commits to GitHub `origin`.",
        "working": [
          "Synced with C3"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3 (main)"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      }
    ]
  },
  {
    "id": 20,
    "part": "Part 2: Daily Commands & Branching (Q11\u2013Q20)",
    "title": "What is `git push -u origin main` (`--set-upstream`)?",
    "answer": "The `-u` flag links your local branch to the remote branch so future commands only need `git push` or `git pull`.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "Your Local Repo has `C1, C2`. Remote `origin` (GitHub) has a new teammate commit `C3`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "remote": [
          "C1",
          "C2",
          "C3 (origin/main)"
        ]
      },
      {
        "cmd": "git fetch origin",
        "narrative": "`git fetch` downloads `C3` metadata safely into `origin/main` without changing your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "origin/main -> C3"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      },
      {
        "cmd": "git pull / git push",
        "narrative": "`git pull` merges `C3` into your local branch; `git push` uploads your local commits to GitHub `origin`.",
        "working": [
          "Synced with C3"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3 (main)"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      }
    ]
  },
  {
    "id": 21,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is the difference between `git fetch` and `git pull`?",
    "answer": "- `git fetch`: Downloads new commits from the remote **without** touching your local working files (safe to inspect first).\n- `git pull`: Runs `git fetch` + `git merge` (or `rebase`) automatically into your current branch.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "Your Local Repo has `C1, C2`. Remote `origin` (GitHub) has a new teammate commit `C3`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "remote": [
          "C1",
          "C2",
          "C3 (origin/main)"
        ]
      },
      {
        "cmd": "git fetch origin",
        "narrative": "`git fetch` downloads `C3` metadata safely into `origin/main` without changing your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "origin/main -> C3"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      },
      {
        "cmd": "git pull / git push",
        "narrative": "`git pull` merges `C3` into your local branch; `git push` uploads your local commits to GitHub `origin`.",
        "working": [
          "Synced with C3"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3 (main)"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      }
    ]
  },
  {
    "id": 22,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is a Fast-Forward Merge?",
    "answer": "When the target branch (`main`) has no new commits since you branched off, Git simply moves the `main` pointer forward\u2014no extra merge commit is created.",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "`main` is still at `C2` (no new commits), while `feature` has `F1` ahead of it.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 65,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "F1",
            "x": 78,
            "y": 65,
            "label": "feat",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git merge feature",
        "narrative": "Fast-Forward! Git simply slides the `main` pointer forward to `F1`\u2014no extra merge commit needed.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 65,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "F1",
            "x": 78,
            "y": 65,
            "label": "feat",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "F1"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 23,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is a 3-Way Merge?",
    "answer": "When both `main` and your feature branch have new commits, Git compares three snapshots (common ancestor + both branch tips) and creates a new **merge commit**.",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "Both `main` (`C3`) and `feature` (`F1`) have diverged from common ancestor `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 16,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 38,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 62,
            "y": 40,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 62,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git merge feature",
        "narrative": "3-Way Merge compares `C2`, `C3`, and `F1`. If same lines conflict, resolve markers (`<<<<<<<`, `=======`, `>>>>>>>`) and `git commit` to create merge commit `M1`.",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 55,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 34,
            "y": 55,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 56,
            "y": 38,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 56,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2"
          },
          {
            "id": "M1",
            "x": 82,
            "y": 55,
            "label": "merge",
            "parent": "C3",
            "parent2": "F1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "M1"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 24,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is `git merge --squash`?",
    "answer": "Combines all commits from a feature branch into a single set of staged changes on `main`, keeping `main` history clean with one commit per feature.",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "Both `main` (`C3`) and `feature` (`F1`) have diverged from common ancestor `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 16,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 38,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 62,
            "y": 40,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 62,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git merge feature",
        "narrative": "3-Way Merge compares `C2`, `C3`, and `F1`. If same lines conflict, resolve markers (`<<<<<<<`, `=======`, `>>>>>>>`) and `git commit` to create merge commit `M1`.",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 55,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 34,
            "y": 55,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 56,
            "y": 38,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 56,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2"
          },
          {
            "id": "M1",
            "x": 82,
            "y": 55,
            "label": "merge",
            "parent": "C3",
            "parent2": "F1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "M1"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 25,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is `git rebase`?",
    "answer": "Rebasing replays your feature branch commits on top of the latest `main` commit, creating a **linear, clean commit history** without merge commits.",
    "steps": [
      {
        "cmd": "git switch feature",
        "narrative": "`main` moved ahead to `C3` while `feature` has `F1` and `F2` branched off `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 15,
            "y": 45,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 36,
            "y": 45,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 58,
            "y": 45,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 58,
            "y": 115,
            "label": "login",
            "parent": "C2",
            "tone": "active"
          },
          {
            "id": "F2",
            "x": 78,
            "y": 115,
            "label": "ui",
            "parent": "F1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2"
          }
        ],
        "head": "feature"
      },
      {
        "cmd": "git rebase main",
        "narrative": "Git replays `F1` and `F2` onto the tip of `main` (`C3`) as new commits `F1'` and `F2'`\u2014creating a clean linear history!",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 32,
            "y": 65,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 50,
            "y": 65,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1'",
            "x": 68,
            "y": 65,
            "label": "login",
            "parent": "C3",
            "tone": "ok"
          },
          {
            "id": "F2'",
            "x": 86,
            "y": 65,
            "label": "ui",
            "parent": "F1'",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2'"
          }
        ],
        "head": "feature"
      }
    ]
  },
  {
    "id": 26,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "When should you NEVER use `git rebase`?",
    "answer": "**Golden Rule of Rebasing:** Never rebase commits that have already been pushed to a **shared/public branch** (`main`), because rebasing rewrites commit hashes and breaks teammates' histories.",
    "steps": [
      {
        "cmd": "git switch feature",
        "narrative": "`main` moved ahead to `C3` while `feature` has `F1` and `F2` branched off `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 15,
            "y": 45,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 36,
            "y": 45,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 58,
            "y": 45,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 58,
            "y": 115,
            "label": "login",
            "parent": "C2",
            "tone": "active"
          },
          {
            "id": "F2",
            "x": 78,
            "y": 115,
            "label": "ui",
            "parent": "F1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2"
          }
        ],
        "head": "feature"
      },
      {
        "cmd": "git rebase main",
        "narrative": "Git replays `F1` and `F2` onto the tip of `main` (`C3`) as new commits `F1'` and `F2'`\u2014creating a clean linear history!",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 32,
            "y": 65,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 50,
            "y": 65,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1'",
            "x": 68,
            "y": 65,
            "label": "login",
            "parent": "C3",
            "tone": "ok"
          },
          {
            "id": "F2'",
            "x": 86,
            "y": 65,
            "label": "ui",
            "parent": "F1'",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2'"
          }
        ],
        "head": "feature"
      }
    ]
  },
  {
    "id": 27,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is a Merge Conflict and why does it happen?",
    "answer": "A conflict happens when two branches edit the **same lines** of the same file (or one deletes a file the other edited), and Git cannot decide which version to keep.",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "Both `main` (`C3`) and `feature` (`F1`) have diverged from common ancestor `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 16,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 38,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 62,
            "y": 40,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 62,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git merge feature",
        "narrative": "3-Way Merge compares `C2`, `C3`, and `F1`. If same lines conflict, resolve markers (`<<<<<<<`, `=======`, `>>>>>>>`) and `git commit` to create merge commit `M1`.",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 55,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 34,
            "y": 55,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 56,
            "y": 38,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 56,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2"
          },
          {
            "id": "M1",
            "x": 82,
            "y": 55,
            "label": "merge",
            "parent": "C3",
            "parent2": "F1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "M1"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 28,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "How do you resolve a Merge Conflict?",
    "answer": "1. Open the conflicted file and look for `<<<<<<< HEAD`, `=======`, `>>>>>>> branch`.\n2. Edit the file to keep the desired code and remove the conflict markers.\n3. Run `git add <file>` and `git commit` (or `git rebase --continue` if rebasing).",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "Both `main` (`C3`) and `feature` (`F1`) have diverged from common ancestor `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 16,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 38,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 62,
            "y": 40,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 62,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git merge feature",
        "narrative": "3-Way Merge compares `C2`, `C3`, and `F1`. If same lines conflict, resolve markers (`<<<<<<<`, `=======`, `>>>>>>>`) and `git commit` to create merge commit `M1`.",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 55,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 34,
            "y": 55,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 56,
            "y": 38,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 56,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2"
          },
          {
            "id": "M1",
            "x": 82,
            "y": 55,
            "label": "merge",
            "parent": "C3",
            "parent2": "F1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "M1"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 29,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "How do you abort a merge or rebase if things go wrong?",
    "answer": "`git merge --abort` or `git rebase --abort` safely returns you to the state before you started.",
    "steps": [
      {
        "cmd": "git switch feature",
        "narrative": "`main` moved ahead to `C3` while `feature` has `F1` and `F2` branched off `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 15,
            "y": 45,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 36,
            "y": 45,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 58,
            "y": 45,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 58,
            "y": 115,
            "label": "login",
            "parent": "C2",
            "tone": "active"
          },
          {
            "id": "F2",
            "x": 78,
            "y": 115,
            "label": "ui",
            "parent": "F1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2"
          }
        ],
        "head": "feature"
      },
      {
        "cmd": "git rebase main",
        "narrative": "Git replays `F1` and `F2` onto the tip of `main` (`C3`) as new commits `F1'` and `F2'`\u2014creating a clean linear history!",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 32,
            "y": 65,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 50,
            "y": 65,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1'",
            "x": 68,
            "y": 65,
            "label": "login",
            "parent": "C3",
            "tone": "ok"
          },
          {
            "id": "F2'",
            "x": 86,
            "y": 65,
            "label": "ui",
            "parent": "F1'",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2'"
          }
        ],
        "head": "feature"
      }
    ]
  },
  {
    "id": 30,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is `git cherry-pick <commit-hash>`?",
    "answer": "Copies a **single specific commit** from another branch and applies it onto your current branch (e.g., applying a hotfix commit to `production` without merging the whole feature branch).",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "You want ONLY commit `F2 (hotfix)` from `feature` without merging `F1`.",
        "commits": [
          {
            "id": "C1",
            "x": 18,
            "y": 45,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 42,
            "y": 45,
            "label": "prod",
            "parent": "C1"
          },
          {
            "id": "F1",
            "x": 42,
            "y": 115,
            "label": "wip",
            "parent": "C1",
            "tone": "muted"
          },
          {
            "id": "F2",
            "x": 68,
            "y": 115,
            "label": "hotfix!",
            "parent": "F1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature",
            "target": "F2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git cherry-pick F2",
        "narrative": "`git cherry-pick F2` copies only `F2`'s diff onto `main` as `C3`!",
        "commits": [
          {
            "id": "C1",
            "x": 18,
            "y": 45,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 42,
            "y": 45,
            "label": "prod",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 72,
            "y": 45,
            "label": "hotfix'",
            "parent": "C2",
            "tone": "ok"
          },
          {
            "id": "F1",
            "x": 42,
            "y": 115,
            "label": "wip",
            "parent": "C1",
            "tone": "muted"
          },
          {
            "id": "F2",
            "x": 68,
            "y": 115,
            "label": "hotfix!",
            "parent": "F1"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 31,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is `git pull --rebase`?",
    "answer": "Fetches remote changes and replays your local unpushed commits on top of them instead of creating a messy `\"Merge branch 'main' of ...\"` commit.",
    "steps": [
      {
        "cmd": "git switch feature",
        "narrative": "`main` moved ahead to `C3` while `feature` has `F1` and `F2` branched off `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 15,
            "y": 45,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 36,
            "y": 45,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 58,
            "y": 45,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 58,
            "y": 115,
            "label": "login",
            "parent": "C2",
            "tone": "active"
          },
          {
            "id": "F2",
            "x": 78,
            "y": 115,
            "label": "ui",
            "parent": "F1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2"
          }
        ],
        "head": "feature"
      },
      {
        "cmd": "git rebase main",
        "narrative": "Git replays `F1` and `F2` onto the tip of `main` (`C3`) as new commits `F1'` and `F2'`\u2014creating a clean linear history!",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 32,
            "y": 65,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 50,
            "y": 65,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1'",
            "x": 68,
            "y": 65,
            "label": "login",
            "parent": "C3",
            "tone": "ok"
          },
          {
            "id": "F2'",
            "x": 86,
            "y": 65,
            "label": "ui",
            "parent": "F1'",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2'"
          }
        ],
        "head": "feature"
      }
    ]
  },
  {
    "id": 32,
    "part": "Part 3: Merging, Rebasing & Conflicts (Q21\u2013Q32)",
    "title": "What is `git rebase -i` (Interactive Rebase)?",
    "answer": "Lets you rewrite local commits before opening a PR: `squash` multiple \"WIP\" commits into one, `reword` messages, `reorder`, or `drop` commits.",
    "steps": [
      {
        "cmd": "git switch feature",
        "narrative": "`main` moved ahead to `C3` while `feature` has `F1` and `F2` branched off `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 15,
            "y": 45,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 36,
            "y": 45,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 58,
            "y": 45,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 58,
            "y": 115,
            "label": "login",
            "parent": "C2",
            "tone": "active"
          },
          {
            "id": "F2",
            "x": 78,
            "y": 115,
            "label": "ui",
            "parent": "F1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2"
          }
        ],
        "head": "feature"
      },
      {
        "cmd": "git rebase main",
        "narrative": "Git replays `F1` and `F2` onto the tip of `main` (`C3`) as new commits `F1'` and `F2'`\u2014creating a clean linear history!",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 32,
            "y": 65,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 50,
            "y": 65,
            "label": "hotfix",
            "parent": "C2"
          },
          {
            "id": "F1'",
            "x": 68,
            "y": 65,
            "label": "login",
            "parent": "C3",
            "tone": "ok"
          },
          {
            "id": "F2'",
            "x": 86,
            "y": 65,
            "label": "ui",
            "parent": "F1'",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F2'"
          }
        ],
        "head": "feature"
      }
    ]
  },
  {
    "id": 33,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is `git stash`?",
    "answer": "Temporarily shelves your uncommitted changes so you can switch to another branch cleanly, and brings them back later with `git stash pop` (or `git stash apply`).",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "You have uncommitted edits in `app.py` in your Working Directory.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: auth"
        ],
        "stash": [],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 60,
            "label": "auth",
            "parent": "C1"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git stash",
        "narrative": "`git stash` saves your uncommitted edits onto a temporary stack and cleans your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: auth"
        ],
        "stash": [
          "WIP: app.py"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 60,
            "label": "auth",
            "parent": "C1"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git stash pop",
        "narrative": "`git stash pop` restores the saved changes back into Working Directory and removes them from the stash.",
        "working": [
          "app.py (restored)"
        ],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: auth"
        ],
        "stash": [],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 60,
            "label": "auth",
            "parent": "C1"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 34,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is the difference between `git stash pop` and `git stash apply`?",
    "answer": "`pop` applies the stashed changes AND deletes them from the stash list. `apply` applies them while keeping a copy in the stash list.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "You have uncommitted edits in `app.py` in your Working Directory.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: auth"
        ],
        "stash": [],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 60,
            "label": "auth",
            "parent": "C1"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git stash",
        "narrative": "`git stash` saves your uncommitted edits onto a temporary stack and cleans your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: auth"
        ],
        "stash": [
          "WIP: app.py"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 60,
            "label": "auth",
            "parent": "C1"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git stash pop",
        "narrative": "`git stash pop` restores the saved changes back into Working Directory and removes them from the stash.",
        "working": [
          "app.py (restored)"
        ],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: auth"
        ],
        "stash": [],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 60,
            "label": "auth",
            "parent": "C1"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 35,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is `git restore <file>`?",
    "answer": "Discards uncommitted changes in your Working Directory (modern replacement for `git checkout -- <file>`). Use `git restore --staged <file>` to unstage a file.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "`app.py` is modified in Working Directory and `utils.py` is staged.",
        "working": [
          "app.py (edited)"
        ],
        "staging": [
          "utils.py (staged)"
        ],
        "repo": [
          "C1",
          "C2"
        ]
      },
      {
        "cmd": "git restore --staged utils.py",
        "narrative": "`git restore --staged` unstages `utils.py` back to Working Directory without losing edits.",
        "working": [
          "app.py (edited)",
          "utils.py (edited)"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ]
      },
      {
        "cmd": "git restore app.py",
        "narrative": "`git restore app.py` discards uncommitted working directory edits (reverts to C2).",
        "working": [
          "utils.py (edited)"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ]
      }
    ]
  },
  {
    "id": 36,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is the difference between `git reset` and `git revert`?",
    "answer": "- **`git reset`:** Moves the branch pointer backward and **rewrites history** (only use on local/unpushed commits).\n- **`git revert <hash>`:** Creates a **new commit** that applies the exact opposite changes\u2014safe for shared/pushed branches!",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Commit `C3 (bug)` was already pushed to shared `main`.",
        "commits": [
          {
            "id": "C1",
            "x": 18,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 42,
            "y": 65,
            "label": "feat",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 66,
            "y": 65,
            "label": "bug!",
            "parent": "C2",
            "tone": "warn"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git revert C3",
        "narrative": "`git revert` creates a brand-new commit `C4` that applies the exact opposite changes\u2014history stays intact!",
        "commits": [
          {
            "id": "C1",
            "x": 16,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 38,
            "y": 65,
            "label": "feat",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 60,
            "y": 65,
            "label": "bug!",
            "parent": "C2",
            "tone": "muted"
          },
          {
            "id": "C4",
            "x": 84,
            "y": 65,
            "label": "undo C3",
            "parent": "C3",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C4"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 37,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "Explain `git reset --soft`, `--mixed`, and `--hard`.",
    "answer": "- `--soft HEAD~1`: Undoes the commit, keeps changes **staged**.\n- `--mixed HEAD~1` (default): Undoes the commit and unstages changes, keeps edits in Working Directory.\n- `--hard HEAD~1`: Undoes the commit AND **permanently deletes** working directory changes.",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `main` and `HEAD` point to `C3` (local unpushed commit).",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "wip",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --soft HEAD~1",
        "narrative": "`--soft`: Moves `main` back to `C2` and keeps `C3` changes **staged**.",
        "working": [],
        "staging": [
          "C3 changes (staged)"
        ],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "wip",
            "parent": "C2",
            "tone": "muted"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --mixed HEAD~1",
        "narrative": "`--mixed` (default): Moves `main` back to `C2` and unstages changes into Working Directory.",
        "working": [
          "C3 changes (unstaged)"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --hard HEAD~1",
        "narrative": "`--hard`: Moves `main` to `C2` AND permanently wipes working/staged edits (recoverable via `git reflog`).",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 38,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is `HEAD~1` vs `HEAD^`?",
    "answer": "`HEAD~1` means 1 commit back along the first parent. `HEAD^2` refers to the second parent of a merge commit.",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `main` and `HEAD` point to `C3` (local unpushed commit).",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "wip",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --soft HEAD~1",
        "narrative": "`--soft`: Moves `main` back to `C2` and keeps `C3` changes **staged**.",
        "working": [],
        "staging": [
          "C3 changes (staged)"
        ],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "wip",
            "parent": "C2",
            "tone": "muted"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --mixed HEAD~1",
        "narrative": "`--mixed` (default): Moves `main` back to `C2` and unstages changes into Working Directory.",
        "working": [
          "C3 changes (unstaged)"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --hard HEAD~1",
        "narrative": "`--hard`: Moves `main` to `C2` AND permanently wipes working/staged edits (recoverable via `git reflog`).",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 39,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is `git reflog` and how does it save you?",
    "answer": "`reflog` records every movement of `HEAD` locally (even after `reset --hard` or deleted branches) for ~30\u201390 days\u2014letting you recover \"lost\" commits with `git checkout` or `git reset`.",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `main` and `HEAD` point to `C3` (local unpushed commit).",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "wip",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --soft HEAD~1",
        "narrative": "`--soft`: Moves `main` back to `C2` and keeps `C3` changes **staged**.",
        "working": [],
        "staging": [
          "C3 changes (staged)"
        ],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          },
          {
            "id": "C3",
            "x": 80,
            "y": 65,
            "label": "wip",
            "parent": "C2",
            "tone": "muted"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --mixed HEAD~1",
        "narrative": "`--mixed` (default): Moves `main` back to `C2` and unstages changes into Working Directory.",
        "working": [
          "C3 changes (unstaged)"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git reset --hard HEAD~1",
        "narrative": "`--hard`: Moves `main` to `C2` AND permanently wipes working/staged edits (recoverable via `git reflog`).",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 65,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 50,
            "y": 65,
            "label": "feat",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 40,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is `git clean -fd`?",
    "answer": "Deletes **untracked** files (`-f`) and untracked directories (`-d`) from your working tree. Run `git clean -nd` (dry run) first to preview what will be deleted!",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 41,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is `git bisect`?",
    "answer": "Uses **binary search** across commit history (`git bisect start`, `bad`, `good`) to quickly pinpoint the exact commit that introduced a bug.",
    "steps": [
      {
        "cmd": "git bisect start && git bisect bad && git bisect good C1",
        "narrative": "Commits `C1..C5` exist; `C1` is good and `C5` has a bug. Binary search checks middle `C3`.",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 65,
            "label": "good",
            "tone": "ok"
          },
          {
            "id": "C2",
            "x": 32,
            "y": 65,
            "label": "?",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 50,
            "y": 65,
            "label": "test",
            "parent": "C2",
            "tone": "active"
          },
          {
            "id": "C4",
            "x": 68,
            "y": 65,
            "label": "?",
            "parent": "C3"
          },
          {
            "id": "C5",
            "x": 86,
            "y": 65,
            "label": "bad",
            "parent": "C4",
            "tone": "warn"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C5"
          }
        ],
        "head": "C3 (bisect)"
      },
      {
        "cmd": "git bisect good  # bug is in C4..C5",
        "narrative": "`C3` is clean, so Git eliminates `C1..C3` and jumps straight to `C4`\u2014finding the exact buggy commit in O(log n)!",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 65,
            "label": "good",
            "tone": "muted"
          },
          {
            "id": "C2",
            "x": 32,
            "y": 65,
            "label": "good",
            "parent": "C1",
            "tone": "muted"
          },
          {
            "id": "C3",
            "x": 50,
            "y": 65,
            "label": "good",
            "parent": "C2",
            "tone": "muted"
          },
          {
            "id": "C4",
            "x": 68,
            "y": 65,
            "label": "culprit!",
            "parent": "C3",
            "tone": "warn"
          },
          {
            "id": "C5",
            "x": 86,
            "y": 65,
            "label": "bad",
            "parent": "C4"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C5"
          }
        ],
        "head": "C4 (culprit)"
      }
    ]
  },
  {
    "id": 42,
    "part": "Part 4: Undoing Mistakes & Recovery (Q33\u2013Q42)",
    "title": "What is `git blame <file>`?",
    "answer": "Shows which commit and author last modified each line of a file\u2014helpful for understanding *why* a line was written.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 43,
    "part": "Part 5: Collaboration, PRs & Best Practices (Q43\u2013Q50)",
    "title": "What is a Pull Request (PR) / Merge Request (MR)?",
    "answer": "A proposal on GitHub/GitLab to merge your feature branch into `main`, providing a space for **code review**, automated CI tests, and discussion before merging.",
    "steps": [
      {
        "cmd": "git switch main",
        "narrative": "Both `main` (`C3`) and `feature` (`F1`) have diverged from common ancestor `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 16,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 38,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 62,
            "y": 40,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 62,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C3"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git merge feature",
        "narrative": "3-Way Merge compares `C2`, `C3`, and `F1`. If same lines conflict, resolve markers (`<<<<<<<`, `=======`, `>>>>>>>`) and `git commit` to create merge commit `M1`.",
        "commits": [
          {
            "id": "C1",
            "x": 14,
            "y": 55,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 34,
            "y": 55,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 56,
            "y": 38,
            "label": "main-edit",
            "parent": "C2"
          },
          {
            "id": "F1",
            "x": 56,
            "y": 115,
            "label": "feat-edit",
            "parent": "C2"
          },
          {
            "id": "M1",
            "x": 82,
            "y": 55,
            "label": "merge",
            "parent": "C3",
            "parent2": "F1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "M1"
          },
          {
            "name": "feature",
            "target": "F1"
          }
        ],
        "head": "main"
      }
    ]
  },
  {
    "id": 44,
    "part": "Part 5: Collaboration, PRs & Best Practices (Q43\u2013Q50)",
    "title": "What is a Fork vs a Clone?",
    "answer": "- **Clone:** Downloads a repo to your local machine.\n- **Fork:** Creates a personal copy of someone else's repo under *your* GitHub account (used in open-source contributions).",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "Your Local Repo has `C1, C2`. Remote `origin` (GitHub) has a new teammate commit `C3`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "remote": [
          "C1",
          "C2",
          "C3 (origin/main)"
        ]
      },
      {
        "cmd": "git fetch origin",
        "narrative": "`git fetch` downloads `C3` metadata safely into `origin/main` without changing your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "origin/main -> C3"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      },
      {
        "cmd": "git pull / git push",
        "narrative": "`git pull` merges `C3` into your local branch; `git push` uploads your local commits to GitHub `origin`.",
        "working": [
          "Synced with C3"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3 (main)"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      }
    ]
  },
  {
    "id": 45,
    "part": "Part 5: Collaboration, PRs & Best Practices (Q43\u2013Q50)",
    "title": "What is GitHub Flow vs GitFlow?",
    "answer": "- **GitHub Flow:** Simple\u2014one `main` branch (always deployable) + short-lived feature branches merged via PRs.\n- **GitFlow:** Heavyweight\u2014uses `main`, `develop`, `feature/*`, `release/*`, and `hotfix/*` branches (common for versioned software).",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `HEAD -> main` at commit `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git switch -c feature/login",
        "narrative": "Creates a lightweight pointer `feature/login` at `C2` and moves `HEAD` to it.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C2"
          }
        ],
        "head": "feature/login"
      },
      {
        "cmd": "git commit -m 'feat: login'",
        "narrative": "New commit `C3` advances `feature/login`, while `main` stays untouched at `C2`!",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 78,
            "y": 110,
            "label": "login",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C3"
          }
        ],
        "head": "feature/login"
      }
    ]
  },
  {
    "id": 46,
    "part": "Part 5: Collaboration, PRs & Best Practices (Q43\u2013Q50)",
    "title": "What is a Tag in Git (Annotated vs Lightweight)?",
    "answer": "Tags mark release points like `v1.0.0`. Lightweight tags are just pointers; **Annotated tags** (`git tag -a v1.0.0 -m \"Release\"`) store author, date, and message.",
    "steps": [
      {
        "cmd": "git log --oneline",
        "narrative": "Currently `HEAD -> main` at commit `C2`.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          }
        ],
        "head": "main"
      },
      {
        "cmd": "git switch -c feature/login",
        "narrative": "Creates a lightweight pointer `feature/login` at `C2` and moves `HEAD` to it.",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 60,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 60,
            "label": "base",
            "parent": "C1",
            "tone": "active"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C2"
          }
        ],
        "head": "feature/login"
      },
      {
        "cmd": "git commit -m 'feat: login'",
        "narrative": "New commit `C3` advances `feature/login`, while `main` stays untouched at `C2`!",
        "commits": [
          {
            "id": "C1",
            "x": 20,
            "y": 50,
            "label": "init"
          },
          {
            "id": "C2",
            "x": 48,
            "y": 50,
            "label": "base",
            "parent": "C1"
          },
          {
            "id": "C3",
            "x": 78,
            "y": 110,
            "label": "login",
            "parent": "C2",
            "tone": "ok"
          }
        ],
        "branches": [
          {
            "name": "main",
            "target": "C2"
          },
          {
            "name": "feature/login",
            "target": "C3"
          }
        ],
        "head": "feature/login"
      }
    ]
  },
  {
    "id": 47,
    "part": "Part 5: Collaboration, PRs & Best Practices (Q43\u2013Q50)",
    "title": "What makes a good Commit Message (Conventional Commits)?",
    "answer": "Use imperative mood and a clear prefix: `feat: add JWT login`, `fix: handle null user in profile`, `docs: update README`, `refactor: extract auth middleware`.",
    "steps": [
      {
        "cmd": "edit app.py",
        "narrative": "Step 1 (Working Directory): You edit `app.py` on disk. Git sees it as modified/untracked.",
        "working": [
          "app.py (modified)"
        ],
        "staging": [],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git add app.py",
        "narrative": "Step 2 (Staging Area / Index): `git add` snapshots your changes to prepare for the next commit.",
        "working": [],
        "staging": [
          "app.py (staged)"
        ],
        "repo": [
          "C1: init"
        ],
        "remote": [
          "C1: init"
        ]
      },
      {
        "cmd": "git commit -m 'feat: update app'",
        "narrative": "Step 3 (Local Repo `.git`): `git commit` permanently records the staged snapshot as commit `C2`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1: init",
          "C2: update app"
        ],
        "remote": [
          "C1: init"
        ]
      }
    ]
  },
  {
    "id": 48,
    "part": "Part 5: Collaboration, PRs & Best Practices (Q43\u2013Q50)",
    "title": "What is `git push --force-with-lease` vs `--force`?",
    "answer": "`--force` blindly overwrites the remote branch. `--force-with-lease` fails safely if someone else pushed new commits you haven't fetched yet\u2014always prefer `--force-with-lease` after a local rebase.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "Your Local Repo has `C1, C2`. Remote `origin` (GitHub) has a new teammate commit `C3`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "remote": [
          "C1",
          "C2",
          "C3 (origin/main)"
        ]
      },
      {
        "cmd": "git fetch origin",
        "narrative": "`git fetch` downloads `C3` metadata safely into `origin/main` without changing your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "origin/main -> C3"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      },
      {
        "cmd": "git pull / git push",
        "narrative": "`git pull` merges `C3` into your local branch; `git push` uploads your local commits to GitHub `origin`.",
        "working": [
          "Synced with C3"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3 (main)"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      }
    ]
  },
  {
    "id": 49,
    "part": "Part 5: Collaboration, PRs & Best Practices (Q43\u2013Q50)",
    "title": "How do you keep a forked repo up to date with the original repo?",
    "answer": "Add the original repo as `upstream` (`git remote add upstream <url>`), then run `git fetch upstream` and merge/rebase `upstream/main` into your `main`.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "Your Local Repo has `C1, C2`. Remote `origin` (GitHub) has a new teammate commit `C3`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "remote": [
          "C1",
          "C2",
          "C3 (origin/main)"
        ]
      },
      {
        "cmd": "git fetch origin",
        "narrative": "`git fetch` downloads `C3` metadata safely into `origin/main` without changing your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "origin/main -> C3"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      },
      {
        "cmd": "git pull / git push",
        "narrative": "`git pull` merges `C3` into your local branch; `git push` uploads your local commits to GitHub `origin`.",
        "working": [
          "Synced with C3"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3 (main)"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      }
    ]
  },
  {
    "id": 50,
    "part": "Part 5: Collaboration, PRs & Best Practices (Q43\u2013Q50)",
    "title": "What is a Shallow Clone (`git clone --depth 1`)?",
    "answer": "Downloads only the latest commit instead of the entire history\u2014much faster for CI/CD pipelines and huge repositories.",
    "steps": [
      {
        "cmd": "git status",
        "narrative": "Your Local Repo has `C1, C2`. Remote `origin` (GitHub) has a new teammate commit `C3`.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2"
        ],
        "remote": [
          "C1",
          "C2",
          "C3 (origin/main)"
        ]
      },
      {
        "cmd": "git fetch origin",
        "narrative": "`git fetch` downloads `C3` metadata safely into `origin/main` without changing your Working Directory.",
        "working": [],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "origin/main -> C3"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      },
      {
        "cmd": "git pull / git push",
        "narrative": "`git pull` merges `C3` into your local branch; `git push` uploads your local commits to GitHub `origin`.",
        "working": [
          "Synced with C3"
        ],
        "staging": [],
        "repo": [
          "C1",
          "C2",
          "C3 (main)"
        ],
        "remote": [
          "C1",
          "C2",
          "C3"
        ]
      }
    ]
  }
];
