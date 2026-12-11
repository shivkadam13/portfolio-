# Portfolio Website

A simple, responsive personal portfolio website for a frontend web developer, built with **HTML, CSS and a little JavaScript** (no frameworks or libraries).

**Live link:** https://your-username.github.io/portfolio-website/  (add after deployment)

## Purpose

This is my first internship project. It shows that I can structure a website with semantic HTML, style it with a consistent design, make it responsive, and add light interactivity with JavaScript.

## Pages

- **Home** (`index.html`): hero banner, short about, skills, sample projects
- **About** (`about.html`): profile summary, career interests, technology stack
- **Projects** (`projects.html`): three sample projects
- **Contact** (`contact.html`): email, social links and a contact form

## Tools Used

- HTML5 (semantic tags: header, nav, main, section, article, footer)
- CSS3 (Flexbox, Grid, media queries, CSS variables)
- JavaScript (mobile menu and form validation)
- Git, GitHub and VS Code

## File Structure

```
portfolio-website/
|-- index.html
|-- about.html
|-- projects.html
|-- contact.html
|-- css/
|   `-- style.css
|-- js/
|   `-- script.js
|-- assets/
|   |-- resume.pdf
|   |-- images/
|   `-- icons/
|-- screenshots/
`-- README.md
```

## How It Works

- **Layout:** CSS Grid is used for the cards and Flexbox for the header and contact section.
- **Responsive:** media queries at 900px (tablet) and 600px (mobile) change the columns and show a Menu button.
- **JavaScript:** `script.js` toggles the mobile menu, checks that the contact form fields are filled, and updates the footer year.
- **Accessibility:** alt text on images, labels on form fields, visible focus outline.
- **Extra features:** smooth scrolling and a resume download button.

## Setup Instructions

1. Download or clone the repository.
2. Open `index.html` in any browser.
3. Optional: run a local server with `python -m http.server 8000` and open `http://localhost:8000`.

## Deployment (GitHub Pages)

1. Push the project to GitHub.
2. Go to **Settings > Pages**.
3. Select the `main` branch and `/ (root)`, then save.

## Screenshots

| Screenshot | File |
|---|---|
| Desktop home page | `screenshots/home-desktop.png` |
| Mobile home page | `screenshots/home-mobile.png` |
| Projects section | `screenshots/projects-section.png` |
| Contact form | `screenshots/contact-form.png` |
