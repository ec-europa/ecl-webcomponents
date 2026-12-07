import { randomizedLink } from "../../utils/randomizedLink"; 
import iconsAll from '@ecl/resources-icons/list-phosphor.json';

iconsAll.unshift('none');

const getArgs = () => {
  return {
    variant: '',
    path: randomizedLink('/example.html'),
    external: false,
    inverted: false,
    branded: false,
    label: 'An ECL link',
    icon: 'none',
    iconPosition: 'after',
    iconRotate: '',
    iconFlip: '',
    hideLabel: false,
    indicator: false,
    indicatorValue: 2,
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
      type: { name: 'select' },
      options: ['standalone', 'primary', 'primary-highlight', 'primary-neutral', 'secondary', 'secondary-inverted'],
      description: "Link variant"
    },
    label: {
      type: { name: 'string' },
      description: "Link label"
    },
    external: {
      type: { name: 'boolean' },
      description: "When the link is external"
    },
    inverted: {
      type: { name: 'boolean' },
      description: 'Inverted link',
    },
    branded: {
      type: { name: 'boolean' },
      description: 'Branded link',
    },
    path: {
      name: 'path',
      type: { name: 'string' },
      description: 'Path or Url to link to',
    },
    icon: {
      name: 'icon',
      type: { name: 'select' },
      options: iconsAll,
      description: "Add an icon",
      if: { arg: 'external', truthy: false },
    },
    iconPosition: {
      name: 'icon position',
      type: { name: 'select' },
      options: ['before', 'after'],
      description: 'Before or after the link label',
      if: { arg: 'icon', truthy: true },
    },
    iconRotate: {
      name: 'icon rotate',
      type: { name: 'select' },
      description: 'Link icon rotate',
      options: [
        '90',
        '180',
        '270',
      ],
      if: { arg: 'icon', truthy: true },
    },
    iconFlip: {
      name: 'icon flip',
      type: { name: 'select' },
      description: 'Link icon flip',
      options: [
        'horizontal',
        'vertical',
      ],
      if: { arg: 'icon', truthy: true },
    },
    hideLabel: {
      name: 'hide-label',
      type: { name: 'boolean' },
      description: 'hide-label',
      if: { arg: 'icon', neq: undefined },
    },
    indicator: {
      name: 'indicator',
      type: { name: 'boolean' },
      description: 'Show an indicator (only visible when label is hidden and icon exists)',
      if: { arg: 'icon', neq: 'none' },
    },
    indicatorValue: {
      name: 'indicator-value',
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
  title: 'Components/Navigation/link',
};

const Template = (args) => {
  const link = `
    <ecl-link
      variant="${args.variant}"
      path="${args.path}"
      inverted="${args.inverted}"
      external="${args.external}"
      branded="${args.branded}"
      aria-label="Accessibility enhancer"
      ${args.hideLabel ? 'hide-label' : ''}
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
        family="phosphor"
        rotate="${args.iconRotate}"
        flip="${args.iconFlip}"
      >
      </ecl-icon>` : '' }
        ${args.label}
    ${args.icon && args.iconPosition === 'after' ?
      `<ecl-icon 
        slot="icon-after"
        icon="${args.icon}"
        family="phosphor"
        rotate="${args.iconRotate}"
        flip="${args.iconFlip}"
      >
      </ecl-icon>` : '' }
    </ecl-link>`;

  if (args.inverted || args.variant === 'secondary-inverted') {
    return `<div style="padding: var(--s-s); background: var(--cm-surface-brand, var(--ecl-color-dark))">${link}</div>`;
  }

  return link;
}

export const Link = Template.bind({});
Link.storyName = 'default';
Link.args = getArgs();
Link.argTypes = getArgTypes();
