# Meghna Mishra Portfolio

A responsive, dependency-free portfolio site built with HTML, CSS and JavaScript. It is ready to host as a static site on GitHub Pages.

## Run locally

From this folder, start a local static server:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000> in a browser. Stop the server with `Ctrl+C`.

## Add project links

Edit the `projects` list near the top of `src/main.js`. Each entry includes an optional live demo URL. Replace a `Project link to add` label with an actual project repository URL once you have verified it. The GitHub profile link is set to the profile listed in the resume.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder to its default branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the default branch and the `/ (root)` folder, then save.
5. GitHub Pages will publish the site at the repository's Pages URL.

For a custom domain, add it in the same Pages settings after the first deployment.

## Files

- `index.html` — page shell, title and metadata
- `src/main.js` — portfolio content and interactions
- `src/style.css` — responsive visual design and animation
- `src/chatbot.js` and `src/chatbot.css` — floating portfolio FAQ assistant and its responsive UI. It uses local rule-based answers and does not call an AI service.
- `public/portrait.png` — uploaded portrait used in the hero
- `public/resume.pdf` — resume download

Update the `portfolioFaq` and `projectAnswers` data in `src/chatbot.js` when portfolio details change. Add a verified personal LinkedIn URL there when available; the resume currently exposes only the generic LinkedIn homepage.
