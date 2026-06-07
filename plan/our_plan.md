# Plan: Economist Portfolio Website for Siwat Teimmtad

This plan details the design, structure, and step-by-step implementation of a modern, premium dark-themed portfolio website tailored for an economist. 

---

## 🎨 Design System & Aesthetics

We will build a high-fidelity, single-page application with a premium dark theme.

*   **Typography**: JetBrains Mono (via Google Fonts) for a tech-forward, quantitative, and precise look.
*   **Color Palette**:
    *   **Background**: Deep Obsidian `#0B0F19` (matte dark gray-blue)
    *   **Surface/Cards**: Glassmorphic slate `#161B22` with a subtle semi-transparent border
    *   **Primary Accent**: Electric Emerald `#00F29E` or Cyan `#00E5FF` (representing economic growth, charts, and precision)
    *   **Text (Primary)**: Clean White `#F0F6FC`
    *   **Text (Secondary)**: Muted Gray `#8B949E`
*   **Key Interactions**:
    *   Subtle glow effects on card hover.
    *   Smooth scroll transitions for sections.
    *   Dynamic elements (e.g., interactive charts or simulator features in projects).

---

## 🏗️ Project Structure

The project will reside in the workspace directory and be structured for direct deployment to GitHub Pages:

```text
xp/
├── index.html          # Main portfolio layout and content
├── styles.css          # Design system, variables, layouts, and animations
├── script.js          # Interactive features (animations, simulator interactivity)
└── assets/            # Graphs, icons, or generated images
```

---

## 📝 Planned Sections

### 1. Header / Navigation
*   Sticky, blurred glassmorphic header (`backdrop-filter: blur()`).
*   Minimal navigation links: `About`, `Projects`, `Contact`.

### 2. Hero Section
*   **Headline**: `Siwat Teimmtad` (styled in bold, glowing text).
*   **Subheadline**: `Creator and Economist`.
*   **Description**: A professional summary highlighting quantitative research, macroeconomic modeling, and economic analysis.
*   **Call-to-Action (CTA)**: "Explore Research" button linking to projects.

### 3. Projects Section (2 Econometrics / Econ Projects)
To showcase real economics expertise, we will implement two high-fidelity projects with minor interactive mockups:
*   **Project 1: Macroeconomic Forecasting Dashboard**
    *   *Concept*: Visualizes economic indicator trends (inflation, GDP growth, interest rates).
    *   *Interactive Element*: An interactive chart or selector to display forecast models under different policy scenarios.
*   **Project 2: Policy Impact Simulator**
    *   *Concept*: A game-theoretic simulator assessing market equilibrium or tax policy changes on supply/demand.
    *   *Interactive Element*: Sliders to adjust tax rates/tariffs and instantly see the simulated impact on market surplus.

### 4. Contact Section
*   A clean, professional footer featuring contact details:
    *   Email address.
    *   Professional links (LinkedIn, GitHub).
    *   A styled contact card.

---

## 🚀 Step-by-Step Implementation Steps

### Step 1: File Setup & HTML Skeleton
Create the core repository files `index.html`, `styles.css`, and `script.js` with structured semantic markup.

### Step 2: Write standard styles.css
Define custom CSS properties for fonts, layout spacing, responsive container dimensions, and custom glassmorphism components.

### Step 3: Implement Hero and About
Code the hero layout, import JetBrains Mono from Google Fonts, and write the introductory biography.

### Step 4: Build Projects & Interaction logic in script.js
Create cards for the 2 projects. Add lightweight Chart.js or canvas-based visual indicators, and wire up UI sliders in `script.js` to change the charts/simulated numbers.

### Step 5: Design Contact Layout
Build a contact section using modern icons and clean copy.

### Step 6: Deploy to GitHub Pages
Create a public repository, commit files, push, and enable GitHub Pages.
