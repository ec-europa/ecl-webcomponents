import { newSpecPage } from '@stencil/core/testing';
import { EclDescriptionList } from '../ecl-description-list';
import { EclDescriptionListTerm } from '../ecl-description-list-term';
import { EclDescriptionListDefinition } from '../ecl-description-list-definition';
import { EclTag } from '../../ecl-tag/ecl-tag';
import { EclPopover } from '../../ecl-popover/ecl-popover';

describe('ecl-description-list', () => {
  beforeEach(() => {
    (global as any).ECL = {};
  });

  it('renders', async () => {
    const page = await newSpecPage({
      components: [EclDescriptionList, EclDescriptionListDefinition, EclDescriptionListTerm, EclTag, EclPopover],
      html: `<ecl-description-list
        variant="vertical"
      >
        <ecl-description-list-term>
          Standard text
        </ecl-description-list-term>
        <ecl-description-list-definition
          type="text"
        >
          Lorem ipsum dolor sit amet, <a href="/component-library/example.html" class="ecl-link">consectetur adipiscing elit</a>. Suspendisse ut sapien condimentum, aliquet turpis sit amet, finibus purus. Donec porttitor iaculis felis ut dapibus. Sed blandit, massa ac suscipit facilisis
        </ecl-description-list-definition>
        <ecl-description-list-term>
          Standalone links
        </ecl-description-list-term>
        <ecl-description-list-definition
          type="link"
          items='[{"label": "Lorem ipsum dolor sit amet", "path": "/example.html", "icon": "copy"},{"label": "Lorem ipsum dolor sit amet", "path": "/example.html", "icon": "download"}]'
        >
        </ecl-description-list-definition>
        <ecl-description-list-term>
          Links inline
        </ecl-description-list-term>
        <ecl-description-list-definition
          type="inline"
          items='[{"label": "Lorem ipsum dolor sit amet", "path": "/example.html"},{"label": "Lorem ipsum dolor sit amet", "path": "/example.html"}]'
        >
        </ecl-description-list-definition>
        <ecl-description-list-term>
          Tag list
        </ecl-description-list-term>
        <ecl-description-list-definition
          type="tag"
          with-popover
          collapsible
          items='[{"label": "Link tag", "url": "/example.html"},{"label": "Long link tag", "url": "/example.html"}]'
        >
        </ecl-description-list-definition>
        <ecl-description-list-term>
          Taxonomy list
        </ecl-description-list-term>
        <ecl-description-list-definition
          type="taxonomy"
          items='["Taxonomy item 1", {"label": "Taxonomy item 2", "path": "/example.html"}, "Taxonomy item 3"]'
        >
        </ecl-description-list-definition>
      </ecl-description-list>`,
    });

    expect(page.root).toMatchSnapshot();
  });
});
