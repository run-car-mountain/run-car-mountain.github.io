# Visual identity

The site takes its visual cues from the title cards and painted backgrounds of late-1980s and 1990s Japanese science-fiction animation. The CV terminal is the color and material reference for new artwork. The homepage pairs a typographic title card with an operator’s view of a rooftop data pipeline. Collection pages use actual counts, publication dates and rules to establish scale on the paper.

## Type, ink and paper

- Set the name above the painting in two voices. JAN is slanted condensed vermilion type. RÖDER is an upright ink serif. Give the umlaut room above its cap height.
- Use Barlow Condensed for short labels, Space Grotesk for reading, IBM Plex Mono for metadata, and the Bodoni 72 / Didot / Times New Roman serif stack for title cards. Reserve tight tracking for large single words. Multiword headlines need visible word spaces.
- Set the primary navigation into one charcoal rail with ivory key faces, mint hover and a persistent vermilion key for the current section. Use an inset dashed outline for keyboard focus.
- On a text-only article, anchor the opening with an ink title card, a short dated colophon and a contents margin. The book index opens like facing pages, and the bibliography uses publication years as marginal headings.
- Set dark ink `#17201f` on warm paper `#f4f1e8`. Vermilion `#b73222` connects the printed titles and current-section markers to the painted machinery. Teal `#185e55` identifies links. In the paintings, use luminous mint for screen traces, working indicator lamps and translucent data packets.
- Keep text on opaque surfaces. Use fine rules to align records and generous space around long-form writing. In the directory, a persistent vermilion bar and tinted row identify the current category. Hover underlines the category label in teal.

## Illustration prompt keywords

Use the built-in ImageGen tool with the CV painting as the style reference. Common prompt vocabulary includes *hand-painted theatrical animation background, opaque poster color on paper, deliberate ink contours, broad cast shadows, chipped vermilion enamel, dusty petrol-teal steel, cool daylight through wired glass, pale concrete in atmospheric perspective*. Concentrate scratches on corners and working parts. Keep large areas of paint quiet enough for the silhouette to read at thumbnail size.

### Packet vortex

**Reusable ImageGen prompt.** Use the Open Frequency radio illustration as the reference for ink weight, chipped vermilion enamel, warm ivory keys and cool daylight. Paint a 2.6:1 panorama from a standing operator’s viewpoint. Put a petrol-teal CRT and keyboard within reach on the left. Fill the curved glass with a green phosphor terminal. Set a compact packet log in monospaced type on the left, with a bright block cursor. On the right, vary the length and brightness of narrow columns of falling glyphs. Let daylight reflections show through the upper edge of the glass. Through the open window, show a lift drawing individual translucent mint packets from a cylindrical storage tank. Follow the packets along a clear guide to a red articulated gripper that fits a notched piece into a block. At the far right, rotate successive blocks into the depth of a tilted induction ring. Keep daylight between the machines so that the distant city and its skybridge remain visible.

### Reference desk

**Reusable prompt.** Paint one continuous 3:1 still life at desk height in the CV terminal room. An open vermilion drawer of indexed magnetic cartridges fills the left third. Worn teal technical hardbacks and an open foldout schematic fill the middle. An off-white scientific chart recorder feeds a strip of plotted paper on the right. Raking daylight enters through wired glass. Use opaque gouache, confident ink edges, chipped enamel and a hazy metropolitan background. Keep each object near the horizontal centerline of its own third and leave the surfaces free of legible lettering.

The homepage aligns three links over adjacent crops of this painting. The link directory repeats the drawer in its opening spread. Books and Publications open with typographic section titles and live counts. If replacing the image, preserve those positions and test each crop separately.

### CV archive terminal

Use a wide shot at desk height. Show a scuffed vermilion enclosure, curved CRT glass, a wired-glass window and hazy towers. On screen, draw a schematic head and shoulders with a low-poly triangular wireframe, glowing mint vertices, an incomplete registration ring and restrained CRT bloom. Keep the portrait legible in a 3:1 crop.

## Project files

- `assets/css/extended/custom.css` defines the color, spacing and type tokens.
- `assets/css/extended/home.css` and `layouts/index.html` compose the cover and illustrated reference desk.
- `assets/css/extended/section-art.css` crops the desk detail for the link directory.
- `assets/images/packet-trace.webp`, `static/illustrations/reference-desk.webp` and `content/about/images/cv-archive.webp` hold the three main paintings.
