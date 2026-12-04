const getArgs = () => {
  return {
    variant: 'default',
    columns: '3',
    fullWidth: false,
    centered: false,
    backgroundColor: 'light',
    viewAllLinkPath: './example',
    viewAllLinkLabel: 'View all',
    fontSize: 'l',
    iconSize: 'medium',
  };
};

const getArgTypes = () => {
  return {
    variant: {
      type: { name: 'sselect' },
      options: [
        'default',
        'highlighted',
      ],
      table: {
        description: 'Can be highlighted',
      }
    },
    columns: {
      type: { name: 'select' },
	    options: ['3', '4'],
	    table: {
	      description: "Number of columns"
	    },
	  },
    fullWidth: {
      name: 'full-width',
      type: { name: 'boolean' },
    },
    backgroundColor: {
      name: 'background-color',
      type: { name: 'select' },
      options: [
        'light',
        'dark',
      ],
    },
    centered: {
      type: { name: 'boolean' },
    },
    viewAllLinkPath:{
      name: 'view-all-link-path',
      type: { name: 'string' },
    },
    viewAllLinkLabel: {
      name: 'view-all-link-label',
      type: { name: 'string'},
    },
    fontSize: {
      name: 'font-size',
      type: 'select',
      description: 'Change font size',
      options: ['m', 'l'],
      control: {
        labels: {
          m: 'medium',
          l: 'large',
        },
      },
      mapping: {
        medium: 'm',
        large: 'l',
      },
    },
    iconSize: {
      name: 'icon-size',
      description: 'Size of the icon',
      type: 'select',
      options: ['medium', 'large'],
      mapping: {
        medium: 'l',
        large: '2xl',
      },
    },
  };
};

export default {
  title: 'Components/fact and figures',
};

const Template = (args) => 
  `<ecl-fact-figures
    columns="${args.columns}"
    centered="${args.centered}"
    color-mode="${args.color_mode}"
    variant="${args.variant}"
    full-width="${args.fullWidth}"
    background-color="${args.backgroundColor}"
    view-all-link-path="${args.viewAllLinkPath}"
    view-all-link-label="${args.viewAllLinkLabel}"
    icon-size="${args.iconSize}"
    font-size="${args.fontSize}"
  >
    <div slot="sources">
      <ecl-source
        label="Sources:"
        style-class="ecl-fact-figures__sources"
        ${args.backgroundColor === 'dark' ? 'inverted' : ''}
      >
        <ecl-source-item
          style-class="ecl-fact-figures__source"
          link="/example.html"
          ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
        >
          Eurostat
        </ecl-source-item>
        <ecl-source-item
          style-class="ecl-fact-figures__source"
          link="/example.html"
          ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
        >
          DG CNECT
        </ecl-source-item>
      </ecl-source>
    </div>
    <ecl-fact-figures-item
      item-title="Lorem ipsum",
      value="00.0 million"
      icon="infographic"
    >
      <div slot="sources">
        <ecl-source
          label="Sources:"
          style-class="ecl-fact-figures__sources"
          ${args.backgroundColor === 'dark' ? 'inverted' : ''}
        >
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            Eurostat
          </ecl-source-item>
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            DG CNECT
          </ecl-source-item>
        </ecl-source>
      </div>
      Nunc condimentum sapien ut nibh finibus suscipit vitae at justo. Morbi quis odio faucibus, commodo tortor id, elementum libero.
    </ecl-fact-figures-item>

    <ecl-fact-figures-item
      item-title="Sed hendrerit",
      value="00.0 million"
      icon="spreadsheet"
    >
      <div slot="sources">
        <ecl-source
          label="Sources:"
          style-class="ecl-fact-figures__sources"
          ${args.backgroundColor === 'dark' ? 'inverted' : ''}
        >
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            Eurostat
          </ecl-source-item>
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            DG CNECT
          </ecl-source-item>
        </ecl-source>
      </div>
      Turpis varius congue venenatis, erat dui feugiat felis.
    </ecl-fact-figures-item>

    <ecl-fact-figures-item
      item-title="Donec suscipit interdum augue, ac dapibus eros finibus a.",
      value="00.0 million"
      icon="growth"
      sources-label="Sources:"
    >
      <div slot="sources">
        <ecl-source
          label="Sources:"
          style-class="ecl-fact-figures__sources"
          ${args.backgroundColor === 'dark' ? 'inverted' : ''}
        >
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            Eurostat
          </ecl-source-item>
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            DG CNECT
          </ecl-source-item>
        </ecl-source>
      </div>
      Cras vestibulum efficitur mi, quis porta tellus rutrum ut. Quisque at pulvinar sem.
    </ecl-fact-figures-item>

    <ecl-fact-figures-item
      item-title="Aenean dapibus",
      value="00.0 million"
      icon="digital"
      sources-label="Sources:"
    >
      <div slot="sources">
        <ecl-source
          label="Sources:"
          style-class="ecl-fact-figures__sources"
          ${args.backgroundColor === 'dark' ? 'inverted' : ''}
        >
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            Eurostat
          </ecl-source-item>
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            DG CNECT
          </ecl-source-item>
        </ecl-source>
      </div>
      Aliquam lacinia diam eu sem malesuada, in interdum ante bibendum.
    </ecl-fact-figures-item>
  ${args.variant !== 'highlighted' ?
    `<ecl-fact-figures-item
      item-title="Aliquam faucibus nulla eget eleifend",
      value="00.0 million"
      icon="regulation"
      sources-label="Sources:"
    >
      <div slot="sources">
        <ecl-source
          label="Sources:"
          style-class="ecl-fact-figures__sources"
          ${args.backgroundColor === 'dark' ? 'inverted' : ''}
        >
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            Eurostat
          </ecl-source-item>
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            DG CNECT
          </ecl-source-item>
        </ecl-source>
      </div>
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Duis nec lectus tortor.
    </ecl-fact-figures-item>

    <ecl-fact-figures-item
      item-title="Aliquam faucibus nulla eget eleifend",
      value="00.0 million"
      icon="image"
    >
      <div slot="sources">
        <ecl-source
          label="Sources:"
          style-class="ecl-fact-figures__sources"
          ${args.backgroundColor === 'dark' ? 'inverted' : ''}
        >
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            Eurostat
          </ecl-source-item>
          <ecl-source-item
            style-class="ecl-fact-figures__source"
            link="/example.html"
            ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
          >
            DG CNECT
          </ecl-source-item>
        </ecl-source>
      </div>
      Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Duis nec lectus tortor.
    </ecl-fact-figures-item>` : ''}
    <div slot="sources-global">
      <ecl-source
        label="Sources:"
        style-class="ecl-fact-figures__sources"
        ${args.backgroundColor === 'dark' ? 'inverted' : ''}
      >
        <ecl-source-item
          style-class="ecl-fact-figures__source"
          link="/example.html"
          ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
        >
          Eurostat
        </ecl-source-item>
        <ecl-source-item
          style-class="ecl-fact-figures__source"
          link="/example.html"
          ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
        >
          DG CNECT
        </ecl-source-item>
        <ecl-source-item
          style-class="ecl-fact-figures__source"
          ${args.backgroundColor === 'dark' ? 'inverted' : 'branded'}
        >
          DG COMM
        </ecl-source-item>
      </ecl-source>
    </div>
  </ecl-fact-figures>`;

export const FactFigures = Template.bind({});
FactFigures.storyName = 'default';
FactFigures.args = getArgs();
FactFigures.argTypes = getArgTypes();
