

// THEORY2

let price = 10;

function calculateTax() {
  console.log(taxRate);  error: taxRate is not defined
  
  let taxRate = 0.08;   
    return price * taxRate;
}


// THEORY3 I used AI to create this diagram to explain the stack and heap memory in JavaScript:

┌─────────────────────────────────────────────────────────┐
│                        STACK                            │
│  (Primitives + references to heap)                      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  name: "Sarah" (string primitive)                       │
│  age: 22 (number primitive)                             │
│  scores: REF_001 ──────────────┐                        │
│  greet: function address ────┐ │                        │
│  result: "Hello, Sarah"      │ │                        │
│                              │ │                        │
│  (greet call frame)          │ │                        │
│  └ person: "Sarah"           │ │                        │
│                              │ │                        │
└──────────────────────────────┼─┼────────────────────────┘
                               │ │
                               │ ↓
┌──────────────────────────────┼─┼────────────────────────┐
│                        HEAP   │ │                        │
│  (Objects, arrays, functions) │ │                        │
│                              │ │                        │
│  REF_001 ──→ [90, 85, 88]    │ │                        │
│                              │ │                        │
│  greet ────→ function code   │ │                        │
│                              │ │                        │
└──────────────────────────────┴─┴────────────────────────┘
