# ACCESS EXAM

Accessible online examination prototype for blind and visually impaired students. This first version is a frontend only. There is no server and no AI.

Students can sign in with any practice ID, read the instructions, answer five sample multiple-choice questions, move between questions without losing answers, review those answers, and submit. If the 15-minute timer reaches zero, the exam submits automatically.

Answers are stored in `sessionStorage` for the current tab. The password is not stored. Closing the tab clears the attempt. The light or dark background choice is stored in `localStorage` on this device.

## Run the application

From this folder:

```powershell
npm install
npm run dev
```

Open the address Vite prints, usually [http://localhost:5173](http://localhost:5173).

Other commands:

```powershell
npm run build
npm run preview
npm run lint
```

`npm run build` typechecks the project and writes a production bundle to `dist`.

## Try the exam

1. On the sign-in page, enter a practice student ID such as `STU1024` and any password of at least 4 characters.
2. Read the instructions and select **Begin exam**.
3. Answer the questions. Use **Previous question**, **Next question**, or a question number. Each choice is saved immediately.
4. Select **Review all answers**, confirm, and select **Submit exam**.
5. The confirmation page shows what was submitted on this device.

Use **Hear time remaining** to check the clock. The clock does not announce every second. A warning is announced below 5 minutes and again below 1 minute.

## Project layout

- `src/pages` — sign in, instructions, exam, review, and confirmation
- `src/components` — page shell, timer, and background switch
- `src/exam` — attempt state, session storage, and time formatting
- `src/data/exam.ts` — the sample paper
- `src/index.css` — all visual styling

## Accessibility notes

- One `h1` per page. Moving to another question or page moves focus to that heading.
- Every control has a visible text label. Inputs describe errors with `aria-invalid` and `aria-describedby`.
- Options are native radio buttons inside a `fieldset` and `legend`.
- Focus is a thick outline, including in Windows high contrast mode (`forced-colors`).
- Selected answers use a bar and bold text as well as the checked radio, so state is not shown by color alone.
- There are no decorative animations.

This is not a graded exam and it does not sign in to a real student account.
