# PSM I Practice Exam (Angular)

Practice app for the Professional Scrum Master I assessment, in the look of the e-book «Professional Scrum Master I».

- 368 questions: 262 situation questions written for this app (single choice, multiple answer, true/false) – including questions on the topics of the Scrum.org learning series and the Scrum Master learning path and its PDFs – and 106 term questions generated from the refresher of the book series; each run draws 80 (or 20/40)
- «Scrum at a glance» on the start page: the Scrum framework and the Scrum Values as figures
- Grouped by the 13 focus areas of the Scrum.org result email (Empiricism … Stakeholders & Customers)
- Focus-area practice: tick the areas to practise, or press «My weak areas» – the app sums up your results per area over all finished exams on the device
- 60-minute timer, bookmarks, free navigation, review list, result by focus area, 85 % pass mark
- Default: the correct answer and an explanation appear right after each question; switch it off on the start page for a realistic exam

## Open in WebStorm

*File → Open…* and choose this folder. WebStorm offers `npm install` (or run it once in the terminal). The project contains three run configurations:

- **Start (ng serve)** – development server on http://localhost:4200 with live reload
- **Angular Application** – debugs the running app in the browser (start «Start (ng serve)» first, then this one with *Debug*)
- **Build** – production build with relative base href into `dist/psm1-exam/browser/`

## Run from the terminal

```bash
npm install
npx ng serve --open
```

Build for a static web server: `npx ng build --base-href ./` – the result is in `dist/psm1-exam/browser/`
(open it through a web server, not via file://).

Questions: `src/app/questions.ts`. Independent practice app, not affiliated with Scrum.org.

## Online

Every push to `main` builds the app and deploys it to GitHub Pages (workflow `.github/workflows/deploy.yml`):
https://bojanantonovic.github.io/psm1-exam/

## License

The explanations in `src/app/questions.ts` are adapted from «The Scrum Guide» (2020) by Ken Schwaber and Jeff Sutherland,
licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). That file is therefore licensed under CC BY-SA 4.0 as well.
The questions themselves were written for this app; they are not questions from the Scrum.org assessment.
