# ecl-popover-item



<!-- Auto Generated Below -->


## Properties

| Property         | Attribute         | Description | Type      | Default                                                        |
| ---------------- | ----------------- | ----------- | --------- | -------------------------------------------------------------- |
| `close`          | `close`           |             | `boolean` | `false`                                                        |
| `icon`           | `icon`            |             | `string`  | `undefined`                                                    |
| `indicator`      | `indicator`       |             | `boolean` | `false`                                                        |
| `indicatorValue` | `indicator-value` |             | `number`  | `undefined`                                                    |
| `itemId`         | `item-id`         |             | `string`  | `` `ecl-popover-${Math.random().toString(36).slice(2, 10)}` `` |
| `link`           | `link`            |             | `boolean` | `false`                                                        |
| `noScript`       | `no-script`       |             | `boolean` | `false`                                                        |
| `styleClass`     | `style-class`     |             | `string`  | `undefined`                                                    |
| `theme`          | `theme`           |             | `string`  | `undefined`                                                    |
| `toggleClass`    | `toggle-class`    |             | `string`  | `undefined`                                                    |
| `toggleLabel`    | `toggle-label`    |             | `string`  | `undefined`                                                    |


## Slots

| Slot | Description      |
| ---- | ---------------- |
|      | The default slot |


## Dependencies

### Used by

 - [ecl-description-list-definition](../ecl-description-list)

### Depends on

- [ecl-link](../ecl-link)
- [ecl-icon](../ecl-icon)
- [ecl-button](../ecl-button)

### Graph
```mermaid
graph TD;
  ecl-popover --> ecl-link
  ecl-popover --> ecl-icon
  ecl-popover --> ecl-button
  ecl-link --> ecl-icon
  ecl-link --> ecl-indicator
  ecl-button --> ecl-indicator
  ecl-description-list-definition --> ecl-popover
  style ecl-popover fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
