import { Component, Prop, h, Fragment, Element } from '@stencil/core';

@Component({
  tag: 'ecl-highlighted-search',
  styleUrls: {
    ec: './build/styles/ecl-highlighted-search-ec.css',
    eu: './build/styles/ecl-highlighted-search-eu.css',
  },
  shadow: false,
  scoped: true,
})
export class EclHighlightedSearch {
  @Element() el: HTMLElement;
  @Prop({ mutable: true }) theme: string;
  @Prop() styleClass: string = '';
  @Prop() colorMode: string = '';
  @Prop() elId: string = `ecl-highlighted-search-${Math.random().toString(36).substring(2, 9)}`;
  @Prop() elTitle: string = '';
  @Prop() helperText: string = '';
  @Prop() submitLabel: string = '';
  @Prop() backgroundColor: string = 'dark';
  @Prop() fullWidth: boolean = false;
  @Prop() horizontalAlignment: string = 'center';
  @Prop() suggestionLabel: string = '';
  @Prop() hasDescription: boolean = false;
  @Prop() inputId: string = `${this.elId}-input`;
  @Prop() inputLabel: string = '';
  @Prop() inputAttrs: string = '';
  @Prop() formAttrs: string = '';
  @Prop() inputName: string = 'highlighted-search-input-name';
  @Prop() hasSelect: boolean = false;

  getClass(): string {
    const styleClasses = [
      'ecl-highlighted-search',
      this.styleClass,
    ];

    if (this.colorMode) {
      styleClasses.push(`ecl-color-mode--${this.colorMode}`);
    }

    if (this.horizontalAlignment !== 'center') {
      styleClasses.push(`ecl-highlighted-search--h${this.horizontalAlignment}`);
    }

    if (this.fullWidth) {
      styleClasses.push('ecl-highlighted-search--full-width');
    }

    if (this.backgroundColor) {
      styleClasses.push(`ecl-highlighted-search--${this.backgroundColor}`);
    }

    return styleClasses.filter(Boolean).join(' ');
  }

  componentWillLoad() {
    this.theme = document.documentElement.getAttribute('data-ecl-theme') ?? (this.theme || 'ec');
  }

  componentDidLoad() {
    const formLabel = this.el.querySelectorAll('.ecl-form-label');
    const selectContainer = this.el.querySelector('.ecl-select__container');
    const selectMultiple = this.el.querySelector('.ecl-select__multiple');
    if (formLabel) {
      formLabel.forEach((label) => {
        label.classList.add(`sc-ecl-highlighted-search-${this.theme}`);
      });
    }
    if (selectContainer) {
      selectContainer.classList.add(`sc-ecl-highlighted-search-${this.theme}`);
    }
    if (selectMultiple) {
      selectMultiple.classList.add(`sc-ecl-highlighted-search-${this.theme}`);
    }
  }

  render() {
    const formAttributes = this.formAttrs ? JSON.parse(this.formAttrs) : {};
    const content = (
      <Fragment>
        <div class="ecl-highlighted-search__content">
          <div class="ecl-highlighted-search__info">
          {this.elTitle &&
            <div
              class="ecl-highlighted-search__title"
              id={`${this.elId}-title`}
            >
              {this.elTitle}
            </div>
          }
          { this.hasDescription &&
            <div class="ecl-highlighted-search__description ecl-content-color">
              <slot></slot>
            </div>
          }
          </div>
          <form
            class="ecl-highlighted-search__form"
            role="search"
            {...formAttributes}
          >
            <div class="ecl-highlighted-search__form-content">
              <div
                class="ecl-highlighted-search__fields"
                style={this.hasSelect ? {
                  '--ecl-highlighted-search-columns': 'minmax(0, 2fr) minmax(0, 1fr)'
                } : {}}
              >
                <div class="ecl-highlighted-search__field ecl-highlighted-search__field--text">
                  <ecl-icon
                    icon="magnifying-glass"
                    family="phosphor"
                    size="m"
                    style-class={`ecl-highlighted-search__form-icon sc-ecl-highlighted-search-${this.theme}`}
                  ></ecl-icon>
                  <ecl-form-group
                    label={this.inputLabel}
                    helper-text={this.helperText}
                    helper-class={`sc-ecl-highlighted-search-${this.theme}`}
                    label-class={`sc-ecl-highlighted-search-${this.theme}`}
                    style-class={`ecl-highlighted-search__form-group sc-ecl-highlighted-search-${this.theme}`}
                  >
                    <ecl-input
                      type="search"
                      width="l"
                      input-id={this.inputId}
                      input-attrs={this.inputAttrs}
                      name={this.inputName}
                      style-class={`sc-ecl-highlighted-search-${this.theme}`}
                      input-class={`ecl-highlighted-search__form-input sc-ecl-highlighted-search-${this.theme}`}
                    ></ecl-input>
                  </ecl-form-group>
                </div>
                { this.hasSelect && (
                  <div class="ecl-highlighted-search__field ecl-highlighted-search__field--select">
                    <slot name="highlighted-search-select"></slot>
                  </div>
                )}
              </div>
              <ecl-button
                variant="primary"
                button-style="highlight"
                type="submit"
                size="m"
                style-class={`ecl-highlighted-search__form-button sc-ecl-highlighted-search-${this.theme}`}
              >
                {this.submitLabel}
              </ecl-button>
            </div>
          </form>
          <div class="ecl-highlighted-search__suggestion">
            <span class="ecl-highlighted-search__suggestion-label">
              {this.suggestionLabel}
            </span>
            <ecl-tag-set>
              <slot name="tags"></slot>
            </ecl-tag-set>
          </div>
        </div>
      </Fragment>
    );

    return (
      <div
        class={this.getClass()}
        id={this.elId}
      >
      { this.fullWidth ? (
        <ecl-grid container>
          {content}
        </ecl-grid>
      ) : (
        content
      )}
      </div>
    );
  }
}
