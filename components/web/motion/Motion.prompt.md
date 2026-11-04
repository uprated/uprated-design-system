Mount once per web page to set the motion level (strong / subtle / off); the runtime then reveals anything tagged with `data-anim`, counts `data-count`, and tilts `data-tilt`.

```jsx
<Motion level="strong" />
<h2 data-anim="lines"><span><span>Brand and</span></span><span><span style={{ fontWeight: 300 }}>performance.</span></span></h2>
<div data-anim="stagger">{items}</div>
<span data-count="63" data-prefix="+" data-suffix="%">+63%</span>
```

Attributes:
- `data-anim="up"`: fade and rise 56px, 900ms.
- `data-anim="lines"`: each child is a line and must wrap one inner element. Clips in from below with a slight skew, 1100ms, 140ms stagger.
- `data-anim="stagger"`: each child rises 70px, 90ms apart.
- `data-anim="wipe"`: wrap one image. Wipes up from the bottom while scaling down from 1.12, 1400ms.
- `data-count`: counts up on entry. `data-prefix` / `data-suffix` add symbols; write the final value as the element's text so it reads without JS.
- `data-tilt="1"` or `"-1"`: scroll-linked tilt and rise, for flanking images only.

Entrances run once. Nothing loops except the logo marquee, the brand strap and the rotating closing word.
