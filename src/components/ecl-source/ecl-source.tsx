import { Component, h, Prop, Element } from '@stencil/core';

@Component({
  tag: 'ecl-source',
  styleUrls: {
    ec: './build/styles/ecl-source-ec.css',
    eu: './build/styles/ecl-source-eu.css',
  },
  shadow: false,
  scoped: true,
})

export class EclSource {
  @Element() el: HTMLElement;
  @Prop({ mutable: true }) theme: string;
  @Prop() styleClass: string;
  @Prop() label: string;
  @Prop() inverted: boolean = false;
	@Prop() listClass: string;
	@Prop() labelClass: string;
  
  componentWillLoad() {
    this.theme = document.documentElement.getAttribute('data-ecl-theme') ?? (this.theme || 'ec');
  }

  componentDidLoad() {
    const items = this.el.querySelectorAll('.ecl-source__item');
    if (items && items[items.length - 1]) {
      items[items.length - 1].classList.add('is-last');
    }
    
  }

  getClass(): string {
    const styleClasses = [
      `ecl-source`,
      this.styleClass
    ];

		if (this.inverted) {
			styleClasses.push('ecl-source--inverted');
		}

    return styleClasses.join(' ');
  }

	getListClass(): string {
    return [
      `ecl-source__list`,
      this.listClass
    ].join(' ');
  }

	getLabelClass(): string {
    return [
      `ecl-source__label`,
      this.labelClass,
    ].join(' ');
  }

  render() {
    return (
      <div 
        class={this.getClass()}
      >
				<span class={this.getLabelClass()}>
      		{this.label}
    		</span>
        <div class={this.getListClass()}>
            <slot></slot>
        </div>
      </div>
    );
  }
}
