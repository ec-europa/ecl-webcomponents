import { Component, h, Prop, Element, Fragment } from '@stencil/core';

@Component({
  tag: 'ecl-link',
  styleUrls: {
    ec: './build/styles/ecl-link-ec.css',
    eu: './build/styles/ecl-link-eu.css',
  },
  shadow: false,
  scoped: true,
})

export class EclLink {
  @Element() el: HTMLElement;
  @Prop({ mutable: true }) theme: string;
  @Prop() path: string;
  @Prop() styleClass: string;
  @Prop() elId: string;
  @Prop() inverted: boolean = false;
  @Prop() variant: string = '';
  @Prop() titleAttr: string;
  @Prop() branded: boolean = false;
  @Prop() external: boolean = false;
  @Prop() hideLabel: boolean = false;
  @Prop() ariaLabel: string;
  @Prop() srExternal: string;
  @Prop() name: string;
  @Prop() target: string;
  @Prop() download: boolean = false;
  @Prop() indicator: boolean = false;
  @Prop() indicatorValue: string;
  @Prop() indicatorLabel: string;
  @Prop() indicatorPosition: string;
  @Prop() indicatorShape: string;
  @Prop() indicatorVariant: string;

  getClass(): string {
    const styleClasses = [
      `ecl-link`,
      this.styleClass
    ];

    if (this.variant) {
      styleClasses.push(`ecl-link--${this.variant}`);
    }

    if (this.inverted) {
      styleClasses.push('ecl-link--inverted');
    }

    if (this.branded) {
      styleClasses.push('ecl-link--brand');
    }

    if (this.hideLabel) {
      styleClasses.push('ecl-link--icon-only');
    }

    if (this.el.querySelector('ecl-icon')) {
      styleClasses.push('ecl-link--icon');
      if (this.el.querySelector('ecl-icon').getAttribute('slot') === 'icon-after') {
        styleClasses.push('ecl-link--icon-after');
      } else {
        styleClasses.push('ecl-link--icon-before');
      }
    }

    return styleClasses.join(' ');
  }

  componentWillLoad() {
    this.theme = document.documentElement.getAttribute('data-ecl-theme') ?? (this.theme || 'ec');
  }

  componentDidLoad() {
    const dataAttrs = Object.keys(this.el.dataset);
    if (dataAttrs) {
      dataAttrs.forEach((attr) => {
        const link = this.el.firstElementChild as HTMLElement;
        link.dataset[attr] = '';
        delete this.el.dataset[attr];
      });
    }

    const attributes = this.el.attributes;
    Array.from(attributes).forEach((attr) => {
      if (attr.name.startsWith('aria-')) {
        this.el.querySelector('.ecl-link').setAttribute(attr.name, attr.value);
      }
    });

    if (this.el.querySelector('ecl-icon')) {
      this.el.querySelector('ecl-icon').classList.add('ecl-link__icon');
    }
  }

  getExternal() {
    return (
      <ecl-icon 
        icon="arrow-square-out"
        style-class={`ecl-link__icon sc-ecl-link-${this.theme}`}
        size="xs"
        title-tag={this.srExternal}
        family="phosphor"
      >
      </ecl-icon>
    )  
  }

  getIndicator() {
    return <ecl-indicator 
              value={this.indicatorValue}
              sr-label={this.indicatorLabel}
              position={this.indicatorPosition}
              shape={this.indicatorShape}
              variant={this.indicatorVariant}
            ></ecl-indicator>
  }

  getAttrs() {
    const attrs = {
      'class': this.getClass(),
      'href': this.path,
    };

    if (this.elId) {
      attrs['id'] = this.elId;
    }

    if (this.titleAttr) {
      attrs['title'] = this.titleAttr;
    }
    if (this.download) {
      attrs['download'] = true;
    }
    if (this.ariaLabel && !this.external) {
      attrs['aria-label'] = this.ariaLabel;
    }
    if (this.target) {
      attrs['target'] = this.target;
    }

    return attrs;
  }

  private get hasIconBefore(): boolean {
    return !!this.el.querySelector('[slot="icon-before"]');
  }

  private get hasIconAfter(): boolean {
    return !!this.el.querySelector('[slot="icon-after"]');
  }

  render() {
    return (
      <a {...this.getAttrs()}>
      {this.hasIconBefore && (!this.indicator || this.indicatorPosition === 'standalone') && (
        <slot name="icon-before"></slot>
      )}
      {(this.indicator && this.hasIconBefore && this.indicatorPosition !== 'standalone') && (
        <span class="ecl-link__icon-container">
          <slot name="icon-before"></slot>
          {this.getIndicator()}
        </span>
      )}
      {(this.hasIconBefore || this.hasIconAfter || this.external) ?
        <span class="ecl-link__label">
          <slot></slot>
        </span> : <slot></slot>
      }
      {this.external || this.hasIconAfter && (!this.indicator || this.indicatorPosition === 'standalone') && (
        <slot name="icon-after">{ this.external ? this.getExternal() : '' }</slot>
      )}
      {(this.indicator && this.hasIconAfter && this.indicatorPosition !== 'standalone') && (
        <span class="ecl-link__icon-container">
          <slot name="icon-after"></slot>
          {this.getIndicator()}
        </span>
      )}
      {(this.indicator && this.indicatorPosition === 'standalone') && (
        <Fragment>{this.getIndicator()}</Fragment>
      )}
      </a>
    );
  }
}
