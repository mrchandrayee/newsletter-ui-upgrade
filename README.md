# Newsletter UI Upgrade

A responsive, runnable reconstruction of the newsletter signup UI in the supplied 14.7-second vertical video.

## Video content recreated

### Basic Newsletter UI
- Envelope icon in a light circular badge.
- Heading: **Subscribe to our Newsletter**
- Supporting copy: **Get the latest updates and news delivered straight to your inbox.**
- Email address field with placeholder **Enter your email address**.
- Purple **Subscribe** button.

### Premium Newsletter UI
- Envelope illustration and paper-plane accent.
- Badge: **Stay Updated**
- Heading: **Stay in the Loop**
- Supporting copy: **Subscribe to our newsletter and get the latest updates, tips & exclusive content.**
- Pill-shaped email input with envelope icon and purple gradient Subscribe button with arrow.
- Three benefit items:
  - **Weekly Updates** — Fresh content every week
  - **Exclusive Tips** — Only for our subscribers
  - **No Spam** — Unsubscribe anytime
- Purple/lavender accents, white card, soft shadow and rounded input.

### Code preview
- HTML and CSS panels are included, following the readable code fragments shown in the recording.

## Working interactions
- Both forms accept email addresses.
- Empty and malformed email addresses show inline validation.
- Valid-looking email displays the same confirmation toast shown in the video: **Thanks for subscribing! Check your inbox for confirmation.**
- Toast auto-dismisses after 4.5 seconds, can be closed with its close button, or dismissed with Escape.
- Responsive mobile and desktop styling.
- Reduced-motion preference supported.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000.

## Project structure
```text
newsletter-ui-upgrade/
├── index.html
├── css/styles.css
├── js/app.js
└── README.md
```

## Source fidelity and limitations
The visible screen text, headings, benefit labels, and confirmation toast were transcribed from the video. The HTML/CSS panels show partial code; the tiny source text is not fully legible, so the project is a complete runnable reconstruction of the displayed interface rather than a byte-for-byte extraction of the original source. The successful submit interaction is a front-end demo only: it validates the email format and shows a confirmation toast, but does not send/store an email or connect to a newsletter provider or backend.
