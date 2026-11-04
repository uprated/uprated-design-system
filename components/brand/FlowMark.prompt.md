The flow graphic: the identity's looping hand-drawn line — always big, always taller than the frame, so both ends run off the top and bottom edges.

```jsx
<div style={{ position: 'relative', overflow: 'hidden', height: 1080 }}>
  <FlowMark path="a" side="right" bleed={0.3} />
</div>
```

It sizes itself from the parent's height (130% by default), so it can't be made small. `side` + `bleed` choose which edge it runs off horizontally. Two treatments only: `opacity={1}` playful, `opacity={0.3}` refined.

Never: show either end of the line, shrink it into a corner, clip or mask it into a shape, stretch it, place it behind the logo, or recolour it outside green / black / white.
