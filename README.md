# ❤️ CardioCare — Heart Specialists

<div align="center">
  <table border="0" style="background: #111827; border-radius: 16px; padding: 24px; border-collapse: separate; border-spacing: 20px;">
    <tr>
      <td align="center" valign="middle">
        <img src="./src/img/main.PNG" width="560" alt="CardioCare website desktop view" style="border: 4px solid #374151; border-radius: 12px; display: block;">
        <p style="margin-top: 15px; color: #f3f4f6; font-family: sans-serif; font-weight: 600;">Main View (Desktop)</p>
      </td>
      <td align="center" valign="middle">
        <img src="./src/img/mobile.PNG" width="230" alt="CardioCare website mobile view" style="border: 4px solid #374151; border-radius: 12px; display: block;">
        <p style="margin-top: 15px; color: #f3f4f6; font-family: sans-serif; font-weight: 600;">Mobile View</p>
      </td>
    </tr>
  </table>
</div>

A responsive single-page cardiology clinic website built with **HTML**, **Tailwind CSS v4**, and **vanilla JavaScript**. This learning project brings together a polished healthcare layout, responsive sections, and lightweight interactive controls.

## 🚀 Live Demo

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20Website-2ea44f?style=for-the-badge)]()

## 📌 Project Overview

CardioCare presents a fictional heart-care clinic and its services in a single-page experience. The page includes appointment information, doctor and department details, patient testimonials, FAQs, health articles, and contact information.

## ✨ Key Features

- **Responsive layout** designed for desktop and mobile screens.
- **Reusable Tailwind utilities** for shared section headings, buttons, badges, and layouts.
- **Interactive components** including the mobile navigation, testimonial slider, FAQ accordion, animated statistics, and back-to-top control.
- **Healthcare-focused sections** for services, departments, doctor profile, appointments, testimonials, and clinic information.
- **Accessible enhancements** such as semantic landmarks, descriptive image alternatives, keyboard focus styles, and labeled controls.

## 🛠️ Technologies Used

- **HTML5** — semantic page structure and content.
- **Tailwind CSS v4** — utility-first styling and project-specific `@utility` definitions.
- **Vanilla JavaScript** — page interactions and UI behavior.
- **Node.js and npm** — install the Tailwind CLI and run CSS build scripts.

## 📂 Project Structure

```text
CardioCare Website/
├── src/
│   ├── img/                 # Page imagery and README screenshots
│   ├── input.css            # Tailwind imports, theme tokens, and utilities
│   ├── output.css           # Generated stylesheet used by the page
│   └── script.js            # Interactive page behavior
├── index.html               # Main single-page website
├── package.json             # Dependencies and build scripts
├── package-lock.json        # Locked npm dependency versions
└── README.md                # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm
- A local web server, such as the VS Code Live Server extension

### Run locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/Sadeeq-Ullah/CardioCare-Website.git
   cd CardioCare-Website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Build the stylesheet**

   ```bash
   npm run build
   ```

4. **Open the project through a local server.** In VS Code, use Live Server on `index.html`. The page itself is static; run the build again whenever you change `src/input.css` or Tailwind classes.

To rebuild CSS automatically while editing:

```bash
npm run watch
```

## 📝 Learning Notes

This project is a practical exercise in responsive utility-first styling, extracting repeated patterns into Tailwind v4 utilities, and adding JavaScript interactions to a static page.

## 🤝 Contributing

Suggestions and improvements are welcome. Feel free to open an issue or submit a pull request.

---

*Built as a Tailwind CSS learning project. ❤️*
