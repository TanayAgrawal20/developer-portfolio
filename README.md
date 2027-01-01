# Tanay Agrawal Portfolio

A recruiter-focused, responsive portfolio built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract the ZIP and open the Tanay-Portfolio folder in VS Code.
2. Open index.html in your browser, or launch it using VS Code Live Server.
3. No npm install, backend, API key or build step is required.

## Update
- index.html: introduction, education, credentials, contact links and flagship project.
- style.css: colors, layout, responsive breakpoints and animations.
- script.js: project data, case studies, skills, contribution links and interactive 3D canvas.
- assets/tanay-agrawal.webp: professional portrait.
- assets/Tanay-Agrawal-Resume.pdf: draft resume; review and replace it with your official resume before publishing.
- Review the certifications and add their authentic credential links when available.

## Update your existing Vercel deployment
Copy the contents of this folder (including assets/) into the root of your existing GitHub portfolio project. Review any local changes with git diff before committing.

```sh
git add index.html style.css script.js README.md assets/
git commit -m "Update portfolio with portrait and credentials"
git push
```

Vercel will redeploy if Git integration is enabled. The updated files build on the earlier standalone source export, not a fresh checkout of your live GitHub repository.
