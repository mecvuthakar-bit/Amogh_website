# Still Us — MERN Relationship Website

A private, mobile-friendly reconciliation website built with React, Express, Node.js, and MongoDB. It deliberately does **not** include a relationship timeline.

## Included

- Password gate at the beginning
- Cinematic opening envelope after the correct password
- Heartfelt apology letter
- Memory vault (editable cards, not a timeline)
- Things I appreciate about her
- Interactive promise garden
- Honest response form with “I need time”, “Let’s talk”, and custom reply options
- Optional next-meet planner
- MongoDB storage
- Password-protected private replies page
- Responsive design, floating hearts, soft animations, and music toggle
- No Tailwind CSS

## Requirements

- Node.js 20.19+ recommended
- MongoDB running locally, or a MongoDB Atlas URI

## Setup

1. Open this project folder in VS Code.
2. Create the backend environment file:

```powershell
Copy-Item backend/.env.example backend/.env
```

3. Edit `backend/.env` and set a strong `ADMIN_KEY`.
4. Install everything:

```powershell
npm run install:all
```

5. Start frontend and backend together:

```powershell
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## Customize the website

Edit:

```text
frontend/src/data/siteContent.js
```

Replace the names, opening password, letter, promises, reasons, and memory-card text. The default website password is `15092024` and is stored as `sitePassword`.

### Add photos

Place photos inside:

```text
frontend/public/photos/
```

Then change each memory card's `image` value in `siteContent.js`, for example:

```js
image: "/photos/coffee-date.jpg"
```

### Add your song

Place an MP3 at:

```text
frontend/public/our-song.mp3
```

The music button will play it. Browsers generally require the visitor to tap the button before audio starts.

## View her response privately

Open:

```text
http://localhost:5173/private-replies
```

Enter the same `ADMIN_KEY` configured in `backend/.env`.

## Deployment notes

- Frontend: Vercel or Netlify
- Backend: Render, Railway, or another Node.js host
- Database: MongoDB Atlas
- Set `FRONTEND_URL` on the backend to the deployed frontend URL.
- Set `VITE_API_URL` on the frontend to the deployed backend URL.

### Change the opening password

The easiest method is to edit:

```text
frontend/src/data/siteContent.js
```

Change:

```js
sitePassword: "15092024"
```

You can also create `frontend/.env` and set `VITE_SITE_PASSWORD`. This opening gate is intended for a romantic/private experience, not high-security authentication, because frontend values are visible in a built website.


## Romantic music

A soft original romantic instrumental is already included at:

```text
frontend/public/our-song.mp3
```

It begins when the envelope is opened, which also avoids normal browser autoplay blocking. The floating music button can pause or resume it. To use a personal song, replace that MP3 while keeping the same filename.

## Included personal photos

The four supplied photos are already added to the Memory Vault under:

`frontend/public/photos/`

Captions and image positioning can be changed in:

`frontend/src/data/siteContent.js`
