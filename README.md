
# The CSP Timetable Project (Semester 2, 1CS)

Hey there! I've put this project together to solve the university timetable problem using a **Constraint Satisfaction Problem (CSP)** approach. No external libraries were used for the AI logic—it's all built from scratch.

## 🚀 How it works

The core of this app is an AI engine that treats every class session (Lecture, TD, TP) as a "variable" that needs to find its perfect "value" (a time slot). 

Since there are thousands of possible combinations, a simple "guess and check" would take forever. Instead, I implemented:

1.  **Backtracking Search**: A smart way to explore the possibilities. If it hits a dead end where no more classes can fit, it steps back and tries a different route.
2.  **AC-3 (Arc Consistency)**: This is like a "filter" that runs before we even start. It eliminates slots that are mathematically impossible based on the rules.
3.  **MRV (Minimum Remaining Values)**: A heuristic that picks the "hardest" class to schedule first (the one with the fewest available slots). It's much faster than picking randomly!
4.  **Degree Heuristic**: A tie-breaker for MRV that picks the class that has the most "conflicts" with others.

## 📏 The Rules (Constraints)

I've baked in all the "Hard Constraints" from the assignment:
- **No overlapping classes for a group**: You can't be in two places at once!
- **No overlapping classes for a teacher**: Teachers are human too.
- **The "3-Session Rule"**: Students won't have more than 3 classes in a row. No 4-hour marathons allowed.
- **The Tuesday Rule**: No classes on Tuesday afternoon (it's morning only).

## 💻 Tech Stack

- **React & Next.js**: For a smooth, fast interface.
- **Vanilla CSS**: I went for a "Glassmorphism" look with deep blues and vibrant accents to make it look premium.
- **TypeScript**: To keep the code clean and bug-free.

## 🛠 How to run it

1.  Drop into the folder and run `npm install`.
2.  Start the engine with `npm run dev`.
3.  Open `http://localhost:3000` and hit that **Generate** button!

I tried to keep the code as readable as possible so you can explain exactly what's happening during your presentation. Good luck with the evaluation! 🎓
