# Polynomial Constant Finder

This project reconstructs the constant term `c` of a polynomial using Shamir's Secret Sharing–style interpolation.  
Given roots encoded in various bases, the program decodes them, applies Lagrange interpolation, and finds the constant term `c`.

---

## 📂 Project Files
- `index.js` → Main program that runs interpolation.
- `input1.json` → First test case input.
- `input2.json` → Second test case input.

---

## 🚀 How to Run
1. Make sure you have [Node.js](https://nodejs.org/) installed.
2. Place your input files (`input1.json`, `input2.json`) in the project directory.
3. Run the program:

   ```bash
   node index.js
