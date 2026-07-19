# microtoast

A tiny, zero-dependency, **accessible** toast / notification component. Screen-reader live regions, stacking, auto-dismiss with pause-on-hover, themeable with CSS variables, reduced-motion aware. No framework, no build step, ~2KB.

## Install

Copy `microtoast.js` and `microtoast.css` into your project, or:

```html
<link rel="stylesheet" href="microtoast.css">
<script src="microtoast.js"></script>
```

It also works as an ES/CommonJS module (`const microtoast = require('microtoast')`).

## Use

```js
microtoast('Saved!')
microtoast('Could not save', { type: 'error' })

// a sticky toast you dismiss yourself
const t = microtoast('Uploading…', { duration: 0 })
t.dismiss()
```

Open `index.html` for a live demo.

## Options

`microtoast(message, options?)` returns `{ dismiss, el }`.

| option | default | notes |
| --- | --- | --- |
| `type` | `'info'` | `'info'` · `'success'` · `'error'` · `'warn'` (sets the accent + live-region politeness) |
| `duration` | `4000` | ms before auto-dismiss; `0` = sticky |
| `dismissible` | `true` | show a close button |
| `position` | `'bottom-right'` | `'top-left'` · `'top-right'` · `'bottom-left'` · `'bottom-right'` |

## Accessibility

- New toasts are announced through an `aria-live` region — `polite` for info/success, `assertive` for error/warn so they interrupt.
- Auto-dismiss **pauses on hover and on focus**, so a toast can't vanish while it's being read or acted on.
- The close button is a real `<button>` with an `aria-label` and a visible focus ring.
- Honors `prefers-reduced-motion` (drops the slide, keeps a gentle fade).

## Theming

Everything is a CSS custom property on `.microtoast-region`:

```css
.microtoast-region {
  --mt-bg: #ffffff;
  --mt-fg: #1a1a1a;
  --mt-radius: 12px;
  --mt-info: #2563eb;
  --mt-success: #16a34a;
  --mt-error: #dc2626;
  --mt-warn: #d97706;
}
```

## License

MIT — do anything, no attribution required. Contributions welcome.
