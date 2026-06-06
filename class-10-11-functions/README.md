<!-- Class 10 Memory & Variables-->
 Explain the difference between let, const, and var in terms of: scope, hoisting, and reassignment. Why does const not prevent mutation of objects/arrays?

const – default choice 

let – when you need to reassign (loop counters, accumulators)

var – never (Old format)



 Different btw var, let and Const:-

  	                var	        let	                const
Scope	    Function scope	Block scope {}	Block scope

Hoisting	Yes (undefined)	Yes (not initialized)	Yes (not initialized)

Reassignment	    Yes	        Yes	                No


Can declare without value	Yes 	Yes	            No



Why does const not prevent mutation of objects/arrays?

const only prevents reassigning the variable itself. It doesn't freeze the object's properties itself without been assign.

2. What is the Temporal Dead Zone? Why does it exist? Give an example where TDZ prevents a bug.


Temporal Dead Zone (TDZ):-

The time between entering a scope and the variable being declared where you cannot access the variable yet.

Why TDZ exists:
To catch bugs where you accidentally use a variable before it's ready.


<!-- 🧠 Product Thinking -->
You're building a calculator app. Should you use const or let for: the display value, the operator, the previous operand? Justify each choice.

I can't used used const- because the display changes with every button press
but using let is valid because the display value change constantly.
i will let only when thevalue actually changes.



<!-- Class 11 Control Flow & Comparison -->

1.Explain the difference between == and ===. When would using == cause a bug? Provide a real example.



<!-- == -->
its Converts types first, then compares	Exp "5" == 5 → true
<!-- === -->
its Compares without type conversion	Exp "5" === 5 → false


2. What is optional chaining (?.)? Show 3 examples where it prevents errors, and one example where it might hide a bug if overused.


<!-- ? -->

Accesses a property safely. Returns undefined if anything along the chain is null or undefined (instead of crashing).

