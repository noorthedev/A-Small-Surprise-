# A Small Surprise 🎂

An interactive birthday surprise web page, built with plain HTML, CSS and JavaScript (no frameworks, no build step).

Open it on a phone and play through the scenes:

1. **Open**: a small welcome screen
2. **Balloons**: pop them all
3. **Cake**: blow out the candles, with confetti
4. **Photo reveal**: tap through the photos
5. **Our Best Moments**: a stack of polaroids you can flick through
6. **Envelope**: open it to read a personal letter
7. **One more thing**: an "I Love You" heart pattern and Happy Birthday text art

A soft "Happy Birthday" tune plays after you press **Open** (it is made with the Web Audio API, so there are no audio files). The sound button in the top-right corner turns it on or off.

## Project structure

```
index.html   page structure (all scenes)
style.css    design, colors, animations
script.js    scene logic, balloons, cake, confetti, music, letter
images/      photos used in the reveal and polaroid scenes
```

## Run it

Download or clone the project, then open `index.html` in a browser. Or use the **Live Server** extension in VS Code and click **Go Live**.

## Make it yours

Open `script.js` and edit the `DEFAULTS` block at the top:

```js
var DEFAULTS = {
  name: "Ather",         // birthday person
  from: "Noor",     // who the letter is from
  msg: "Line one\nLine two",  // letter text, one line per paragraph
  photos: ["images/photo1.jpg", "images/photo2.jpg"]  // up to 5 photos
};
```

Replace the files in `images/` with your own photos (keep the same names, or update the paths above).

## Notes

- Works best in Chrome or Safari on a phone. Open it in a normal browser rather than inside another app's built-in browser.
- The handwriting font (Caveat) loads from Google Fonts, so an internet connection is needed for the exact look.
- Music starts only after a tap, because browsers block sound until the user interacts.

## Tech

HTML5, CSS3 (animations, clip-path, 3D transforms), vanilla JavaScript, Canvas (confetti), Web Audio API.
