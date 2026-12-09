import { Component, h, Prop, Element } from '@stencil/core';
import Popover from "@ecl/popover";
declare const ECL: any;

@Component({
  tag: 'ecl-popover',
  styleUrls: {
    ec: './build/styles/ecl-popover-ec.css',
    eu: './build/styles/ecl-popover-eu.css',
  },
  shadow: false,
  scoped: true,
})

export class EclPopover {
  @Element() el: HTMLElement;
  @Prop({ mutable: true }) theme: string;
  @Prop() styleClass: string;
  @Prop() noScript: boolean = false;
  @Prop() itemId: string = `ecl-popover-${Math.random().toString(36).slice(2, 10)}`;
  @Prop() toggleLabel: string;
  @Prop() toggleClass: string;
  @Prop() close: boolean = false;
  @Prop() link: boolean = false;
  @Prop() icon: string;
  @Prop() indicator: boolean = false;
  @Prop() indicatorValue: number;

  getClass(): string {
    const styleClasses = [
      `ecl-popover`,
      this.styleClass
    ];

    return styleClasses.join(' ');
  }

  getToggleClass(): string {
    const styleClasses = [
      `ecl-popover__toggle`,
      `sc-ecl-popover-${this.theme}`,
      `sc-ecl-link-${this.theme}`,
      this.toggleClass
    ];

    return styleClasses.join(' ');
  }

  getAttrs() {
    const attrs = {
      'aria-controls': this.itemId,
      'data-ecl-popover-toggle': 'data-ecl-popover-toggle',
      'aria-expanded': 'false',
    };

    if (this.indicator) {
      attrs['indicator'] = true;
    }

    if (this.indicatorValue) {
      attrs['hide-label'] = true;
      attrs["indicator-value"] = this.indicatorValue;
    }

    return attrs;
  }

  componentWillLoad() {
    this.theme = document.documentElement.getAttribute('data-ecl-theme') ?? (this.theme || 'ec');
  }

  componentDidLoad() {
    if (!this.noScript) {
      ;(window as any).ECL = (window as any).ECL || {};
      ECL.Popover = Popover;

      const popover = new Popover(this.el.firstElementChild);
      popover.init();
    }
  }

  render() {
    return (
      <div 
        class={this.getClass()}
      >
      { this.link ?
        <ecl-link
          style-class={this.getToggleClass()}
          variant="standalone"
          {...this.getAttrs()}
        >
        { this.icon &&
          <ecl-icon
            icon={this.icon}
            size="fluid"
            style-class="ecl-link__icon--before"
            slot="icon-after"
          ></ecl-icon>
        }
          {this.toggleLabel}
        </ecl-link> :
        <ecl-button
          variant="tertiary"
          style-class={this.getToggleClass()}
          {...this.getAttrs()}
        > 
          {this.toggleLabel}
        { this.icon &&
          <ecl-icon
            icon={this.icon}
            size="fluid"
            style-class="ecl-link__icon--before"
            slot="icon-after"
          ></ecl-icon>
        }
        </ecl-button>
      }
        <div
          class="ecl-popover__container"
          id={this.itemId}
          hidden
        >
          <div class="ecl-popover__scrollable">
          { this.close &&
            <ecl-button
              variant="tertiary"
              type="button"
              buttonStyle="neutral"
              style-class={`sc-ecl-popover-${this.theme} ecl-popover__close`}
              hide-label
              size="m"
              data-ecl-popover-close
            >
              Close
              <ecl-icon
                icon="x"
                family="phosphor"
                slot="icon-after"
                style-class={`sc-ecl-popover-${this.theme}`}
              ></ecl-icon>
            </ecl-button>
          }
            <div class="ecl-popover__content">
              <slot></slot>
            </div>
          </div>
        </div>
      </div>
    );
  }
}