import { Component, h, Prop, Element, Host } from '@stencil/core';

@Component({
  tag: 'ecl-gallery-item',
  styleUrl: 'build/styles/ecl-gallery-item.css',
})

export class EclGalleryItem {
  @Element() el: HTMLElement;
  @Prop() styleClass: string = '';
  @Prop({ mutable: true }) theme: string;
  @Prop() thumbnail: string;
  @Prop() thumbZoom: boolean = false;
  @Prop() imageAlt: string;
  @Prop() mediaHref: string;
  @Prop() mediaIframeHref: string;
  @Prop() mediaSharePath: string;
  @Prop() ariaLabel: string;
  @Prop() publicationDate: string;
  @Prop() videoLength: string;
  @Prop() titleAlwaysVisible: boolean = false;
  @Prop() itemTitle: string;
  @Prop() meta: string;
  @Prop() type: string = 'image';
  @Prop() elId: string;

  getClass(): string {
    return [
      `ecl-gallery__item`,
      `sc-ecl-gallery-${this.theme}`,
      this.styleClass
    ].join(' ');
  }

  getThumbClass() {
    const thumbClass = [
      'ecl-gallery__thumbnail',
      `sc-ecl-gallery-${this.theme}`,
    ];

    if (this.thumbZoom) {
      thumbClass.push('ecl-picture--zoom');
    }

    return thumbClass.join(' ');
  }

  getLinkAttr() {
    const attrs = {
      'data-ecl-gallery-item': ''
    };

    if (this.mediaSharePath) {
      attrs['data-ecl-gallery-item-share'] = this.mediaSharePath;
    }
    if (this.mediaIframeHref) {
      attrs['data-ecl-gallery-item-embed-src'] = this.mediaIframeHref;
    }
    if (this.ariaLabel) {
      attrs['aria-label'] = this.ariaLabel;
    }
    if (this.publicationDate) {
      attrs['data-ecl-gallery-item-publication-date'] = this.publicationDate;
    }

    return attrs;
  }

  getCaptionClasses() {
    const capClasses = [
      `ecl-gallery__description`,
      `sc-ecl-gallery-${this.theme}`,
    ];

    if (this.type !== 'image' || this.titleAlwaysVisible) {
      capClasses.push(`ecl-gallery__description--visible`);
    }

    return capClasses.join(' ');
  } 

  getId() {
    if (this.elId) {
      return this.elId;
    }

    const galleryId = this.el.closest('.ecl-gallery').id;
    const itemId = `${galleryId}-item-${Math.random().toString(36).slice(2, 10)}`;

    return itemId;
  }

  componentWillLoad() {
    this.theme = document.documentElement.getAttribute('data-ecl-theme') ?? (this.theme || 'ec');
  }

  render() {
    return (
      <Host
        class={this.getClass()}
        id={this.getId()}
        role="listitem"
      >
        <a
          href={this.mediaIframeHref ? this.mediaIframeHref : this.mediaHref}
          class={`ecl-gallery__item-link sc-ecl-gallery-${this.theme}`}
          {...this.getLinkAttr()}
        >
          <figure class={`ecl-gallery__image-container sc-ecl-gallery-${this.theme}`}>
            <div class={`ecl-gallery__icon-zoom-wrapper sc-ecl-gallery-${this.theme}`}>
              <ecl-icon
                style-class={`ecl-gallery__icon-zoom sc-ecl-gallery-${this.theme}`}
                icon="arrows-out-simple"
                family="phosphor"
                size="s"
              ></ecl-icon>
            </div>
          { this.type !== 'image' &&
            <div class={`ecl-gallery__item-icon-wrapper sc-ecl-gallery-${this.theme}`}>
              <ecl-icon
                style-class={`ecl-gallery__item-icon sc-ecl-gallery-${this.theme}`}
                icon="play-filled"
                family="phosphor"
                size="s"
              ></ecl-icon>
            </div>
          }
          { (this.thumbnail && this.type !== 'html-video') &&
            <ecl-picture
              image={this.thumbnail}
              style-class={this.getThumbClass()}
              img-class={`ecl-gallery__image sc-ecl-gallery-${this.theme}`}
            >
              <slot name="thumbnail-sources"></slot>
            </ecl-picture>
          }
            <slot name="video"></slot>
          { this.type !== 'html-video' &&
            <ecl-picture 
              image={this.mediaHref}
              image-alt={this.imageAlt}
              styleClass={`ecl-gallery__picture sc-ecl-gallery-${this.theme}`}
              img-class={`ecl-gallery__image sc-ecl-gallery-${this.theme}`}
              lazy
            >
              <slot name="sources"></slot>
            </ecl-picture>
          }
            <figcaption
              class={this.getCaptionClasses()}
              data-ecl-gallery-description
            >
            { (this.videoLength || this.publicationDate) &&
              <div
                class={`ecl-gallery__item-meta sc-ecl-gallery-${this.theme}`}
              >
              { this.videoLength &&
                <span class={`ecl-gallery__length sc-ecl-gallery-${this.theme}`}>{this.videoLength}</span>
              }
              { this.publicationDate &&
                <span class={`ecl-gallery__date sc-ecl-gallery-${this.theme}`}>{this.publicationDate}</span>
              }
              </div>
            }
            { this.itemTitle &&
              <span
                class={`ecl-gallery__title sc-ecl-gallery-${this.theme}`}
                data-ecl-gallery-title
                id={`${this.getId()}-title`}
              >
                <span class={`ecl-gallery__title-text sc-ecl-gallery-${this.theme}`}>
                  {this.itemTitle}
                </span>
              </span>
            }
              <span class={`ecl-gallery__caption sc-ecl-gallery-${this.theme}`}>
                <slot></slot>
              </span>
              <span class={`ecl-gallery__meta sc-ecl-gallery-${this.theme}`}>{this.meta}</span>
            </figcaption>
          </figure>
        </a>
      </Host>
    );
  }
}
