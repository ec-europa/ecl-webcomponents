# ecl-slider-pager



<!-- Auto Generated Below -->


## Properties

| Property                | Attribute                 | Description | Type      | Default          |
| ----------------------- | ------------------------- | ----------- | --------- | ---------------- |
| `dotExtraClasses`       | `dot-extra-classes`       |             | `string`  | `''`             |
| `dots`                  | `dots`                    |             | `boolean` | `false`          |
| `dotsExtraClasses`      | `dots-extra-classes`      |             | `string`  | `''`             |
| `hideLabel`             | `hide-label`              |             | `boolean` | `false`          |
| `nextExtraAttributes`   | `next-extra-attributes`   |             | `string`  | `''`             |
| `nextExtraClasses`      | `next-extra-classes`      |             | `string`  | `''`             |
| `noScript`              | `no-script`               |             | `boolean` | `false`          |
| `pauseExtraAttributes`  | `pause-extra-attributes`  |             | `string`  | `''`             |
| `pauseExtraClasses`     | `pause-extra-classes`     |             | `string`  | `''`             |
| `pauseIcon`             | `pause-icon`              |             | `string`  | `'pause-filled'` |
| `playExtraAttributes`   | `play-extra-attributes`   |             | `string`  | `''`             |
| `playExtraClasses`      | `play-extra-classes`      |             | `string`  | `''`             |
| `playIcon`              | `play-icon`               |             | `string`  | `'play-filled'`  |
| `playPause`             | `play-pause`              |             | `boolean` | `false`          |
| `prevExtraAttributes`   | `prev-extra-attributes`   |             | `string`  | `''`             |
| `prevExtraClasses`      | `prev-extra-classes`      |             | `string`  | `''`             |
| `size`                  | `size`                    |             | `string`  | `'s'`            |
| `srNext`                | `sr-next`                 |             | `string`  | `''`             |
| `srPause`               | `sr-pause`                |             | `string`  | `''`             |
| `srPlay`                | `sr-play`                 |             | `string`  | `''`             |
| `srPrev`                | `sr-prev`                 |             | `string`  | `''`             |
| `styleClass`            | `style-class`             |             | `string`  | `''`             |
| `templateDataAttribute` | `template-data-attribute` |             | `string`  | `''`             |
| `theme`                 | `theme`                   |             | `string`  | `undefined`      |


## Dependencies

### Used by

 - [ecl-carousel](../ecl-carousel)
 - [ecl-gallery](../ecl-gallery)
 - [ecl-quiz](../ecl-quiz)
 - [ecl-story-card](../ecl-story-card)
 - [ecl-tabs](../ecl-tabs)

### Depends on

- [ecl-button](../ecl-button)
- [ecl-icon](../ecl-icon)

### Graph
```mermaid
graph TD;
  ecl-slider-pager --> ecl-button
  ecl-slider-pager --> ecl-icon
  ecl-button --> ecl-indicator
  ecl-carousel --> ecl-slider-pager
  ecl-gallery --> ecl-slider-pager
  ecl-quiz --> ecl-slider-pager
  ecl-story-card --> ecl-slider-pager
  ecl-tabs --> ecl-slider-pager
  style ecl-slider-pager fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
