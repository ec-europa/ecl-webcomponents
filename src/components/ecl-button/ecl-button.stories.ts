
import iconsAll from '@ecl/resources-icons/list-phosphor.json';

iconsAll.unshift('none');

const getArgs = () => {
  return {
    label: 'Button label',
    type: 'button',
    variant: 'primary',
    size: 'l',
    buttonStyle: '',
    icon: '',
    iconPosition: 'after',
    iconRotate: '',
    iconFlip: '',
    hideLabel: false,
    indicator: false,
    disabled: false,
    indicatorValue: 3,
    indicatorLabel: '',
    indicatorPosition: '',
    indicatorVariant: '',
    indicatorShape: '',
  };
};

const getArgTypes = () => {
  return {
    color_mode: { table: { disable: true } },
    variant: {
      name: 'button variant',
      type: { name: 'select' },
      options: ['primary', 'secondary', 'tertiary'],
      control: {
        labels: {
          primary: 'Primary',
          secondary: 'Secondary',
          tertiary: 'Tertiary',
        },
      },
      description: "Button variant"
    },
    buttonStyle: {
      name: 'button style',
      type: { name: 'select' },
      options: ['highlight', 'neutral', 'inverted'],
    },
    size: {
      type: { name: 'select' },
      options: ['s', 'm', 'l'],
      control: {
        labels: {
          s: 'small',
          m: 'medium',
          l: 'large',
        },
      },
      mapping: {
        small: 's',
        medium: 'm',
        large: 'l',
      },
    },
    disabled: {
      name: 'disabled',
      type: { name: 'boolean' },
      description: 'Disables the button',
    },
    type: {
      name: 'button type',
      type: { name: 'select' },
      options: ['button', 'submit', 'reset'],
      description: "Button type"
    },
    label: {
      name: 'button label',
      type: { name: 'string'},
      description: 'The text in the button',
    },
    hideLabel: {
      name: 'Icon only',
      type: { name: 'boolean'},
      description: 'Hides the label (not for screen-readers)',
      if: { arg: 'icon', truthy: true },
    },
    icon: {
      name: 'icon',
      type: { name: 'select' },
      options: iconsAll,
      description: "Add an icon",
    },
    iconPosition: {
      name: 'icon position',
      type: { name: 'select' },
      options: ['before', 'after'],
      description: 'Before or after the button label',
      if: { arg: 'icon', truthy: true },
    },
    iconRotate: {
      name: 'rotate',
      type: { name: 'select' },
      description: 'Button icon transform',
      options: [
        '90',
        '180',
        '270',
      ],
      if: { arg: 'icon', truthy: true },
    },
    iconFlip: {
      name: 'flip',
      control: { type: 'select' },
      options: [
        'horizontal',
        'vertical',
      ],
      if: { arg: 'icon', truthy: true },
    },
    indicator: {
      name: 'indicator',
      type: { name: 'boolean' },
      description: 'Show an indicator (only visible when label is hidden and icon exists)',
      if: { arg: 'icon', truthy: true },
    },
    indicatorValue: {
      name: 'indicator value',
      type: { name: 'number' },
      description: 'Value of the indicator (only visible when showIndicator is true)',
      if: { arg: 'indicator', truthy: true },
    },
    indicatorLabel: {
      name: 'indicator-label',
      type: { name: 'string' },
      if: { arg: 'indicator'},
    },
    indicatorPosition: {
      name: 'indicator-position',
      type: { name: 'string' },
      description:
        "⚠️ When the label is visible use left or standalone if the icon is before and right or standalone if it's after",
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
        category: 'Indicator',
      },
      control: {
        type: 'select',
        labels: {
          '': 'right',
          left: 'left',
          standalone: 'standalone',
        },
      },
      options: ['', 'left', 'standalone'],
      mapping: {
        default: 'right',
        left: 'left',
        standalone: 'standalone',
      },
      if: { arg: 'indicator', eq: true },
    },
    indicatorVariant: {
      name: 'indicator variant',
      type: { name: 'string' },
      description: 'Indicator variant',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
        category: 'Indicator',
      },
      control: {
        type: 'select',
        labels: {
          '': 'default',
          success: 'success',
          info: 'info',
          warning: 'warning',
        },
      },
      options: ['', 'success', 'info', 'warning'],
      mapping: {
        default: '',
        success: 'success',
        warning: 'warning',
        info: 'info',
      },
      if: { arg: 'indicator', eq: true },
    },
    indicatorShape: {
      name: 'indicator shape',
      type: { name: 'string' },
      description: 'Indicator shape',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '' },
        category: 'Indicator',
      },
      control: {
        type: 'select',
        labels: {
          '': 'circle',
          oval: 'oval',
        },
      },
      options: ['', 'oval'],
      mapping: {
        circle: '',
        oval: 'oval',
      },
      if: { arg: 'indicator', eq: true },
    },
  };
};

export default {
  title: 'Components/button',
};

const Template = (args) => {
  const buttonHtml = `<ecl-button
    type="${args.type}"
    variant="${args.variant}"
    ${args.disabled ? 'disabled' : ''}
    hide-label="${!!args.hideLabel}"
    button-style="${args.buttonStyle}"
    size="${args.size}"
    ${args.indicator && args.icon !== 'none' ? 
      `indicator
       indicator-value="${args.indicatorValue}"
       indicator-label="${args.indicatorLabel}"
       indicator-position="${args.indicatorPosition}"
       indicator-variant="${args.indicatorVariant}"
       indicator-shape="${args.indicatorShape}"` : ''
    }
  >
    ${args.icon && args.iconPosition === 'before' ?
      `<ecl-icon 
        slot="icon-before"
        icon="${args.icon}"
        rotate="${args.iconRotate}"
        flip="${args.iconFlip}"
        family="phosphor"
      ></ecl-icon>` : ''}
    ${args.label}
    ${args.icon && args.iconPosition === 'after' ?
      `<ecl-icon 
        slot="icon-after"
        icon="${args.icon}"
        rotate="${args.iconRotate}"
        flip="${args.iconFlip}"
        family="phosphor"
      ></ecl-icon>` : ''}
  </ecl-button>`;

  if (args.buttonStyle === 'inverted') {
    return `<div style="background-color: var(--cm-surface-brand); padding: 1rem; display: inline-block;">${buttonHtml}</div>`;
  }

  return buttonHtml;
}

export const Button = Template.bind({});
Button.storyName = 'default';
Button.args = getArgs();
Button.argTypes = getArgTypes();
