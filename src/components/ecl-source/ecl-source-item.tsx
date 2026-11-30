import { Component, h, Prop } from '@stencil/core';
  
  @Component({
    tag: 'ecl-source-item',
    shadow: false,
    scoped: false,
  })
  
  export class EclSourceItem {
    @Prop({ mutable: true }) theme: string;
    @Prop() styleClass: string;
    @Prop() link: string;
    @Prop() branded: boolean = false;

    componentWillLoad() {
      this.theme = document.documentElement.getAttribute('data-ecl-theme') ?? (this.theme || 'ec');
    }
  
    getClass(): string {
      const styleClasses = [
        `ecl-source__item`,
        `sc-ecl-source-${this.theme}`,
        this.styleClass
      ];
  
      return styleClasses.join(' ');
    }
  
    render() {
      return (
        <div 
          class={this.getClass()}
          role="listitem"
        >
				{ this.link ? (
					<ecl-link
						path={this.link}
						{...(this.branded ? { 'branded': true } : {})}
            styleClass={`sc-ecl-source-${this.theme}`}
					>
						<slot></slot>
					</ecl-link>
					) :
          <span class={`ecl-source__text sc-ecl-source-${this.theme}`}>
              <slot></slot>
          </span>
				}
        </div>
      );
    }
  }
  