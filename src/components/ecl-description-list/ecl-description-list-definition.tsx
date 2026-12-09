import { Component, Prop, h, Element } from '@stencil/core';

@Component({
  tag: 'ecl-description-list-definition',
  shadow: false,
  scoped: false,
  styleUrl: 'build/styles/ecl-description-list-definition.css',
})
export class EclDescriptionListDefinition {
  @Element() el: HTMLElement;
  @Prop() type: string = 'text';
  @Prop() styleClass: string = '';
  @Prop({ mutable: true }) theme: string;
  @Prop() items: string;
  @Prop() collapsible: boolean = false;
  @Prop() withPopover: boolean = false;
  @Prop({ mutable: true }) hasPopover: boolean = false;
  @Prop() popoverLabel: string = 'Show more items';

  getClass(): string {
    return [
      `ecl-description-list__definition`,
      `sc-ecl-description-list-${this.theme}`,
      `ecl-description-list__definition--${this.type}`,
      this.styleClass
    ].join(' ');
  }

  getAttrs() {
    const attrs = {};
    if (this.collapsible) {
      attrs['data-ecl-description-list-collapsible'] = '';
    }
    if (this.withPopover) {
      attrs['data-ecl-description-list-has-popover'] = '';
    }

    return attrs;
  }

  getPopover() {
    return <li class={`ecl-description-list__see_more sc-ecl-description-list-${this.theme}`}>
              <ecl-popover
              toggle-label={this.popoverLabel}
              toggle-class={`sc-ecl-description-list-${this.theme}`}
              close
            ></ecl-popover>
           </li>
  }

  getMarkup = (itemsArray) => {
    if (this.type === 'link' && itemsArray) {
      return (
          itemsArray.map((link) => (
            <li class={`ecl-description-list__definition-item sc-ecl-description-list-${this.theme}`}>
              <ecl-link
                theme={this.theme}
                styleClass={`sc-ecl-description-list-${this.theme}`}
                path={link.path}
              >
                {link.label}
              </ecl-link>
            </li>
          ))
        );
    } else if (this.type === 'link' && !itemsArray) {
        return <slot></slot>;
    }

    if (this.type === 'inline' && itemsArray) {
      return (
        itemsArray.map((inline) => (
          <li class={`ecl-description-list__definition-item sc-ecl-description-list-${this.theme}`}>
            <ecl-link
              styleClass={`sc-ecl-description-list-${this.theme}`}
              path={inline.path}
              theme={this.theme}
            >
              {inline.label}
            </ecl-link>
          </li>
        ))
      );
    } else if (this.type === 'inline' && !itemsArray) {
      return <slot></slot>;
    }
    
    if (this.type === 'taxonomy' && itemsArray) {
      return (
        itemsArray.map((taxonomy) => (
          <li class={`ecl-description-list__definition-item sc-ecl-description-list-${this.theme}`} >
          { taxonomy.path ? 
            <ecl-link
              theme={this.theme}
              path={taxonomy.path}
            >
              {taxonomy.label}
            </ecl-link> : taxonomy
          }
          </li> 
        ))
      );
    } else if (this.type === 'taxonomy' && !itemsArray) {
      return <slot></slot>;
    }

    if (this.type === 'tag' && itemsArray) {
      return (
        itemsArray.map((tag) => (
        <li class={`ecl-description-list__definition-item sc-ecl-description-list-${this.theme}`} >
          <ecl-tag 
            variant="link"
            url={tag.url}
            > {tag.label}
          </ecl-tag>
        </li> 
        ))
      );
    } else if (this.type === 'tag' && !itemsArray) {
      return <slot></slot>;
    }
    
    if (this.type === 'text') {
      return <slot></slot>
    }
  }

  componentWillLoad() {
    this.theme = document.documentElement.getAttribute('data-ecl-theme') ?? (this.theme || 'ec');

    if (this.withPopover) {
      const defList = this.el.closest('.ecl-description-list');
      if (defList) {
        const itemsNum = defList.getAttribute('data-ecl-description-list-visible-items');
        if (itemsNum) {
          const defItems = JSON.parse(this.items);
          if (defItems.length > parseInt(itemsNum)) {
            this.hasPopover = true;
          }
        }
      }
    }
  }

  render() {
    const itemsArray = this.items ? JSON.parse(this.items) : false;

    return (
      <dd
        class={this.getClass()}
      >
        <ul
          class={`ecl-description-list__definition-list sc-ecl-description-list-${this.theme}`}
          {...(this.getAttrs() ? this.getAttrs() : {})}
        >
          {this.getMarkup(itemsArray)}
          {this.hasPopover ? this.getPopover() : null}
        </ul>
      </dd>
    )
  }
}
