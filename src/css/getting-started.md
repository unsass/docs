---
title: "@unsass/css: CSS declarations and custom properties"
description: "Get started with @unsass/css: Sass mixins for CSS declarations and selectors, with first-class custom-property support."
---

# CSS

`@unsass/css` is a Sass toolkit for emitting CSS declarations and selectors consistently — with built-in support for
defining and consuming CSS custom properties.

Its `@unsass/css/custom-properties` module builds custom-property references, so the same `declaration()` mixin can
define a variable or read it back as `var()`.

> Repository: [github.com/unsass/css](https://github.com/unsass/css)

## Install

<!-- @install css -->

## Basic usage

::: code-group

```scss [SCSS]
@use "@unsass/css";

.foo {
    @include css.declaration(color, darkcyan);
}
```

```css [CSS]
.foo {
    color: darkcyan;
}
```

:::

## Next steps

- [Custom Properties](/css/configuration) — work with CSS custom properties.
- [Functions](/css/functions) and [Mixins](/css/mixins) — the full API.
- [Best Practices](/css/best-practices) — when to reach for each mixin.
