# Glow & Aura

Glow & Aura is a fictional luxury perfume house. The site uses HTML, CSS and vanilla JavaScript.

Open `index.html` with a local web server such as VS Code Live Server
(right-click `index.html` → **Open with Live Server**).

## Site structure

`index.html` is the one-page site. Its **About** link goes to Our Story and **Contact** goes to the email and phone links in the footer.

The header and footer are in `index.html`. The page loads one stylesheet, `css/style.css`, and one JavaScript file, `js/script.js`. Keep the `css`, `js`, and `images` folder paths when uploading.

## Colour theme: "soft dark"

The colours live as variables at the top of `css/style.css`. They are the original
plum / burgundy / copper / gold / ivory shades, softened: the near-black background is now a
warm espresso-plum (`#1e1418`). Every text colour has at least 6:1 contrast with its background.

## Light and dark sections

The hero, the collection, the call to action and the footer are dark. Other sections use the light
version of the same palette (warm ivory and blush) by adding `class="light"`: the colour variables are
redefined inside that section, so every rule switches automatically. To make it feel like one design rather than two, soft colour **bridges**
(`<div class="bridge to-light">` and `to-dark`) fade between dark and light through dusky rose, the dark
sections share the same soft glow, and every section has the same slowly drifting dot pattern
(copper dots on light, gold dots on dark).

## Animation and 3D

- The hero text rises in line by line and the bottle photo slowly zooms in and out.
- Headings, cards and footer columns rise into view as you scroll (scroll reveal).
- Fragrance, scent-family and review cards, the story photo and the hero photo tilt in 3D toward the mouse.
- The collection row curves like a 3D carousel as you scroll it sideways.
- Everything is switched off for visitors who turn on "reduce motion" in their system settings.

## Forms

- The **contact form** checks every field with JavaScript (empty fields, email format, a message of at
  least 10 characters), shows a message under any field that needs fixing, and shows a thank-you
  message when everything is valid.
- The **newsletter** form checks the email address.
- Both forms save demo entries in the current browser only. They do not send email or subscribe
  anyone to a mailing list.

## Data and images

The fragrance names, prices (30, 50 and 100 ml, in Indian rupees) and notes are sample catalog data.

The site uses generated fragrance portraits and ingredient photography, plus a selection of stock photos.
The site photos are stored as JPEGs. See `images/CREDITS.md` for the stock photo credits.
