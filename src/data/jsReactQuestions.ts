export interface JsReactBox {
  title: string;
  items: string[];
}

export interface JsReactStep {
  label: string;
  narrative: string;
  stack?: string[];
  microtasks?: string[];
  macrotasks?: string[];
  boxes?: JsReactBox[];
  output?: string[];
}

export interface JsReactQuestion {
  id: number;
  track: 'JS / TS' | 'React';
  part: string;
  title: string;
  answer: string;
  code: string;
  steps: JsReactStep[];
}

export const JS_REACT_QUESTIONS: JsReactQuestion[] = [
  {
    "id": 1,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is the difference between `var`, `let`, and `const`?",
    "answer": "- `var`: Function-scoped, hoisted and initialized as `undefined`, can be redeclared.\n- `let`: Block-scoped (`{}`), hoisted in Temporal Dead Zone (TDZ), can be reassigned.\n- `const`: Block-scoped, TDZ, cannot be reassigned (though object/array properties *can* still be mutated).",
    "code": "console.log(a); // undefined (var hoisted)\nvar a = 10;\n// console.log(b); // ReferenceError (TDZ)\nlet b = 20;\nconst c = { x: 1 };\nc.x = 2; // allowed: property mutated",
    "steps": [
      {
        "label": "1. Creation Phase (Hoisting & TDZ)",
        "narrative": "`var a` is hoisted and initialized to `undefined`. `let b` and `const c` are hoisted into the Temporal Dead Zone (TDZ) — uninitialized until their line runs.",
        "boxes": [
          {
            "title": "Function / Global Scope",
            "items": [
              "var a = undefined (hoisted)"
            ]
          },
          {
            "title": "Block Scope (TDZ)",
            "items": [
              "let b -> <uninitialized (TDZ)>",
              "const c -> <uninitialized (TDZ)>"
            ]
          }
        ],
        "output": [
          "console.log(a) -> undefined"
        ]
      },
      {
        "label": "2. Execution Phase (Binding & Mutation)",
        "narrative": "`a = 10`, `b = 20`, and `c` binds to `{ x: 1 }`. `const` prevents rebinding `c = {}`, while object properties (`c.x = 2`) can still be mutated.",
        "boxes": [
          {
            "title": "Assigned Values",
            "items": [
              "a = 10 (var)",
              "b = 20 (let, block-scoped)",
              "c = { x: 2 } (const ref, mutated prop)"
            ]
          }
        ],
        "output": [
          "a=10, b=20, c.x=2"
        ]
      }
    ]
  },
  {
    "id": 2,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is Hoisting?",
    "answer": "JavaScript moves variable and function declarations to the top of their scope before execution. Function declarations are fully hoisted; `var` is hoisted as `undefined`; `let`/`const` throw a `ReferenceError` if accessed before declaration (TDZ).",
    "code": "// What is Hoisting?\n// JavaScript moves variable and function declarations to the top of their scope before execution. Function declarations are fully hoisted; `var` is hoisted as `undefined`; `let`/`const` throw a `ReferenceError` if accessed before declaration (TDZ).",
    "steps": [
      {
        "label": "1. Outer Function Executes",
        "narrative": "`outer()` creates `count = 0` in its lexical scope and returns `inner`.",
        "boxes": [
          {
            "title": "Global Scope",
            "items": [
              "fn = outer()"
            ]
          },
          {
            "title": "Closure Scope (retained!)",
            "items": [
              "count = 0"
            ]
          }
        ],
        "output": [
          "fn created"
        ]
      },
      {
        "label": "2. Call fn() Later",
        "narrative": "Even after `outer()` popped off the Call Stack, `inner()` still remembers & updates `count`!",
        "boxes": [
          {
            "title": "Call Stack",
            "items": [
              "fn() -> count++"
            ]
          },
          {
            "title": "Closure Scope (retained!)",
            "items": [
              "count = 1"
            ]
          }
        ],
        "output": [
          "1"
        ]
      }
    ]
  },
  {
    "id": 3,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is the Temporal Dead Zone (TDZ)?",
    "answer": "The time between entering a block scope and the line where a `let` or `const` variable is declared. Accessing it in the TDZ throws a `ReferenceError`.",
    "code": "// What is the Temporal Dead Zone (TDZ)?\n// The time between entering a block scope and the line where a `let` or `const` variable is declared. Accessing it in the TDZ throws a `ReferenceError`.",
    "steps": [
      {
        "label": "1. Outer Function Executes",
        "narrative": "`outer()` creates `count = 0` in its lexical scope and returns `inner`.",
        "boxes": [
          {
            "title": "Global Scope",
            "items": [
              "fn = outer()"
            ]
          },
          {
            "title": "Closure Scope (retained!)",
            "items": [
              "count = 0"
            ]
          }
        ],
        "output": [
          "fn created"
        ]
      },
      {
        "label": "2. Call fn() Later",
        "narrative": "Even after `outer()` popped off the Call Stack, `inner()` still remembers & updates `count`!",
        "boxes": [
          {
            "title": "Call Stack",
            "items": [
              "fn() -> count++"
            ]
          },
          {
            "title": "Closure Scope (retained!)",
            "items": [
              "count = 1"
            ]
          }
        ],
        "output": [
          "1"
        ]
      }
    ]
  },
  {
    "id": 4,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is the difference between `==` and `===`?",
    "answer": "`==` (loose equality) performs type coercion (`\"5\" == 5` is `true`). `===` (strict equality) checks both **value and type** (`\"5\" === 5` is `false`). Always prefer `===`.",
    "code": "// What is the difference between `==` and `===`?\n// `==` (loose equality) performs type coercion (`\"5\" == 5` is `true`). `===` (strict equality) checks both **value and type** (`\"5\" === 5` is `false`). Always prefer `===`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is the difference between `==` and `===`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is the difference between `==` and `===`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 5,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What are JavaScript's Primitive vs Reference types?",
    "answer": "- **Primitives** (copied by value, immutable): `string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint`.\n- **Reference types** (copied by memory reference): `Object`, `Array`, `Function`.",
    "code": "// What are JavaScript's Primitive vs Reference types?\n// - **Primitives** (copied by value, immutable): `string`, `number`, `boolean`, `undefined`, `null`, `symbol`, `bigint`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What are JavaScript's Primitive vs Reference types?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What are JavaScript's Primitive vs Reference types?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 6,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is the difference between `null` and `undefined`?",
    "answer": "`undefined` means a variable was declared but not assigned a value yet. `null` is an intentional \"empty/no value\" assigned by the developer. (`typeof null === 'object'` is a famous legacy JS quirk.)",
    "code": "// What is the difference between `null` and `undefined`?\n// `undefined` means a variable was declared but not assigned a value yet. `null` is an intentional \"empty/no value\" assigned by the developer. (`typeof null === 'object'` is a famous legacy JS quirk.)",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is the difference between `null` and `undefined`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is the difference between `null` and `undefined`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 7,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What are Truthy and Falsy values in JavaScript?",
    "answer": "There are 7 falsy values: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, `NaN`. Everything else (including `[]` and `{}`) is truthy.",
    "code": "// What are Truthy and Falsy values in JavaScript?\n// There are 7 falsy values: `false`, `0`, `-0`, `0n`, `\"\"`, `null`, `undefined`, `NaN`. Everything else (including `[]` and `{}`) is truthy.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What are Truthy and Falsy values in JavaScript?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What are Truthy and Falsy values in JavaScript?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 8,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is a Closure and why is it useful?",
    "answer": "A closure is a function that \"remembers\" variables from its outer lexical scope even after the outer function has finished executing\u2014used for private state, factories, and callbacks.",
    "code": "// What is a Closure and why is it useful?\n// A closure is a function that \"remembers\" variables from its outer lexical scope even after the outer function has finished executing\u2014used for private state, factories, and callbacks.",
    "steps": [
      {
        "label": "1. Outer Function Executes",
        "narrative": "`outer()` creates `count = 0` in its lexical scope and returns `inner`.",
        "boxes": [
          {
            "title": "Global Scope",
            "items": [
              "fn = outer()"
            ]
          },
          {
            "title": "Closure Scope (retained!)",
            "items": [
              "count = 0"
            ]
          }
        ],
        "output": [
          "fn created"
        ]
      },
      {
        "label": "2. Call fn() Later",
        "narrative": "Even after `outer()` popped off the Call Stack, `inner()` still remembers & updates `count`!",
        "boxes": [
          {
            "title": "Call Stack",
            "items": [
              "fn() -> count++"
            ]
          },
          {
            "title": "Closure Scope (retained!)",
            "items": [
              "count = 1"
            ]
          }
        ],
        "output": [
          "1"
        ]
      }
    ]
  },
  {
    "id": 9,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is Lexical Scope?",
    "answer": "Inner functions can access variables defined in their outer parent scopes based on where the function is *written* in the code, not where it is *called*.",
    "code": "// What is Lexical Scope?\n// Inner functions can access variables defined in their outer parent scopes based on where the function is *written* in the code, not where it is *called*.",
    "steps": [
      {
        "label": "1. Outer Function Executes",
        "narrative": "`outer()` creates `count = 0` in its lexical scope and returns `inner`.",
        "boxes": [
          {
            "title": "Global Scope",
            "items": [
              "fn = outer()"
            ]
          },
          {
            "title": "Closure Scope (retained!)",
            "items": [
              "count = 0"
            ]
          }
        ],
        "output": [
          "fn created"
        ]
      },
      {
        "label": "2. Call fn() Later",
        "narrative": "Even after `outer()` popped off the Call Stack, `inner()` still remembers & updates `count`!",
        "boxes": [
          {
            "title": "Call Stack",
            "items": [
              "fn() -> count++"
            ]
          },
          {
            "title": "Closure Scope (retained!)",
            "items": [
              "count = 1"
            ]
          }
        ],
        "output": [
          "1"
        ]
      }
    ]
  },
  {
    "id": 10,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "How does `this` work in regular functions vs arrow functions?",
    "answer": "- **Regular function:** `this` depends on *how* the function is called (`obj.fn()` -> `obj`).\n- **Arrow function:** Does not have its own `this`; it inherits `this` lexically from its surrounding scope.",
    "code": "// How does `this` work in regular functions vs arrow functions?\n// - **Regular function:** `this` depends on *how* the function is called (`obj.fn()` -> `obj`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `How does `this` work in regular functions vs arrow functions?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "How does `this` work in regular functions vs arrow functions?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 11,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What do `call`, `apply`, and `bind` do?",
    "answer": "They manually set the `this` value of a function:\n- `fn.call(obj, a, b)`: Calls immediately with comma-separated args.\n- `fn.apply(obj, [a, b])`: Calls immediately with an array of args.\n- `fn.bind(obj, a)`: Returns a **new function** with `this` permanently bound.",
    "code": "// What do `call`, `apply`, and `bind` do?\n// They manually set the `this` value of a function:",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What do `call`, `apply`, and `bind` do?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What do `call`, `apply`, and `bind` do?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 12,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is Shallow Copy vs Deep Copy?",
    "answer": "- **Shallow Copy** (`{...obj}`, `Object.assign`): Copies top-level properties; nested objects still share the same reference.\n- **Deep Copy** (`structuredClone(obj)`): Recursively clones all nested objects so edits never affect the original.",
    "code": "// What is Shallow Copy vs Deep Copy?\n// - **Shallow Copy** (`{...obj}`, `Object.assign`): Copies top-level properties; nested objects still share the same reference.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Shallow Copy vs Deep Copy?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Shallow Copy vs Deep Copy?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 13,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is Destructuring and Spread/Rest (`...`)?",
    "answer": "- **Destructuring:** Unpacks values (`const { name, age } = user`).\n- **Spread:** Expands an array/object (`[...arr1, ...arr2]`).\n- **Rest:** Collects remaining arguments (`function sum(...nums) {}`).",
    "code": "// What is Destructuring and Spread/Rest (`...`)?\n// - **Destructuring:** Unpacks values (`const { name, age } = user`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Destructuring and Spread/Rest (`...`)?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Destructuring and Spread/Rest (`...`)?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 14,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 1: JavaScript Core & Scoping (Q1\u2013Q14)",
    "title": "What is Optional Chaining (`?.`) and Nullish Coalescing (`??`)?",
    "answer": "- `user?.profile?.email` safely returns `undefined` instead of crashing if `profile` is `null`/`undefined`.\n- `val ?? 'default'` returns `'default'` **only** if `val` is `null` or `undefined` (unlike `||`, which also triggers on `0` or `\"\"`).",
    "code": "// What is Optional Chaining (`?.`) and Nullish Coalescing (`??`)?\n// - `user?.profile?.email` safely returns `undefined` instead of crashing if `profile` is `null`/`undefined`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Optional Chaining (`?.`) and Nullish Coalescing (`??`)?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Optional Chaining (`?.`) and Nullish Coalescing (`??`)?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 15,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is a Higher-Order Function?",
    "answer": "A function that takes another function as an argument (e.g., `map`, `filter`) or returns a function.",
    "code": "// What is a Higher-Order Function?\n// A function that takes another function as an argument (e.g., `map`, `filter`) or returns a function.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is a Higher-Order Function?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is a Higher-Order Function?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 16,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "Explain `map()`, `filter()`, and `reduce()`.",
    "answer": "- `map`: Transforms every element, returns a new array of the same length.\n- `filter`: Keeps elements matching a condition, returns a new (smaller/equal) array.\n- `reduce`: Combines all elements into a single value (sum, object, grouped map).",
    "code": "// Explain `map()`, `filter()`, and `reduce()`.\n// - `map`: Transforms every element, returns a new array of the same length.",
    "steps": [
      {
        "label": "1. Input Array",
        "narrative": "Start with original immutable array `[1, 2, 3, 4]`.",
        "boxes": [
          {
            "title": "Original Array",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "Result",
            "items": [
              "(pending)"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Transform / Filter",
        "narrative": "`map` transforms each item; `filter` keeps matching items; `reduce` folds into one value\u2014without mutating the original!",
        "boxes": [
          {
            "title": "Original (unchanged)",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "New Output",
            "items": [
              "2",
              "4",
              "6",
              "8"
            ]
          }
        ],
        "output": [
          "[2, 4, 6, 8]"
        ]
      }
    ]
  },
  {
    "id": 17,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is the difference between `forEach()` and `map()`?",
    "answer": "`forEach()` returns `undefined` and is used for side effects; `map()` returns a **new transformed array** and can be chained.",
    "code": "// What is the difference between `forEach()` and `map()`?\n// `forEach()` returns `undefined` and is used for side effects; `map()` returns a **new transformed array** and can be chained.",
    "steps": [
      {
        "label": "1. Input Array",
        "narrative": "Start with original immutable array `[1, 2, 3, 4]`.",
        "boxes": [
          {
            "title": "Original Array",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "Result",
            "items": [
              "(pending)"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Transform / Filter",
        "narrative": "`map` transforms each item; `filter` keeps matching items; `reduce` folds into one value\u2014without mutating the original!",
        "boxes": [
          {
            "title": "Original (unchanged)",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "New Output",
            "items": [
              "2",
              "4",
              "6",
              "8"
            ]
          }
        ],
        "output": [
          "[2, 4, 6, 8]"
        ]
      }
    ]
  },
  {
    "id": 18,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is `find()` vs `filter()`?",
    "answer": "`find()` returns the **first matching element** (or `undefined`) and stops early; `filter()` returns an **array of all matching elements**.",
    "code": "// What is `find()` vs `filter()`?\n// `find()` returns the **first matching element** (or `undefined`) and stops early; `filter()` returns an **array of all matching elements**.",
    "steps": [
      {
        "label": "1. Input Array",
        "narrative": "Start with original immutable array `[1, 2, 3, 4]`.",
        "boxes": [
          {
            "title": "Original Array",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "Result",
            "items": [
              "(pending)"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Transform / Filter",
        "narrative": "`map` transforms each item; `filter` keeps matching items; `reduce` folds into one value\u2014without mutating the original!",
        "boxes": [
          {
            "title": "Original (unchanged)",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "New Output",
            "items": [
              "2",
              "4",
              "6",
              "8"
            ]
          }
        ],
        "output": [
          "[2, 4, 6, 8]"
        ]
      }
    ]
  },
  {
    "id": 19,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "How does the Browser Event Loop work (Call Stack, Microtasks, Macrotasks)?",
    "answer": "Synchronous code runs on the **Call Stack**. When empty, the Event Loop drains the entire **Microtask Queue** (`Promise.then`, `queueMicrotask`) *before* taking one task from the **Macrotask Queue** (`setTimeout`, DOM events).",
    "code": "// How does the Browser Event Loop work (Call Stack, Microtasks, Macrotasks)?\n// Synchronous code runs on the **Call Stack**. When empty, the Event Loop drains the entire **Microtask Queue** (`Promise.then`, `queueMicrotask`) *before* taking one task from the **Macrotask Queue** (`setTimeout`, DOM events).",
    "steps": [
      {
        "label": "1. Call Stack (Sync)",
        "narrative": "Synchronous `console.log(1)` and `console.log(2)` run immediately on the Call Stack.",
        "stack": [
          "console.log(1)",
          "console.log(2)"
        ],
        "microtasks": [
          "Promise.then(...)"
        ],
        "macrotasks": [
          "setTimeout(..., 0)"
        ],
        "output": [
          "1",
          "2"
        ]
      },
      {
        "label": "2. Drain Microtask Queue",
        "narrative": "Once the Call Stack is empty, the Event Loop drains ALL Microtasks (`Promise.then`) before any Macrotask!",
        "stack": [
          "Promise.then(...)"
        ],
        "microtasks": [],
        "macrotasks": [
          "setTimeout(..., 0)"
        ],
        "output": [
          "1",
          "2",
          "Promise"
        ]
      },
      {
        "label": "3. Run Macrotask Queue",
        "narrative": "Finally, the Event Loop picks the next Macrotask (`setTimeout`) from the queue.",
        "stack": [
          "setTimeout cb"
        ],
        "microtasks": [],
        "macrotasks": [],
        "output": [
          "1",
          "2",
          "Promise",
          "setTimeout"
        ]
      }
    ]
  },
  {
    "id": 20,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What order does this print: `console.log(1)`, `setTimeout(..., 0)`, `Promise.resolve().then(...)`, `console.log(2)`?",
    "answer": "`1`, `2`, `Promise`, `setTimeout` \u2014 because Microtasks (Promises) always run before Macrotasks (`setTimeout`).",
    "code": "// What order does this print: `console.log(1)`, `setTimeout(..., 0)`, `Promise.resolve().then(...)`, `console.log(2)`?\n// `1`, `2`, `Promise`, `setTimeout` \u2014 because Microtasks (Promises) always run before Macrotasks (`setTimeout`).",
    "steps": [
      {
        "label": "1. Call Stack (Sync)",
        "narrative": "Synchronous `console.log(1)` and `console.log(2)` run immediately on the Call Stack.",
        "stack": [
          "console.log(1)",
          "console.log(2)"
        ],
        "microtasks": [
          "Promise.then(...)"
        ],
        "macrotasks": [
          "setTimeout(..., 0)"
        ],
        "output": [
          "1",
          "2"
        ]
      },
      {
        "label": "2. Drain Microtask Queue",
        "narrative": "Once the Call Stack is empty, the Event Loop drains ALL Microtasks (`Promise.then`) before any Macrotask!",
        "stack": [
          "Promise.then(...)"
        ],
        "microtasks": [],
        "macrotasks": [
          "setTimeout(..., 0)"
        ],
        "output": [
          "1",
          "2",
          "Promise"
        ]
      },
      {
        "label": "3. Run Macrotask Queue",
        "narrative": "Finally, the Event Loop picks the next Macrotask (`setTimeout`) from the queue.",
        "stack": [
          "setTimeout cb"
        ],
        "microtasks": [],
        "macrotasks": [],
        "output": [
          "1",
          "2",
          "Promise",
          "setTimeout"
        ]
      }
    ]
  },
  {
    "id": 21,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is Event Bubbling and Event Capturing?",
    "answer": "When you click a `<button>` inside a `<div>`, the event travels down from `window` to the target (**Capturing**), hits the target, then bubbles back up through parent elements (**Bubbling**, default). Use `e.stopPropagation()` to stop it.",
    "code": "// What is Event Bubbling and Event Capturing?\n// When you click a `<button>` inside a `<div>`, the event travels down from `window` to the target (**Capturing**), hits the target, then bubbles back up through parent elements (**Bubbling**, default). Use `e.stopPropagation()` to stop it.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Event Bubbling and Event Capturing?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Event Bubbling and Event Capturing?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 22,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is Event Delegation?",
    "answer": "Attaching a single event listener to a parent (`<ul>`) instead of 100 child `<li>` elements, using `e.target` to detect which child was clicked. Saves memory and works for dynamically added items.",
    "code": "// What is Event Delegation?\n// Attaching a single event listener to a parent (`<ul>`) instead of 100 child `<li>` elements, using `e.target` to detect which child was clicked. Saves memory and works for dynamically added items.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Event Delegation?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Event Delegation?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 23,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is Debouncing vs Throttling?",
    "answer": "- **Debouncing:** Waits until user stops triggering an event for N ms (e.g., search bar typing).\n- **Throttling:** Runs at most once every N ms while an event fires continuously (e.g., scroll or resize).",
    "code": "// What is Debouncing vs Throttling?\n// - **Debouncing:** Waits until user stops triggering an event for N ms (e.g., search bar typing).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Debouncing vs Throttling?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Debouncing vs Throttling?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 24,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is a Pure Function?",
    "answer": "A function that always returns the same output for the same inputs and produces **no side effects** (doesn't mutate external variables or make API calls).",
    "code": "// What is a Pure Function?\n// A function that always returns the same output for the same inputs and produces **no side effects** (doesn't mutate external variables or make API calls).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is a Pure Function?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is a Pure Function?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 25,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is Currying?",
    "answer": "Transforming `add(a, b)` into `add(a)(b)` so you can pre-fill arguments and create specialized functions.",
    "code": "// What is Currying?\n// Transforming `add(a, b)` into `add(a)(b)` so you can pre-fill arguments and create specialized functions.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Currying?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Currying?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 26,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is Prototypal Inheritance in JS?",
    "answer": "Objects inherit properties and methods from a prototype object (`__proto__` / `Object.getPrototypeOf`). ES6 `class` syntax is syntactic sugar over prototypes.",
    "code": "// What is Prototypal Inheritance in JS?\n// Objects inherit properties and methods from a prototype object (`__proto__` / `Object.getPrototypeOf`). ES6 `class` syntax is syntactic sugar over prototypes.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Prototypal Inheritance in JS?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Prototypal Inheritance in JS?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 27,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is `Set` vs `Array`, and `Map` vs `Object`?",
    "answer": "- `Set` stores unique values with O(1) `.has()`.\n- `Map` allows keys of **any type** (objects, numbers), preserves insertion order, and has `.size`.",
    "code": "// What is `Set` vs `Array`, and `Map` vs `Object`?\n// - `Set` stores unique values with O(1) `.has()`.",
    "steps": [
      {
        "label": "1. Input Array",
        "narrative": "Start with original immutable array `[1, 2, 3, 4]`.",
        "boxes": [
          {
            "title": "Original Array",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "Result",
            "items": [
              "(pending)"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Transform / Filter",
        "narrative": "`map` transforms each item; `filter` keeps matching items; `reduce` folds into one value\u2014without mutating the original!",
        "boxes": [
          {
            "title": "Original (unchanged)",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "New Output",
            "items": [
              "2",
              "4",
              "6",
              "8"
            ]
          }
        ],
        "output": [
          "[2, 4, 6, 8]"
        ]
      }
    ]
  },
  {
    "id": 28,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 2: Functions, Arrays & Browser Async (Q15\u2013Q28)",
    "title": "What is `JSON.stringify()` vs `JSON.parse()`?",
    "answer": "`JSON.stringify(obj)` converts a JS object into a JSON string (for APIs/localStorage). `JSON.parse(str)` converts a JSON string back into a JS object.",
    "code": "// What is `JSON.stringify()` vs `JSON.parse()`?\n// `JSON.stringify(obj)` converts a JS object into a JSON string (for APIs/localStorage). `JSON.parse(str)` converts a JSON string back into a JS object.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `JSON.stringify()` vs `JSON.parse()`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is `JSON.stringify()` vs `JSON.parse()`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 29,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is TypeScript and why use it?",
    "answer": "TypeScript is a statically typed superset of JavaScript that catches type bugs at **compile time** (before code runs) and improves IDE autocomplete and refactoring.",
    "code": "// What is TypeScript and why use it?\n// TypeScript is a statically typed superset of JavaScript that catches type bugs at **compile time** (before code runs) and improves IDE autocomplete and refactoring.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is TypeScript and why use it?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is TypeScript and why use it?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 30,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "Does the browser run TypeScript directly?",
    "answer": "No. TypeScript is compiled (transpiled) into plain JavaScript by `tsc`, Vite, esbuild, or SWC.",
    "code": "// Does the browser run TypeScript directly?\n// No. TypeScript is compiled (transpiled) into plain JavaScript by `tsc`, Vite, esbuild, or SWC.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `Does the browser run TypeScript directly?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "Does the browser run TypeScript directly?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 31,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is the difference between `type` and `interface`?",
    "answer": "- `interface` describes object shapes, supports declaration merging, and uses `extends`.\n- `type` can alias primitives, unions (`string | number`), tuples, and objects (`&` intersection).",
    "code": "// What is the difference between `type` and `interface`?\n// - `interface` describes object shapes, supports declaration merging, and uses `extends`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is the difference between `type` and `interface`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is the difference between `type` and `interface`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 32,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is the difference between `any`, `unknown`, and `never`?",
    "answer": "- `any`: Turns off type-checking completely (avoid!).\n- `unknown`: Safe top type\u2014you must narrow/check its type before using it.\n- `never`: Represents values that never occur (e.g., a function that always throws or an exhaustive `switch` check).",
    "code": "// What is the difference between `any`, `unknown`, and `never`?\n// - `any`: Turns off type-checking completely (avoid!).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is the difference between `any`, `unknown`, and `never`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is the difference between `any`, `unknown`, and `never`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 33,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is Type Inference?",
    "answer": "TypeScript automatically figures out a variable's type from its initial value (`let count = 5` is inferred as `number`), so you don't have to annotate everything manually.",
    "code": "// What is Type Inference?\n// TypeScript automatically figures out a variable's type from its initial value (`let count = 5` is inferred as `number`), so you don't have to annotate everything manually.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Type Inference?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Type Inference?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 34,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What are Union (`|`) and Intersection (`&`) types?",
    "answer": "- **Union (`A | B`):** Value can be type `A` **or** type `B` (`'loading' | 'success' | 'error'`).\n- **Intersection (`A & B`):** Combines all properties of `A` **and** `B`.",
    "code": "// What are Union (`|`) and Intersection (`&`) types?\n// - **Union (`A | B`):** Value can be type `A` **or** type `B` (`'loading' | 'success' | 'error'`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What are Union (`|`) and Intersection (`&`) types?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What are Union (`|`) and Intersection (`&`) types?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 35,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is a Discriminated Union?",
    "answer": "A union of object types sharing a common literal property (like `status: 'success' | 'error'`), letting TypeScript narrow which fields exist inside an `if` or `switch`.",
    "code": "// What is a Discriminated Union?\n// A union of object types sharing a common literal property (like `status: 'success' | 'error'`), letting TypeScript narrow which fields exist inside an `if` or `switch`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is a Discriminated Union?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is a Discriminated Union?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 36,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is Type Narrowing?",
    "answer": "Refining a broad type (`string | number`) to a specific type using checks like `typeof x === 'string'`, `Array.isArray(x)`, `'id' in obj`, or `instanceof`.",
    "code": "// What is Type Narrowing?\n// Refining a broad type (`string | number`) to a specific type using checks like `typeof x === 'string'`, `Array.isArray(x)`, `'id' in obj`, or `instanceof`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Type Narrowing?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Type Narrowing?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 37,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is a Type Guard (`is` keyword)?",
    "answer": "A custom function returning `val is User` that tells TypeScript the variable is guaranteed to be `User` if the function returns `true`.",
    "code": "// What is a Type Guard (`is` keyword)?\n// A custom function returning `val is User` that tells TypeScript the variable is guaranteed to be `User` if the function returns `true`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is a Type Guard (`is` keyword)?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is a Type Guard (`is` keyword)?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 38,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What are Generics (`<T>`) and why are they useful?",
    "answer": "Generics let you write reusable, type-safe functions or components where the exact type is passed in as a parameter:",
    "code": "function identity<T>(val: T): T { return val; }",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What are Generics (`<T>`) and why are they useful?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What are Generics (`<T>`) and why are they useful?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 39,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is `Partial<T>`, `Required<T>`, `Pick<T, K>`, and `Omit<T, K>`?",
    "answer": "Built-in TypeScript utility types:\n- `Partial<User>`: Makes all properties optional (great for PATCH updates).\n- `Pick<User, 'id' | 'name'>`: Keeps only listed keys.\n- `Omit<User, 'password'>`: Removes listed keys.",
    "code": "// What is `Partial<T>`, `Required<T>`, `Pick<T, K>`, and `Omit<T, K>`?\n// Built-in TypeScript utility types:",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `Partial<T>`, `Required<T>`, `Pick<T, K>`, and `Omit<T, K>`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is `Partial<T>`, `Required<T>`, `Pick<T, K>`, and `Omit<T, K>`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 40,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is `Record<K, V>`?",
    "answer": "Creates an object/dictionary type with keys of type `K` and values of type `V` (e.g., `Record<string, number>`).",
    "code": "// What is `Record<K, V>`?\n// Creates an object/dictionary type with keys of type `K` and values of type `V` (e.g., `Record<string, number>`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `Record<K, V>`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is `Record<K, V>`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 41,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is `Readonly<T>` and `as const`?",
    "answer": "`Readonly<T>` prevents reassigning object properties. `as const` makes an entire array/object deeply readonly with exact literal types.",
    "code": "// What is `Readonly<T>` and `as const`?\n// `Readonly<T>` prevents reassigning object properties. `as const` makes an entire array/object deeply readonly with exact literal types.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `Readonly<T>` and `as const`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is `Readonly<T>` and `as const`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 42,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is a Tuple in TypeScript?",
    "answer": "A fixed-length array where each position has a specific type (e.g., `const pair: [string, number] = ['age', 25]`, like React's `useState` return value).",
    "code": "// What is a Tuple in TypeScript?\n// A fixed-length array where each position has a specific type (e.g., `const pair: [string, number] = ['age', 25]`, like React's `useState` return value).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is a Tuple in TypeScript?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is a Tuple in TypeScript?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 43,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is an `enum` vs Union of String Literals?",
    "answer": "`enum` generates extra runtime JS code; a string literal union (`type Role = 'admin' | 'user'`) has zero runtime overhead and is usually preferred in modern TS.",
    "code": "// What is an `enum` vs Union of String Literals?\n// `enum` generates extra runtime JS code; a string literal union (`type Role = 'admin' | 'user'`) has zero runtime overhead and is usually preferred in modern TS.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is an `enum` vs Union of String Literals?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is an `enum` vs Union of String Literals?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 44,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is Type Assertion (`as`) vs Non-Null Assertion (`!`)?",
    "answer": "`val as string` tells TS \"trust me, this is a string.\" `val!` tells TS it's not `null`/`undefined`. Use sparingly\u2014both bypass compiler safety if you're wrong.",
    "code": "// What is Type Assertion (`as`) vs Non-Null Assertion (`!`)?\n// `val as string` tells TS \"trust me, this is a string.\" `val!` tells TS it's not `null`/`undefined`. Use sparingly\u2014both bypass compiler safety if you're wrong.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Type Assertion (`as`) vs Non-Null Assertion (`!`)?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is Type Assertion (`as`) vs Non-Null Assertion (`!`)?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 45,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is `ReturnType<typeof fn>` and `Awaited<T>`?",
    "answer": "`ReturnType<typeof fn>` extracts the return type of a function; `Awaited<Promise<User>>` unwraps a Promise to `User`.",
    "code": "// What is `ReturnType<typeof fn>` and `Awaited<T>`?\n// `ReturnType<typeof fn>` extracts the return type of a function; `Awaited<Promise<User>>` unwraps a Promise to `User`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `ReturnType<typeof fn>` and `Awaited<T>`?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is `ReturnType<typeof fn>` and `Awaited<T>`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 46,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "How do you type a React component's props and event handlers in TypeScript?",
    "answer": "Define `interface Props { title: string; onClick: (e: React.MouseEvent<HTMLButtonElement>) => void; }`.",
    "code": "// How do you type a React component's props and event handlers in TypeScript?\n// Define `interface Props { title: string; onClick: (e: React.MouseEvent<HTMLButtonElement>) => void; }`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `How do you type a React component's props and event handlers in TypeScript?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "How do you type a React component's props and event handlers in TypeScript?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 47,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What does `\"strict\": true` in `tsconfig.json` enable?",
    "answer": "Enables strict type checks like `strictNullChecks` (forces handling `null`/`undefined`) and `noImplicitAny` (prevents accidental `any`).",
    "code": "// What does `\"strict\": true` in `tsconfig.json` enable?\n// Enables strict type checks like `strictNullChecks` (forces handling `null`/`undefined`) and `noImplicitAny` (prevents accidental `any`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What does `\"strict\": true` in `tsconfig.json` enable?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What does `\"strict\": true` in `tsconfig.json` enable?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 48,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is `keyof` in TypeScript?",
    "answer": "`keyof User` produces a union of all property names of `User` (e.g., `'id' | 'name' | 'email'`).",
    "code": "// What is `keyof` in TypeScript?\n// `keyof User` produces a union of all property names of `User` (e.g., `'id' | 'name' | 'email'`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `keyof` in TypeScript?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is `keyof` in TypeScript?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 49,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is a `.d.ts` (Declaration) file?",
    "answer": "A file containing only TypeScript type definitions (no runtime code), used to give types to plain JavaScript libraries (like `@types/node`).",
    "code": "// What is a `.d.ts` (Declaration) file?\n// A file containing only TypeScript type definitions (no runtime code), used to give types to plain JavaScript libraries (like `@types/node`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is a `.d.ts` (Declaration) file?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is a `.d.ts` (Declaration) file?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 50,
    "track": "JS / TS",
    "part": "JS / TS \u00b7 Part 3: TypeScript Fundamentals (Q29\u2013Q50)",
    "title": "What is the `satisfies` operator in TypeScript?",
    "answer": "`obj satisfies Config` checks that `obj` matches `Config` **without** widening away the exact literal types of `obj`'s properties.",
    "code": "// What is the `satisfies` operator in TypeScript?\n// `obj satisfies Config` checks that `obj` matches `Config` **without** widening away the exact literal types of `obj`'s properties.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is the `satisfies` operator in TypeScript?` in JS / TS.",
        "boxes": [
          {
            "title": "JS / TS Context",
            "items": [
              "What is the `satisfies` operator in TypeScript?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 51,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "What is React?",
    "answer": "React is a JavaScript library for building user interfaces using reusable, self-contained pieces called **components**.",
    "code": "// What is React?\n// React is a JavaScript library for building user interfaces using reusable, self-contained pieces called **components**.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is React?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is React?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 52,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "What is JSX?",
    "answer": "JSX (JavaScript XML) is syntax that looks like HTML inside JavaScript (`<h1>Hello</h1>`). Babel compiles it into `React.createElement(...)` calls.",
    "code": "// What is JSX?\n// JSX (JavaScript XML) is syntax that looks like HTML inside JavaScript (`<h1>Hello</h1>`). Babel compiles it into `React.createElement(...)` calls.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is JSX?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is JSX?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 53,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "What is the Virtual DOM and how does it work?",
    "answer": "The Virtual DOM is a lightweight JavaScript object copy of the real DOM. When state changes, React creates a new Virtual DOM, diffs it against the previous one (**reconciliation**), and updates only the changed parts in the real DOM.",
    "code": "// What is the Virtual DOM and how does it work?\n// The Virtual DOM is a lightweight JavaScript object copy of the real DOM. When state changes, React creates a new Virtual DOM, diffs it against the previous one (**reconciliation**), and updates only the changed parts in the real DOM.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 54,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "What is the difference between a Functional Component and a Class Component?",
    "answer": "Functional components are plain JavaScript functions that return JSX and use **Hooks** (`useState`, `useEffect`). Class components use ES6 classes with `this.state` and lifecycle methods (`componentDidMount`). Modern React uses functional components almost exclusively.",
    "code": "// What is the difference between a Functional Component and a Class Component?\n// Functional components are plain JavaScript functions that return JSX and use **Hooks** (`useState`, `useEffect`). Class components use ES6 classes with `this.state` and lifecycle methods (`componentDidMount`). Modern React uses functional components almost exclusively.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is the difference between a Functional Component and a Class Component?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is the difference between a Functional Component and a Class Component?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 55,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "Why must React component names start with a capital letter?",
    "answer": "React treats lowercase tags (`<div>`, `<button>`) as built-in HTML elements and capitalized tags (`<UserCard />`) as custom React components.",
    "code": "// Why must React component names start with a capital letter?\n// React treats lowercase tags (`<div>`, `<button>`) as built-in HTML elements and capitalized tags (`<UserCard />`) as custom React components.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `Why must React component names start with a capital letter?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "Why must React component names start with a capital letter?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 56,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "What is a React Fragment (`<>...</>`) and why use it?",
    "answer": "A Fragment groups multiple elements without adding an extra `<div>` node to the DOM.",
    "code": "// What is a React Fragment (`<>...</>`) and why use it?\n// A Fragment groups multiple elements without adding an extra `<div>` node to the DOM.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is a React Fragment (`<>...</>`) and why use it?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is a React Fragment (`<>...</>`) and why use it?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 57,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "What are `props` in React?",
    "answer": "`props` (properties) are read-only inputs passed from a parent component to a child component, similar to function arguments.",
    "code": "// What are `props` in React?\n// `props` (properties) are read-only inputs passed from a parent component to a child component, similar to function arguments.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What are `props` in React?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What are `props` in React?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 58,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "Can a child component modify its `props` directly?",
    "answer": "No. `props` are **immutable** (read-only). To change data, the parent updates its own state or passes a callback function to the child.",
    "code": "// Can a child component modify its `props` directly?\n// No. `props` are **immutable** (read-only). To change data, the parent updates its own state or passes a callback function to the child.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `Can a child component modify its `props` directly?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "Can a child component modify its `props` directly?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 59,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "What is `children` prop?",
    "answer": "`props.children` represents whatever JSX you place *between* a component's opening and closing tags (e.g., `<Card><p>Hi</p></Card>`).",
    "code": "// What is `children` prop?\n// `props.children` represents whatever JSX you place *between* a component's opening and closing tags (e.g., `<Card><p>Hi</p></Card>`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `children` prop?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is `children` prop?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 60,
    "track": "React",
    "part": "React \u00b7 Part 1: React Basics & JSX (Q1\u2013Q10)",
    "title": "How do you conditionally render UI in React?",
    "answer": "Using ternary (`cond ? <A /> : <B />`), logical AND (`cond && <A />`), or early `return` statements. *(Tip: avoid `count && <Item />` when `count` can be `0`, because React renders `0`; use `count > 0 && <Item />`.)*",
    "code": "// How do you conditionally render UI in React?\n// Using ternary (`cond ? <A /> : <B />`), logical AND (`cond && <A />`), or early `return` statements. *(Tip: avoid `count && <Item />` when `count` can be `0`, because React renders `0`; use `count > 0 && <Item />`.)*",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `How do you conditionally render UI in React?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "How do you conditionally render UI in React?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 61,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "What is `state` vs `props`?",
    "answer": "`props` are external inputs passed down from a parent (read-only). `state` is internal data owned and updated by the component itself.",
    "code": "// What is `state` vs `props`?\n// `props` are external inputs passed down from a parent (read-only). `state` is internal data owned and updated by the component itself.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 62,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "Why shouldn't you mutate state directly (e.g., `items.push(x)`)?",
    "answer": "React compares object references (`Object.is`). Mutating an array/object keeps the same reference, so React won't know it changed and won't re-render. Always create a new copy: `setItems([...items, x])`.",
    "code": "// Why shouldn't you mutate state directly (e.g., `items.push(x)`)?\n// React compares object references (`Object.is`). Mutating an array/object keeps the same reference, so React won't know it changed and won't re-render. Always create a new copy: `setItems([...items, x])`.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 63,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "Why is `setState` / `useState` setter asynchronous/batched?",
    "answer": "React batches multiple state updates inside event handlers and async callbacks into a single re-render for better performance.",
    "code": "// Why is `setState` / `useState` setter asynchronous/batched?\n// React batches multiple state updates inside event handlers and async callbacks into a single re-render for better performance.",
    "steps": [
      {
        "label": "1. Call Stack (Sync)",
        "narrative": "Synchronous `console.log(1)` and `console.log(2)` run immediately on the Call Stack.",
        "stack": [
          "console.log(1)",
          "console.log(2)"
        ],
        "microtasks": [
          "Promise.then(...)"
        ],
        "macrotasks": [
          "setTimeout(..., 0)"
        ],
        "output": [
          "1",
          "2"
        ]
      },
      {
        "label": "2. Drain Microtask Queue",
        "narrative": "Once the Call Stack is empty, the Event Loop drains ALL Microtasks (`Promise.then`) before any Macrotask!",
        "stack": [
          "Promise.then(...)"
        ],
        "microtasks": [],
        "macrotasks": [
          "setTimeout(..., 0)"
        ],
        "output": [
          "1",
          "2",
          "Promise"
        ]
      },
      {
        "label": "3. Run Macrotask Queue",
        "narrative": "Finally, the Event Loop picks the next Macrotask (`setTimeout`) from the queue.",
        "stack": [
          "setTimeout cb"
        ],
        "microtasks": [],
        "macrotasks": [],
        "output": [
          "1",
          "2",
          "Promise",
          "setTimeout"
        ]
      }
    ]
  },
  {
    "id": 64,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "When should you use the functional updater `setCount(prev => prev + 1)`?",
    "answer": "Whenever the new state depends on the previous state\u2014especially if you call the setter multiple times in the same render or inside an async callback.",
    "code": "// When should you use the functional updater `setCount(prev => prev + 1)`?\n// Whenever the new state depends on the previous state\u2014especially if you call the setter multiple times in the same render or inside an async callback.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `When should you use the functional updater `setCount(prev => prev + 1)`?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "When should you use the functional updater `setCount(prev => prev + 1)`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 65,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "Why does React need a `key` prop when rendering lists?",
    "answer": "`key` gives each list item a stable identity so React knows which items were added, removed, or reordered without re-creating every DOM node.",
    "code": "// Why does React need a `key` prop when rendering lists?\n// `key` gives each list item a stable identity so React knows which items were added, removed, or reordered without re-creating every DOM node.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 66,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "Why is using array `index` as a `key` an anti-pattern?",
    "answer": "If items are reordered, inserted at the start, or deleted, array indices shift\u2014causing React to mix up component state (like input values or checkboxes). Use a unique ID (`item.id`).",
    "code": "// Why is using array `index` as a `key` an anti-pattern?\n// If items are reordered, inserted at the start, or deleted, array indices shift\u2014causing React to mix up component state (like input values or checkboxes). Use a unique ID (`item.id`).",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 67,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "What are Synthetic Events in React?",
    "answer": "React wraps native browser events in a cross-browser `SyntheticEvent` object so `e.preventDefault()` and `e.target` behave consistently across all browsers.",
    "code": "// What are Synthetic Events in React?\n// React wraps native browser events in a cross-browser `SyntheticEvent` object so `e.preventDefault()` and `e.target` behave consistently across all browsers.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What are Synthetic Events in React?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What are Synthetic Events in React?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 68,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "What is the difference between a Controlled and Uncontrolled component?",
    "answer": "- **Controlled:** Form input value is driven by React state (`value={text}` + `onChange`).\n- **Uncontrolled:** The DOM itself holds the value, accessed via `useRef` (`inputRef.current.value`).",
    "code": "// What is the difference between a Controlled and Uncontrolled component?\n// - **Controlled:** Form input value is driven by React state (`value={text}` + `onChange`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is the difference between a Controlled and Uncontrolled component?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is the difference between a Controlled and Uncontrolled component?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 69,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "What is \"Lifting State Up\"?",
    "answer": "Moving shared state to the closest common parent component so two sibling components can stay in sync via props.",
    "code": "// What is \"Lifting State Up\"?\n// Moving shared state to the closest common parent component so two sibling components can stay in sync via props.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 70,
    "track": "React",
    "part": "React \u00b7 Part 2: State, Events & Lists (Q11\u2013Q20)",
    "title": "What is Prop Drilling and how do you avoid it?",
    "answer": "Prop drilling is passing props through multiple intermediate components that don't need them. You can avoid it using **Context API**, component composition (`children`), or a state library (Zustand/Redux).",
    "code": "// What is Prop Drilling and how do you avoid it?\n// Prop drilling is passing props through multiple intermediate components that don't need them. You can avoid it using **Context API**, component composition (`children`), or a state library (Zustand/Redux).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Prop Drilling and how do you avoid it?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is Prop Drilling and how do you avoid it?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 71,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What are the Rules of Hooks?",
    "answer": "1. Only call Hooks at the **top level** of a component or custom hook (never inside `if`, loops, or nested functions).\n2. Only call Hooks from React function components or custom hooks.",
    "code": "// What are the Rules of Hooks?\n// 1. Only call Hooks at the **top level** of a component or custom hook (never inside `if`, loops, or nested functions).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What are the Rules of Hooks?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What are the Rules of Hooks?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 72,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "How does `useState` work, and what is lazy initialization?",
    "answer": "`const [val, setVal] = useState(initial)` stores state across renders. Passing a function `useState(() => expensiveCompute())` runs `expensiveCompute()` only on the initial render.",
    "code": "// How does `useState` work, and what is lazy initialization?\n// `const [val, setVal] = useState(initial)` stores state across renders. Passing a function `useState(() => expensiveCompute())` runs `expensiveCompute()` only on the initial render.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 73,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "How does `useEffect` work with its dependency array?",
    "answer": "- `useEffect(fn)` (no array): runs after **every** render.\n- `useEffect(fn, [])`: runs **once** on mount.\n- `useEffect(fn, [a, b])`: runs on mount and whenever `a` or `b` changes.",
    "code": "// How does `useEffect` work with its dependency array?\n// - `useEffect(fn)` (no array): runs after **every** render.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 74,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What is the `useEffect` cleanup function used for?",
    "answer": "Returning a function `return () => clearInterval(id)` cleans up timers, event listeners, or subscriptions when the component unmounts or before the effect re-runs.",
    "code": "// What is the `useEffect` cleanup function used for?\n// Returning a function `return () => clearInterval(id)` cleans up timers, event listeners, or subscriptions when the component unmounts or before the effect re-runs.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 75,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What causes an infinite loop in `useEffect`?",
    "answer": "Updating a state variable inside `useEffect` when that same state variable (or an object/function recreated every render) is in the dependency array.",
    "code": "// What causes an infinite loop in `useEffect`?\n// Updating a state variable inside `useEffect` when that same state variable (or an object/function recreated every render) is in the dependency array.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 76,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "How do you safely fetch data inside `useEffect`?",
    "answer": "Use an `AbortController` (or a `let ignore = false` flag) in the cleanup function to prevent race conditions or setting state from stale requests.",
    "code": "// How do you safely fetch data inside `useEffect`?\n// Use an `AbortController` (or a `let ignore = false` flag) in the cleanup function to prevent race conditions or setting state from stale requests.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 77,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What is `useRef` used for?",
    "answer": "1. Accessing a DOM element directly (`inputRef.current.focus()`).\n2. Storing a mutable value across renders (like a timer ID) **without** triggering a re-render when it changes.",
    "code": "// What is `useRef` used for?\n// 1. Accessing a DOM element directly (`inputRef.current.focus()`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `useRef` used for?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is `useRef` used for?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 78,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What is the difference between `useState` and `useRef`?",
    "answer": "Updating `useState` triggers a re-render; updating `ref.current` does **not** trigger a re-render.",
    "code": "// What is the difference between `useState` and `useRef`?\n// Updating `useState` triggers a re-render; updating `ref.current` does **not** trigger a re-render.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 79,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What does `useMemo` do?",
    "answer": "`useMemo(() => compute(a, b), [a, b])` caches the **result** of an expensive calculation so it only recalculates when `a` or `b` changes.",
    "code": "// What does `useMemo` do?\n// `useMemo(() => compute(a, b), [a, b])` caches the **result** of an expensive calculation so it only recalculates when `a` or `b` changes.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What does `useMemo` do?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What does `useMemo` do?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 80,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What does `useCallback` do?",
    "answer": "`useCallback(fn, [deps])` caches the **function reference** itself across renders, useful when passing callbacks to `React.memo` child components or `useEffect` dependencies.",
    "code": "// What does `useCallback` do?\n// `useCallback(fn, [deps])` caches the **function reference** itself across renders, useful when passing callbacks to `React.memo` child components or `useEffect` dependencies.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What does `useCallback` do?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What does `useCallback` do?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 81,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What is `React.memo`?",
    "answer": "A higher-order component that skips re-rendering a child component if its props haven't shallowly changed.",
    "code": "// What is `React.memo`?\n// A higher-order component that skips re-rendering a child component if its props haven't shallowly changed.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `React.memo`?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is `React.memo`?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 82,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What is `useReducer` and when is it better than `useState`?",
    "answer": "`useReducer(reducer, initialState)` manages complex state logic with multiple sub-values or actions (like a mini Redux store inside one component).",
    "code": "// What is `useReducer` and when is it better than `useState`?\n// `useReducer(reducer, initialState)` manages complex state logic with multiple sub-values or actions (like a mini Redux store inside one component).",
    "steps": [
      {
        "label": "1. Input Array",
        "narrative": "Start with original immutable array `[1, 2, 3, 4]`.",
        "boxes": [
          {
            "title": "Original Array",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "Result",
            "items": [
              "(pending)"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Transform / Filter",
        "narrative": "`map` transforms each item; `filter` keeps matching items; `reduce` folds into one value\u2014without mutating the original!",
        "boxes": [
          {
            "title": "Original (unchanged)",
            "items": [
              "1",
              "2",
              "3",
              "4"
            ]
          },
          {
            "title": "New Output",
            "items": [
              "2",
              "4",
              "6",
              "8"
            ]
          }
        ],
        "output": [
          "[2, 4, 6, 8]"
        ]
      }
    ]
  },
  {
    "id": 83,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What is `useContext` and what is its performance caveat?",
    "answer": "`useContext(MyContext)` reads a shared value from a Provider without prop drilling. Caveat: every consumer re-renders whenever the Provider's `value` reference changes.",
    "code": "// What is `useContext` and what is its performance caveat?\n// `useContext(MyContext)` reads a shared value from a Provider without prop drilling. Caveat: every consumer re-renders whenever the Provider's `value` reference changes.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is `useContext` and what is its performance caveat?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is `useContext` and what is its performance caveat?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 84,
    "track": "React",
    "part": "React \u00b7 Part 3: React Hooks (Q21\u2013Q34)",
    "title": "What is a Custom Hook?",
    "answer": "A reusable JavaScript function starting with `use` (e.g., `useFetch`, `useDebounce`) that encapsulates stateful logic using built-in hooks.",
    "code": "// What is a Custom Hook?\n// A reusable JavaScript function starting with `use` (e.g., `useFetch`, `useDebounce`) that encapsulates stateful logic using built-in hooks.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is a Custom Hook?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is a Custom Hook?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 85,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "How does client-side routing (React Router) work?",
    "answer": "Instead of requesting a new HTML page from the server, React Router intercepts URL changes via the browser History API (`pushState`) and renders matching components.",
    "code": "// How does client-side routing (React Router) work?\n// Instead of requesting a new HTML page from the server, React Router intercepts URL changes via the browser History API (`pushState`) and renders matching components.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `How does client-side routing (React Router) work?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "How does client-side routing (React Router) work?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 86,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "What is Code Splitting / Lazy Loading (`React.lazy` & `Suspense`)?",
    "answer": "`const Page = React.lazy(() => import('./Page'))` splits your bundle so a page's JS is downloaded only when the user navigates to it, showing a `<Suspense fallback={<Spinner />}>` meanwhile.",
    "code": "// What is Code Splitting / Lazy Loading (`React.lazy` & `Suspense`)?\n// `const Page = React.lazy(() => import('./Page'))` splits your bundle so a page's JS is downloaded only when the user navigates to it, showing a `<Suspense fallback={<Spinner />}>` meanwhile.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Code Splitting / Lazy Loading (`React.lazy` & `Suspense`)?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is Code Splitting / Lazy Loading (`React.lazy` & `Suspense`)?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 87,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "What is an Error Boundary?",
    "answer": "A component (traditionally class-based using `componentDidCatch` / `getDerivedStateFromError`) that catches JavaScript errors in its child tree and renders a fallback UI instead of crashing the whole app.",
    "code": "// What is an Error Boundary?\n// A component (traditionally class-based using `componentDidCatch` / `getDerivedStateFromError`) that catches JavaScript errors in its child tree and renders a fallback UI instead of crashing the whole app.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is an Error Boundary?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is an Error Boundary?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 88,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "What is Strict Mode (`<React.StrictMode>`)?",
    "answer": "A dev-only wrapper that intentionally double-invokes renders and effects in development to help you catch impure renders and missing `useEffect` cleanups.",
    "code": "// What is Strict Mode (`<React.StrictMode>`)?\n// A dev-only wrapper that intentionally double-invokes renders and effects in development to help you catch impure renders and missing `useEffect` cleanups.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Strict Mode (`<React.StrictMode>`)?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is Strict Mode (`<React.StrictMode>`)?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 89,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "What is \"Reconciliation\" and \"Fiber\"?",
    "answer": "Reconciliation is React's diffing algorithm. Fiber is React's internal engine that breaks rendering work into small units so React can pause, prioritize, and resume UI updates.",
    "code": "// What is \"Reconciliation\" and \"Fiber\"?\n// Reconciliation is React's diffing algorithm. Fiber is React's internal engine that breaks rendering work into small units so React can pause, prioritize, and resume UI updates.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 90,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "How do you optimize a slow React list with 10,000 items?",
    "answer": "Use **virtualization / windowing** (e.g., `react-window` or `@tanstack/react-virtual`) so only the ~20 visible rows are mounted in the DOM at any time.",
    "code": "// How do you optimize a slow React list with 10,000 items?\n// Use **virtualization / windowing** (e.g., `react-window` or `@tanstack/react-virtual`) so only the ~20 visible rows are mounted in the DOM at any time.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `How do you optimize a slow React list with 10,000 items?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "How do you optimize a slow React list with 10,000 items?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 91,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "What is Debouncing in React (e.g., search input)?",
    "answer": "Delaying an API call until the user stops typing for N milliseconds (e.g., 300ms) using `setTimeout` + `clearTimeout` in a `useEffect` or custom `useDebounce` hook.",
    "code": "// What is Debouncing in React (e.g., search input)?\n// Delaying an API call until the user stops typing for N milliseconds (e.g., 300ms) using `setTimeout` + `clearTimeout` in a `useEffect` or custom `useDebounce` hook.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Debouncing in React (e.g., search input)?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is Debouncing in React (e.g., search input)?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 92,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "What is the difference between `useEffect` and `useLayoutEffect`?",
    "answer": "`useEffect` runs asynchronously *after* the browser paints the screen. `useLayoutEffect` runs synchronously *before* paint\u2014used only when measuring DOM layout to prevent visual flicker.",
    "code": "// What is the difference between `useEffect` and `useLayoutEffect`?\n// `useEffect` runs asynchronously *after* the browser paints the screen. `useLayoutEffect` runs synchronously *before* paint\u2014used only when measuring DOM layout to prevent visual flicker.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 93,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "What is React Server Components (RSC) vs Client Components?",
    "answer": "Server Components run only on the server (zero JS sent to client, can query DB directly). Client Components (`'use client'`) run in the browser and support interactivity (`useState`, `onClick`).",
    "code": "// What is React Server Components (RSC) vs Client Components?\n// Server Components run only on the server (zero JS sent to client, can query DB directly). Client Components (`'use client'`) run in the browser and support interactivity (`useState`, `onClick`).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is React Server Components (RSC) vs Client Components?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is React Server Components (RSC) vs Client Components?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 94,
    "track": "React",
    "part": "React \u00b7 Part 4: Routing, Architecture & Performance (Q35\u2013Q44)",
    "title": "How do you manage server state vs client UI state?",
    "answer": "Server state (caching, loading, refetching API data) is best handled by tools like **TanStack Query (React Query)** or **SWR**, while UI state (modals, theme) uses `useState`/Context/Zustand.",
    "code": "// How do you manage server state vs client UI state?\n// Server state (caching, loading, refetching API data) is best handled by tools like **TanStack Query (React Query)** or **SWR**, while UI state (modals, theme) uses `useState`/Context/Zustand.",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 95,
    "track": "React",
    "part": "React \u00b7 Part 5: Forms, Security & Testing (Q45\u2013Q50)",
    "title": "How do you handle large forms cleanly in React?",
    "answer": "Use a library like **React Hook Form** (uncontrolled inputs with refs for minimal re-renders) paired with schema validation like **Zod**.",
    "code": "// How do you handle large forms cleanly in React?\n// Use a library like **React Hook Form** (uncontrolled inputs with refs for minimal re-renders) paired with schema validation like **Zod**.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `How do you handle large forms cleanly in React?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "How do you handle large forms cleanly in React?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 96,
    "track": "React",
    "part": "React \u00b7 Part 5: Forms, Security & Testing (Q45\u2013Q50)",
    "title": "Why is `dangerouslySetInnerHTML` risky and how do you make it safe?",
    "answer": "It exposes your app to **XSS (Cross-Site Scripting)** if rendering untrusted user input. Always sanitize HTML first with a library like `DOMPurify`.",
    "code": "// Why is `dangerouslySetInnerHTML` risky and how do you make it safe?\n// It exposes your app to **XSS (Cross-Site Scripting)** if rendering untrusted user input. Always sanitize HTML first with a library like `DOMPurify`.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `Why is `dangerouslySetInnerHTML` risky and how do you make it safe?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "Why is `dangerouslySetInnerHTML` risky and how do you make it safe?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 97,
    "track": "React",
    "part": "React \u00b7 Part 5: Forms, Security & Testing (Q45\u2013Q50)",
    "title": "How do you prevent unnecessary re-renders in Context?",
    "answer": "Split state and dispatch into separate contexts, memoize the Provider `value` with `useMemo`, or use a selector-based store like Zustand.",
    "code": "// How do you prevent unnecessary re-renders in Context?\n// Split state and dispatch into separate contexts, memoize the Provider `value` with `useMemo`, or use a selector-based store like Zustand.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `How do you prevent unnecessary re-renders in Context?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "How do you prevent unnecessary re-renders in Context?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 98,
    "track": "React",
    "part": "React \u00b7 Part 5: Forms, Security & Testing (Q45\u2013Q50)",
    "title": "How do you test React components?",
    "answer": "Using **Vitest/Jest** + **React Testing Library (RTL)**. RTL encourages testing behavior as a user sees it (`getByRole`, `getByText`, `userEvent.click`) rather than internal implementation details.",
    "code": "// How do you test React components?\n// Using **Vitest/Jest** + **React Testing Library (RTL)**. RTL encourages testing behavior as a user sees it (`getByRole`, `getByText`, `userEvent.click`) rather than internal implementation details.",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `How do you test React components?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "How do you test React components?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 99,
    "track": "React",
    "part": "React \u00b7 Part 5: Forms, Security & Testing (Q45\u2013Q50)",
    "title": "What is Portal (`createPortal`) in React?",
    "answer": "`createPortal(children, domNode)` renders a child into a DOM node outside the parent hierarchy (e.g., rendering modals or tooltips directly under `document.body` to avoid CSS `overflow: hidden` / `z-index` issues).",
    "code": "// What is Portal (`createPortal`) in React?\n// `createPortal(children, domNode)` renders a child into a DOM node outside the parent hierarchy (e.g., rendering modals or tooltips directly under `document.body` to avoid CSS `overflow: hidden` / `z-index` issues).",
    "steps": [
      {
        "label": "1. Concept Setup",
        "narrative": "Understanding `What is Portal (`createPortal`) in React?` in React.",
        "boxes": [
          {
            "title": "React Context",
            "items": [
              "What is Portal (`createPortal`) in React?"
            ]
          }
        ],
        "output": []
      },
      {
        "label": "2. Execution & Result",
        "narrative": "Apply the pattern cleanly in modern JS/TS or React.",
        "boxes": [
          {
            "title": "Key Takeaway",
            "items": [
              "Clean, predictable behavior"
            ]
          }
        ],
        "output": [
          "Ready"
        ]
      }
    ]
  },
  {
    "id": 100,
    "track": "React",
    "part": "React \u00b7 Part 5: Forms, Security & Testing (Q45\u2013Q50)",
    "title": "What happens if you call `setState` during render (outside an event or effect)?",
    "answer": "It triggers an immediate re-render in a loop until React throws `\"Too many re-renders\"`. Derive values directly during render instead (`const fullName = first + \" \" + last`).",
    "code": "// What happens if you call `setState` during render (outside an event or effect)?\n// It triggers an immediate re-render in a loop until React throws `\"Too many re-renders\"`. Derive values directly during render instead (`const fullName = first + \" \" + last`).",
    "steps": [
      {
        "label": "1. Initial Render",
        "narrative": "Component renders with `count = 0`. React builds the Virtual DOM tree and commits it to the Real DOM.",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 0"
            ]
          },
          {
            "title": "Virtual DOM",
            "items": [
              "<Card>",
              "  <span>0</span>",
              "</Card>"
            ]
          }
        ],
        "output": [
          "Mounted (useEffect [] runs)"
        ]
      },
      {
        "label": "2. State Update -> Diff -> Patch",
        "narrative": "`setCount(1)` triggers a re-render. React diffs old vs new Virtual DOM and patches ONLY `<span>1</span>` in the Real DOM!",
        "boxes": [
          {
            "title": "Component State",
            "items": [
              "count = 1"
            ]
          },
          {
            "title": "VDOM Diff (Patched)",
            "items": [
              "<Card> (same)",
              "  <span>1</span> (updated!)"
            ]
          }
        ],
        "output": [
          "Re-rendered + DOM patched"
        ]
      }
    ]
  },
  {
    "id": 101,
    "track": "JS / TS",
    "part": "JS / TS · Part 7: Core Data Types, Operators & OOP (Q101–Q108)",
    "title": "JavaScript Primitive Data Types (`number`, `bigint`, `string`, `boolean`, `null`, `undefined`, `symbol`)",
    "answer": "JavaScript has 7 primitive types (`number`, `bigint`, `string`, `boolean`, `undefined`, `null`, `symbol`) and 1 reference type (`object`, including arrays & functions). `number` is 64-bit IEEE-754 float (safe integers up to `Number.MAX_SAFE_INTEGER`); use `BigInt` (`10n`) for larger integers.",
    "code": "const count = 42;        // number\nconst big = 9007199254740993n; // bigint\nconst name = 'LayerUp';  // string\nlet uninit;              // undefined\nconst empty = null;      // null (typeof === 'object' quirk!)\nconsole.log(typeof count, typeof big, typeof empty);",
    "steps": [
      {
        "label": "1. Primitive Values & typeof",
        "narrative": "Primitives are immutable and compared by value. Note the historic JS quirk: `typeof null` returns `'object'` — always check `val === null` directly.",
        "boxes": [
          { "title": "Primitives", "items": ["number: 42", "bigint: 9007199254740993n", "string: 'LayerUp'", "undefined / null"] }
        ],
        "output": ["number bigint object"]
      }
    ]
  },
  {
    "id": 102,
    "track": "JS / TS",
    "part": "JS / TS · Part 7: Core Data Types, Operators & OOP (Q101–Q108)",
    "title": "Type Casting, Coercion & `==` vs `===`",
    "answer": "`===` (strict equality) compares both type and value without coercion, whereas `==` (loose equality) coerces types (`'5' == 5` is `true`, `null == undefined` is `true`). Use `Number()`, `String()`, `Boolean()`, `parseInt(s, 10)` for explicit casting.",
    "code": "console.log('5' == 5, '5' === 5);\nconsole.log(Number('3.14'), parseInt('42px', 10), Boolean(''));",
    "steps": [
      {
        "label": "1. Strict Equality & Explicit Casting",
        "narrative": "Always prefer `===` and explicit `Number(x)` / `parseInt(x, 10)` to avoid surprise coercion bugs.",
        "boxes": [
          { "title": "Comparisons", "items": ["'5' == 5 -> true", "'5' === 5 -> false", "Boolean('') -> false"] }
        ],
        "output": ["true false", "3.14 42 false"]
      }
    ]
  },
  {
    "id": 103,
    "track": "JS / TS",
    "part": "JS / TS · Part 7: Core Data Types, Operators & OOP (Q101–Q108)",
    "title": "Modern Operators: Nullish Coalescing (`??`), Optional Chaining (`?.`) & Spread (`...`)",
    "answer": "`??` falls back ONLY on `null` or `undefined` (preserving `0` and `''`, unlike `||`). `?.` safely reads nested properties without throwing `TypeError`. `...` spreads arrays/objects shallowly.",
    "code": "const score = 0;\nconsole.log(score || 10, score ?? 10);\nconst user = { profile: { name: 'Riya' } };\nconsole.log(user?.address?.city ?? 'Remote');",
    "steps": [
      {
        "label": "1. ?? vs || and ?.",
        "narrative": "`0 || 10` returns `10` because `0` is falsy, whereas `0 ?? 10` keeps `0` because it checks only `null`/`undefined`.",
        "boxes": [
          { "title": "Safe Access", "items": ["score || 10 -> 10", "score ?? 10 -> 0", "user?.address?.city -> undefined"] }
        ],
        "output": ["10 0", "Remote"]
      }
    ]
  },
  {
    "id": 104,
    "track": "JS / TS",
    "part": "JS / TS · Part 7: Core Data Types, Operators & OOP (Q101–Q108)",
    "title": "Loops (`for...of` vs `for...in`), `Set` & `Map`",
    "answer": "Use `for...of` to iterate over **values** of arrays, strings, `Set`, and `Map`. Use `for...in` only for enumerable object **keys**. Prefer `Map` and `Set` over plain objects for frequent key lookups/deletions (`O(1)`).",
    "code": "const arr = ['a', 'b'];\nfor (const val of arr) console.log(val);\nconst freq = new Map([['a', 2]]);\nconsole.log(freq.get('a'), new Set([1, 1, 2]).size);",
    "steps": [
      {
        "label": "1. Iterable Loops & Map/Set",
        "narrative": "`for...of` walks values cleanly; `Map` preserves insertion order and allows any key type.",
        "boxes": [
          { "title": "Collections", "items": ["for..of -> 'a', 'b'", "Map.get('a') -> 2", "Set([1,1,2]).size -> 2"] }
        ],
        "output": ["a", "b", "2 2"]
      }
    ]
  },
  {
    "id": 105,
    "track": "JS / TS",
    "part": "JS / TS · Part 7: Core Data Types, Operators & OOP (Q101–Q108)",
    "title": "Error Handling (`try / catch / finally` & Custom `Error`)",
    "answer": "Wrap risky synchronous code or `await` calls in `try { ... } catch (err) { ... } finally { ... }`. Always check `err instanceof Error` in TypeScript before reading `err.message`.",
    "code": "function parseJSON(raw) {\n  try {\n    return JSON.parse(raw);\n  } catch (err) {\n    return { error: err.message };\n  } finally {\n    // always runs\n  }\n}\nconsole.log(parseJSON('{bad}'));",
    "steps": [
      {
        "label": "1. Catching Runtime Errors",
        "narrative": "`JSON.parse('{bad}')` throws `SyntaxError`, caught cleanly without crashing the app.",
        "boxes": [
          { "title": "Exception Flow", "items": ["try -> SyntaxError", "catch -> { error: ... }", "finally -> cleanup"] }
        ],
        "output": ["{ error: 'Expected property name...' }"]
      }
    ]
  },
  {
    "id": 106,
    "track": "JS / TS",
    "part": "JS / TS · Part 7: Core Data Types, Operators & OOP (Q101–Q108)",
    "title": "`Math`, `JSON` & `RegExp` Essentials",
    "answer": "`Math.floor`, `Math.trunc`, `Math.max(...arr)` handle numeric operations; `JSON.stringify` / `JSON.parse` serialize data; `RegExp` (`/\\d+/g`) matches patterns (`test`, `match`, `replace`).",
    "code": "console.log(Math.trunc(-3.9), Math.floor(-3.9));\nconst nums = 'Day 14: 100%'.match(/\\d+/g);\nconsole.log(JSON.stringify({ nums }));",
    "steps": [
      {
        "label": "1. Built-in Utilities",
        "narrative": "`Math.trunc(-3.9)` gives `-3` (drops decimal), whereas `Math.floor(-3.9)` gives `-4`.",
        "boxes": [
          { "title": "Math & RegExp", "items": ["trunc(-3.9) -> -3", "floor(-3.9) -> -4", "match(/\\d+/g) -> ['14', '100']"] }
        ],
        "output": ["-3 -4", "{\"nums\":[\"14\",\"100\"]}"]
      }
    ]
  },
  {
    "id": 107,
    "track": "JS / TS",
    "part": "JS / TS · Part 7: Core Data Types, Operators & OOP (Q101–Q108)",
    "title": "JavaScript OOP: `class`, `constructor`, `this` & `#private` Fields",
    "answer": "ES6 `class` syntax is clean syntactic sugar over JavaScript's prototype chain. Use `#balance` (ES2022) for true runtime-enforced private fields and `get` / `set` accessors.",
    "code": "class BankAccount {\n  #balance = 0;\n  constructor(initial) { this.#balance = initial; }\n  get balance() { return this.#balance; }\n  deposit(amt) { this.#balance += amt; }\n}\nconst acc = new BankAccount(500);\nacc.deposit(100);\nconsole.log(acc.balance);",
    "steps": [
      {
        "label": "1. Encapsulation with #private",
        "narrative": "Accessing `acc.#balance` outside the class throws a `SyntaxError`; reading `acc.balance` invokes the getter cleanly.",
        "boxes": [
          { "title": "BankAccount Instance", "items": ["#balance: 600 (private)", "getter balance() -> 600"] }
        ],
        "output": ["600"]
      }
    ]
  },
  {
    "id": 108,
    "track": "JS / TS",
    "part": "JS / TS · Part 7: Core Data Types, Operators & OOP (Q101–Q108)",
    "title": "JavaScript Inheritance (`extends`, `super`) & Prototype Chain",
    "answer": "`class Dog extends Animal` sets up prototype inheritance cleanly. When defining a `constructor` in a subclass, you must call `super(...)` before accessing `this`.",
    "code": "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return `${this.name} makes a sound`; }\n}\nclass Dog extends Animal {\n  speak() { return `${this.name} barks!`; }\n}\nconsole.log(new Dog('Rex').speak());",
    "steps": [
      {
        "label": "1. Prototype Lookup & Method Override",
        "narrative": "`Dog.prototype` links to `Animal.prototype`. Calling `.speak()` resolves `Dog.prototype.speak` first.",
        "boxes": [
          { "title": "Prototype Chain", "items": ["rex -> Dog.prototype", "Dog.prototype -> Animal.prototype", "speak() -> 'Rex barks!'"] }
        ],
        "output": ["Rex barks!"]
      }
    ]
  }
];
