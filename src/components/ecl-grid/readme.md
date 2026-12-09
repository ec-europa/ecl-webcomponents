# ecl-grid



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute     | Description                                                                  | Type               | Default     |
| ------------ | ------------- | ---------------------------------------------------------------------------- | ------------------ | ----------- |
| `breakpoint` | `breakpoint`  |                                                                              | `string`           | `undefined` |
| `columns`    | `columns`     | Supported formats:  columns="6"  columns='{   "s": 12,   "m": 6,   "l": 4 }' | `number \| string` | `12`        |
| `container`  | `container`   |                                                                              | `boolean`          | `false`     |
| `row`        | `row`         |                                                                              | `boolean`          | `false`     |
| `styleClass` | `style-class` |                                                                              | `string`           | `''`        |
| `theme`      | `theme`       |                                                                              | `string`           | `'ec'`      |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [ecl-animated-numbers](../ecl-animated-numbers)
 - [ecl-highlighted-search](../ecl-highlighted-search)
 - [ecl-mega-menu-item](../ecl-mega-menu)
 - [ecl-quiz](../ecl-quiz)
 - [ecl-splash-page](../ecl-splash-page)

### Graph
```mermaid
graph TD;
  ecl-animated-numbers --> ecl-grid
  ecl-highlighted-search --> ecl-grid
  ecl-mega-menu-item --> ecl-grid
  ecl-quiz --> ecl-grid
  ecl-splash-page --> ecl-grid
  style ecl-grid fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
