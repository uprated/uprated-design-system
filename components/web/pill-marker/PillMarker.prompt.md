The 44×10 accent pill used as the brand's only divider and arrow: breadcrumb separators, step markers, link arrows, rule centres.

```jsx
<PillMarker color="var(--up-green)" />
<div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
  <span style={{ flex: 1, height: 1, background: '#DDD' }} /><PillMarker color="var(--up-sapphire)" /><span style={{ flex: 1, height: 1, background: '#DDD' }} />
</div>
```

Add `className="upw-arrow"` inside a link to get the 6px hover nudge. Don't replace it with an icon or a unicode arrow.
