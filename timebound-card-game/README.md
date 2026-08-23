# Timebound — playable prototype

Timebound is a local, zero-dependency browser prototype in which the same real-time countdown is life, card-playing resource, and thinking time.

After every successfully played card, that player enters a compounding Recovery period. At the default five-second step, successive cards in one turn trigger 5, 10, 15, 20, then 25 seconds of Recovery. Cards cannot be played during Recovery, but the active clock continues running and units may still attack. Ending the turn cancels the remaining Recovery and the next turn starts back at five seconds.

Unit damage is temporary within a turn. Combat and tactic damage accumulate normally and destroy units at zero health, but every surviving unit on both battlefields returns to full health when the active player ends their turn.

Direct clock attacks deal three seconds per Attack by default. Raider gains a three-second direct-hit bonus while behind on Time, Iron Guard can reduce active Recovery after surviving combat once per turn, and War Beast disrupts the opponent's next Recovery by two seconds.

Time is finite: there is no universal action that restores it. Ending a turn immediately stops the active clock and passes play, but grants no compensation.

War Beast costs 28 seconds and requires one friendly Tribute. Titan costs 40 seconds and requires two. Tributed units go to their controller's discard pile without counting as enemy kills. Each 27-card deck contains three Soldiers, one Titan, two copies of every other original card, and one copy of each Project.

Projects occupy a dedicated slot and build only while their controller's active clock runs. Emergency Barricade builds in 8 seconds, Reinforcements in 18 seconds, and Doomsday Device in 40 seconds. Project plays pay their printed cost and trigger normal Recovery; completion is automatic.

## Run it

The simplest option is to open `index.html` directly in a modern browser.

For the most reliable clipboard/export behavior, serve the folder locally:

```powershell
cd path\to\timebound-card-game
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Controls

- Click a card to play it. Targeted tactics then highlight legal targets.
- Click a ready friendly unit, then an enemy unit or the highlighted enemy clock to attack.
- Click the selected card/unit again, or press Escape, to cancel a selection.
- Click **End Turn** to hand the running clock to the computer.
- Click **Pause** (or press Escape with nothing selected) to freeze both clocks and hide the board.
- Losing browser focus pauses automatically; returning does not auto-resume.

## Easy balance controls

The setup screen exposes starting clock, AI think speed, seconds of direct time damage per Attack, Recovery step (3/5/7 seconds), and seed. The selected step compounds for each successful card within a turn. Printed card values are all in `cards.js`. AI scoring and delays are in `app.js`; core constants and rules are in `engine.js`.

## Notes

- Both decks use the same seeded 27-card composition: the original counts remain unchanged, plus one copy of each Project.
- The debug panel includes the seed, chronological log, copy action, and full JSON export.
- The AI is heuristic and intentionally varied, not a search-based perfect player.
- The prototype has no audio and uses short CSS feedback rather than elaborate animations.

## Deploying to Netlify

This is a plain static HTML/CSS/JavaScript project. It has no dependencies, backend, secrets, package installation, or production build step.

Netlify settings:

- **Build command:** leave blank
- **Publish directory:** `.`
- **Base directory:** the `timebound-card-game` folder if it is inside a larger repository

### Option A — Netlify drag and drop

1. Open [Netlify Drop](https://app.netlify.com/drop) and sign in.
2. Drag the entire `timebound-card-game` folder onto the page. Upload the folder containing `index.html`, not its parent `outputs` folder.
3. Wait for deployment to finish.
4. Open the generated `*.netlify.app` address and use **Domain management** if you want to rename it.

This is the easiest deployment method for this project because no build is required.

### Option B — Connect a GitHub repository

1. Put the contents of `timebound-card-game` in a GitHub repository and push it.
2. In Netlify, choose **Add new project → Import an existing project**.
3. Select GitHub, authorize access, and choose the repository.
4. If the game folder is the repository root, leave **Base directory** blank. If it is nested, set Base directory to its repository-relative path.
5. Leave **Build command** blank.
6. Set **Publish directory** to `.`.
7. Select **Deploy**. Netlify will use the included `netlify.toml` and provide a public URL.

There is no client-side router, so no SPA redirect rule is needed. All runtime assets use deployment-safe relative paths.

# Publishing on GitHub Pages

This project needs no build command or generated output folder. GitHub Pages can publish the repository root directly. The included `.nojekyll` file tells GitHub to serve the static files as-is, and all scripts and styles use relative paths that also work at `https://USERNAME.github.io/REPOSITORY/`.

## Step 1 — Create GitHub Repository

1. Sign in to GitHub and choose **New repository**.
2. Enter a repository name, choose **Public**, and create it without adding starter files.
3. Open a terminal in the folder containing this README and run:

```powershell
git init
git add .
git commit -m "Initial playable prototype"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_REPOSITORY_URL` with the URL GitHub shows under **Quick setup**, such as the HTTPS URL for your own repository. If Git asks you to identify yourself, follow its instructions to set your name and email, then run the commit again.

## Step 2 — Enable GitHub Pages

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose the `main` branch and the `/(root)` folder, then select **Save**.

GitHub Actions is intentionally not used: this is already a complete static site, so direct branch publishing is the simplest reliable deployment method.

## Step 3 — Wait for Deployment

Deployment status appears in the repository’s **Actions** tab and on **Settings → Pages**. Wait until GitHub reports that the site has been deployed.

## Step 4 — Find Public URL

GitHub displays the public address on **Settings → Pages**. Its usual format is:

```text
https://USERNAME.github.io/REPOSITORY/
```

Open that address to play and send the same link to friends. No account, backend, API key, login, paid hosting, custom domain, or special refresh configuration is required.
