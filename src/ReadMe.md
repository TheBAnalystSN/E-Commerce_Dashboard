# E-Commerce Dashboard – LAB 6.2

## Overview

This project simulates API calls for an E-Commerce Dashboard using TypeScript. It includes retry logic, mocked API endpoints, function wrapping, and Promise-based workflows. The goal of the assignment was to practice TypeScript compilation, module imports/exports, and debugging async logic.

---

## Features

- Fetch a product catalog from a simulated API

- Retrieve multiple product reviews dynamically  
- Fetch a sales report  
- Implement retry logic for unstable API calls  
- Use TypeScript modules and configuration (`tsconfig.json`)  
- Compiled TypeScript into JavaScript inside the `dist/` folder  

---

## Project Structure

src/
main.ts
retryPromise.ts
apiSimulator.ts

dist/
(generated files after running tsc)

---

## How to Run the Project

### 1. Install dependencies

---

### 2. Compile TypeScript

---

### 3. Run the compiled JavaScript

## Common Issues I Experienced (Real Debugging Problems)

### 1. `MODULE_NOT_FOUND` errors  

This error showed up when I tried running `node dist/main.js`, and it happened because:

- The output file **wasn’t being generated**

- My TypeScript was failing to compile
- Some import paths didn’t match the exact file names
- Casing issues (e.g., `Main.ts` vs `main.ts`)

### 2. TypeScript not generating any files  

I learned that if TypeScript encounters **any error**, it will **not output anything** into the `dist` folder.  
I kept thinking Node was broken, but really the compiler was failing before creating `main.js`.

### 3. Mistakes with how retryPromise was called  

At first, I called functions like this:
But that executes the function immediately, which is wrong.

The correct version wraps it in a function:

Learning how callbacks vs executed functions work took some time.

---

#### Reflection

During this project, I ran into more issues than I expected, especially when trying to compile and run the TypeScript files. One of the biggest challenges was getting the `dist/main.js` file to actually appear. I didn’t realize that TypeScript stops generating output if there are any compiler errors, so I kept running `node dist/main.js` and getting `MODULE_NOT_FOUND`. I thought something was wrong with Node, but it was really my tsconfig setup, causing problems, and some incorrect imports.

Another area that confused me was how to use the retryPromise function correctly. I didn’t understand why wrapping the API calls in arrow functions mattered, so I had some trouble until I experimented with console logs and rewrote the calls. I also had to fix my folder structure and make sure my files matched the import paths exactly.

If I had more time, I would organize my project better and slow down to understand compiler errors instead of trying to run the code right away. This assignment taught me a lot about how TypeScript actually compiles and how small details like casing and paths can break a project.
