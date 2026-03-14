# CMSC 207 Mini Project - Web Profile

A personal profile built with HTML, CSS & vanilla JavaScript 
for the purpose of requirement completion.

## Features
- **Light/Dark Mode**
- **Responsive Design**
- **Personal Fun Facts Generator**
- **Hidden RickRoll**

## Tech Stack
- HTML
- CSS
- Vanilla JavaScript (ES6 modules)

## Package/Code Structure
- `index.html` - content without styles
- `styles.css` - adds styling to the contents of the page
- `index.js` - handles the entry point of the script; handles event listeners
- `services/` - package for scripts that has their own responsibility and does not concern DOM
- `services/funfacts.js` - provides fun facts in String datatype
- `services/time.js` - provides greetings based on time & provides current year in number datatype

## How to Run
### `npx serve .`