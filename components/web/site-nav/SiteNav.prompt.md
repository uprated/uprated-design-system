The live site's sticky nav: black bar, Services mega menu that inverts the bar to white, green "Let's chat" button, and a black mobile panel under 1000px.

```jsx
<SiteNav current="Shopify & E-Commerce" logoLight="../web-assets/logo-white.png" logoDark="../web-assets/logo-black.png" />
```

- The bar only inverts while the mega menu is open (hover on Services or click), not on plain hover.
- The default `groups` are the live sitemap. Mark the current page with `current`.
- No numbers in the mega menu, no bottom border.
