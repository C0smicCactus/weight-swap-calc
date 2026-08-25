# 🏋️ Weight Swap Calc

Weight Swap Calc is a smart, lightning-fast barbell calculator built for gym partners who lift different weights and want to stop doing unnecessary math between sets.

Built entirely with modern **Svelte 5 (Runes)** and **JavaScript**.

## 💡 Why I built this (The Problem)
My friend and I always go to the gym together but lift different weights on the bar. It makes absolutely no sense to take all the weight off and put it back on between each set as we alternate. 

I realized the most efficient way to share a bar is to:
1. Find the lighter person's weight and keep that on the bar at all times (The Base Plates - **Blue**).
2. Figure out the difference (The Delta) for the heavier person.
3. Only add/remove the exact plates needed to bridge that gap (The Transition Plates - **Red**).

This means you are moving the least amount of weight possible, saving your energy for the actual workout instead of plate math. It also includes a visual barbell representation so you know exactly how the bar should look!

## ✨ Features
* **Visual Barbell representation:** See exactly how to load the bar with Blue (Base) and Red (Transition) plates.
* **Smart Delta Calculation:** Automatically determines who is lifting lighter and calculates the Base Setup.
* **Clear Text Instructions:** Tells you exactly how many plates total to grab and where to put them.
* **Custom Bar Weights:** Toggle between a standard 20kg bar and a 15kg bar.
* **Custom Plate Inventory:** Turn specific plates on or off depending on what your gym actually has available.
* **Blazing Fast:** Built with Svelte 5 $state and $derived runes, so calculations happen instantly as you type.

## 🚀 Getting Started
```sh
# Install dependencies
npm install

# Start development server
npm run dev
```
