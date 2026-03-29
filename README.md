# Frontend Mentor - FAQ accordion solution

This is a solution to the [FAQ accordion challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/faq-accordion-wyfFdeBwBz). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- Hide/Show the answer to a question when the question is clicked
- Navigate the questions and hide/show answers using keyboard navigation alone
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Links

- Solution URL: [Add solution URL here](https://github.com/msnellen0001-coder/faq-accordion-main.git)
- Live Site URL: [Add live site URL here](https://msnellen0001-coder.github.io/faq-accordion-main/)

## My process

### Built with

Semantic HTML5

CSS3 (mobile‑first, responsive layout)

CSS transitions for smooth accordion animation

Vanilla JavaScript for interactive behavior

Flexbox

Frontend Mentor design assets (SVGs, background patterns)


### What I learned

This project helped me practice:

Creating an accessible accordion
I used aria-expanded on each button so screen readers understand which FAQ is open.

html
<button class="faq-question" aria-expanded="false">

Smooth height animations
Instead of using hidden, I switched to a CSS class that animates max-height:

css
.faq-answer {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}

.faq-answer.open {
  max-height: 500px;
}

JavaScript that closes other items automatically
This keeps the UI clean and matches the design behavior.

js
answer.classList.toggle("open");

Mobile → desktop background swap
Using two SVG background patterns depending on screen width.

### Continued development

In future projects, I want to continue improving:

More advanced accessibility patterns

Smoother, physics‑based animations

Component‑driven architecture

Reusable accordion logic for larger UI systems

### Useful resources

Frontend Mentor Discord community — super helpful for quick questions

## Author

- Frontend Mentor - [@msnellen0001-coder](https://www.frontendmentor.io/profile/msnellen0001-coder)

