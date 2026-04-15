# Modern AI/ML Engineer Portfolio

## 1. Project Overview
This project is a modern, futuristic personal portfolio designed specifically for a tech professional whose primary role is an **AI/ML Engineer**, with secondary capabilities as a **Data Analyst** and **Web Developer**. The portfolio positions the individual as an end-to-end engineer capable of building intelligent machine learning systems, extracting meaning from complex datasets, and developing robust, scalable full-stack web applications. 

The design follows a premium "dark tech" aesthetic, featuring neon accents (cyan, purple, blue), glassmorphism components, and smooth micro-interactions that communicate technical depth and modern UI/UX sensibilities.

## 2. Tech Stack Used
### Frontend
- **React.js**: JavaScript library for building component-based user interfaces.
- **Vite**: Next-generation, blazing fast frontend tooling.
- **Vanilla CSS3**: Custom scoped CSS with variables for a consistent "neon-dark" design system, utilizing flexbox and grid layouts.
- **Lucide-React**: Beautiful, consistent icon set.

### Tools & Deployment
- **Node.js / npm**: For dependency management and scripts.
- **Git**: For version control.

## 3. Features
- **Responsive Design**: Fully responsive layout catering to desktop, tablet, and mobile screens seamlessly.
- **Futuristic Aesthetics**: Custom glassmorphism UI elements (`.glass`, `.glass-card`), neon gradient text clips, and glowing button hover effects.
- **Spline Integration Readiness**: The Hero section features a dedicated, stylized placeholder div structured specifically to host an interactive 3D WebGL Spline object in the near future.
- **Categorized Skills Grid**: Clean, icon-driven layout for displaying technical proficiency across AI/ML, Data Analytics, Full Stack, and DevTools.
- **Interactive Projects Section**: Project cards highlighting tools used, key achievements, and quick links to code/live demos.
- **Experience Timeline**: A vertical timeline visualizing career progression, with glowing neon dots guiding the eye.
- **Modern Contact Form**: Styled form inputs integrated smoothly into the glassmorphism theme, accompanied by structured professional links (Email, GitHub, LinkedIn).

## 4. Setup Instructions
To run this project locally, ensure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the repository** (if applicable) or navigate to the project root directory:
   ```bash
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to the URL provided by Vite (usually `http://localhost:5173/`).

## 5. Future Improvements
- **Spline Integration**: Replace the placeholder in `Hero.jsx` with an embedded `@splinetool/react-spline` component to bring highly interactive 3D elements to the landing view.
- **Backend Integration**: Connect the contact form to a headless CMS, a serverless function (like AWS Lambda), or an EmailJS integration to handle real submissions.
- **Blog Section**: Introduce a markdown-based blogging system (potentially using simple MDX or an API) for the developer to write tutorials on applied Machine Learning.
- **Dark/Light Mode Toggle**: Although "Dark Tech" is the primary identity, an inverted light theme option could cater to accessibility preferences.

## 6. Folder Structure Explanation
```text
portfolio/
├── index.html            # Main HTML entry point
├── package.json          # Project dependencies and npm scripts
├── vite.config.js        # Vite build configuration
├── README.md             # Detailed project documentation
└── src/
    ├── main.jsx          # React app mounting point
    ├── App.jsx           # Main application shell / layout router
    ├── App.css           # Shell layout styles
    ├── index.css         # Global CSS variables, resets, and utility classes
    └── components/
        ├── Navbar.jsx & .css     # Sticky top navigation
        ├── Hero.jsx & .css       # Landing section and 3D placeholder
        ├── About.jsx & .css      # Biography and role highlights
        ├── Skills.jsx & .css     # Categorized tech expertise
        ├── Projects.jsx & .css   # Showcase of significant projects
        ├── Experience.jsx & .css # Vertical career timeline
        ├── Contact.jsx & .css    # Input form and social links
        └── Footer.jsx & .css     # Minimalist bottom footer
```

## 7. Deployment Instructions
This Vite + React application can be easily deployed to modern static hosting platforms like Vercel, Netlify, or standard web servers.

**For Vercel / Netlify:**
1. Connect your GitHub repository to your chosen platform.
2. Set the build command to `npm run build`.
3. Set the publish/output directory to `dist/`.
4. Deploy.

**For Manual Deployment (e.g., AWS S3 or traditional server):**
1. Run the build command locally:
   ```bash
   npm run build
   ```
2. Take the generated files inside the newly created `dist/` folder and upload them to your web server (such as an S3 bucket configured for static web hosting).
