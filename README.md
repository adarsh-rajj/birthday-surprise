# A Little Universe Called Appu ✨

A romantic, story-style birthday website with an optional Netlify Function for secure Telegram delivery.

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.

## Personalise before publishing
- Replace `assets/photos/memory-1.jpg`, `memory-2.jpg`, `memory-3.jpg` with your own photos. Keep these exact filenames.
- Put a song you have permission to use at `assets/audio/your-song.mp3`.
- Edit the letter and memory captions in `index.html` so the words sound like you.
- Edit the quiz questions and secret message in `script.js`.
- Update the date in `script.js` if the birthday year changes. The current unlock moment is 19 December 2026, 00:00 India time (UTC+05:30).

## Publish with GitHub and Netlify
1. Push this project to a GitHub repository. The `.env` file is ignored and must not be committed.
2. In Netlify, choose **Add new site → Import an existing project**, connect GitHub, and select the repository.
3. Keep the build command empty and set the publish directory to `.`. The included `netlify.toml` configures the Netlify Function.
4. In the Netlify site dashboard, add `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` under **Site configuration → Environment variables**. Set them for the production deploy context.
5. Trigger a new deploy. The form submits to `/.netlify/functions/send-message` on the same Netlify site.

For local development, put your credentials in the ignored `.env` file and run `npx netlify-cli dev` from this folder. Open the local URL printed by the command; it serves both the site and the function.

Start a chat with your Telegram bot and press **Start** before testing. The note is sent to the configured Telegram chat only after the visitor presses **Send to Darshu**. Opening the site sends no Telegram notification. The page tells Appu that submitted notes go to Darshu’s Telegram. Never put credentials in `index.html`, `script.js`, or any committed file.

## Important notes
- This is a static front-end surprise, not secure access control. Someone technically curious can inspect the source or change their device clock.
- The page reveals itself when open after midnight or when refreshed. It cannot force-open a browser on someone's device.
- Browsers block autoplay in many cases. The visitor must tap the Music button to start audio.
- Anyone with the public link can view the photos, letter and files after publishing. Only use photos and music you're comfortable sharing.
- Use the local preview to test the reveal before publishing. For testing, temporarily set the date in `script.js` to a time in the past, then restore the real date before deployment.


## Personal-story version
The story timeline and birthday letter have been personalised using the memories you shared:
- Instagram story reply on 3 September at 7:48 PM
- The 13 September marriage-proposal joke
- "Tere Paas Main" and listening together on Discord
- Late-night conversations and "ja re Majnu"
- Your birthday phone call
- The quiet call when she fell asleep

The public-facing birthday letter focuses on gratitude and good wishes rather than private conflict or pressure. Please only share the website if she is comfortable receiving it; don't use it to get around a block or a request for no contact. Photos and the letter are public to anyone who has the link once hosted.
