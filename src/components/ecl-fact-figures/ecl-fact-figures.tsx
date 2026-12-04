import { Component, h, Prop, Element } from '@stencil/core';

@Component({
  tag: 'ecl-fact-figures',
  styleUrls: {
    ec: './build/styles/ecl-fact-figures-ec.css',
    eu: './build/styles/ecl-fact-figures-eu.css',
  },
  shadow: false,
  scoped: true,
  assetsDirs: ['build'],
})
export class EclFactFigures {
  @Element() el: HTMLElement;
  @Prop({ mutable: true }) theme: string;
  @Prop() styleClass: string;
  @Prop() columns: number = 3;
  @Prop() variant: string;
  @Prop() backgroundColor: string = 'light';
  @Prop() fullWidth: boolean = false;
  @Prop() displayIcons: boolean = true;
  @Prop() colorMode: string = '';
  @Prop() centered: boolean = false;
  @Prop() viewAllLinkPath: string = '';
  @Prop() viewAllLinkLabel: string = '';
  @Prop() iconSize: string = 'm';
  @Prop() fontSize: string = 'l';

  getClass(): string {
    const styleClasses = [
      `ecl-fact-figures`,
      this.styleClass
    ];

    if (this.variant !== 'highlighted') {
      styleClasses.push(`ecl-fact-figures--col-${this.columns}`);
    } else {
      styleClasses.push(`ecl-fact-figures--col-4`);
    }

    if (this.colorMode) {
      styleClasses.push(`ecl-color-mode--${this.colorMode}`);
    }

    if (this.variant === 'highlighted') {
      styleClasses.push(`ecl-fact-figures--highlighted`);
    }

    if (this.backgroundColor === 'dark') {
      styleClasses.push('ecl-fact-figures--dark');
    }

    if (this.fullWidth) {
      styleClasses.push('ecl-fact-figures--full-width');
    }

    if (this.fontSize === 'm') {
      styleClasses.push('ecl-fact-figures--font-m');
    }

    if (this.centered) {
      styleClasses.push(`ecl-fact-figures--centered`);
    }

    return styleClasses.join(' ');
  }

  getContainerClass() {
    const containerClass = ['ecl-fact-figures__container'];

    if (this.fullWidth) {
      containerClass.push('ecl-container');
    }

    return containerClass.join(' ');
  }

  componentWillLoad() {
    this.theme = document.documentElement.getAttribute('data-ecl-theme') ?? (this.theme || 'ec');
  }

  render() {
    return (
      <div class={this.getClass()}>
        <div class={this.getContainerClass()}>
          <div class="ecl-fact-figures__items">
            <slot></slot>
          </div>
          <slot name="sources-global"></slot>
        { this.viewAllLinkPath && this.viewAllLinkLabel ? 
          <div class="ecl-fact-figures__view-all">
            <ecl-link
              variant="standalone"
              styleClass={`ecl-fact-figures__view-all-link sc-ecl-fact-figures-${this.theme}`}
              path={this.viewAllLinkPath}
              {...(this.backgroundColor === 'dark' ? { inverted: true } : {})}
            >
              <ecl-icon
                icon="arrow-left"
                size="xs"
                flip="horizontal"
                slot="icon-after"
              >
              </ecl-icon>
              { this. viewAllLinkLabel }
            </ecl-link> 
          </div> : '' }
        </div>
      </div>
    );
  }
}
