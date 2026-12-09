import { randomizedLink } from "../../utils/randomizedLink"; 

const getArgs = () => ({
  elTitle: 'Find your next role',
  description: 'Discover job opportunities in the EU institutions',
  suggestionLabel: 'Or explore:',
  helperText: `e.g. full time, designer, writer`,
  submitLabel: 'Search',
  inputLabel: 'Search keywords',
  horizontalAlignment: 'center',
  backgroundColor: 'dark',
  fullWidth: false,
  hasSelect: false,
});
  
const getArgTypes = () => ({
  elTitle: {
    name: 'title',
    type: { name: 'string' },
    description: 'Title of the component',
  },
  description: {
    type: { name: 'string' },
    description: 'Description of the component',
  },
  suggestionLabel: {
    name: 'suggestion-label',
    type: { name: 'string' },
    description: 'Label of the suggestiuns',
  },
  inputLabel: {
    name: 'input-label',
    type: { name: 'string' },
    description: 'Label of the input field',
  },
  helperText: {
    name: 'helper-text',
    type: { name: 'string' },
    description: 'Helper text of teh input',
  },
  submitLabel: {
    name: 'submit-label',
    type: { name: 'string' },
    description: 'Label of the submit button',
  },
  hasSelect: {
    name: 'has-select',
    type: { name: 'boolean' },
    description: 'Whether the component has a select field or not',
  },
  horizontalAlignment: {
    name: 'horizontal alignment',
    type: { name: 'select' },
    description: 'Content alignment (horizontal)',
    options: ['center', 'left'],
    mapping: {
      center: 'center',
      left: 'left',
    },
    table: {
      type: { summary: 'string' },
      defaultValue: { summary: 'center' },
      category: 'Display',
    },
  },
  backgroundColor: {
    name: 'background color',
    type: { name: 'select' },
    description: 'Background color',
    options: ['dark', 'light'],
    mapping: {
      dark: 'dark',
      light: 'light',
    },
    table: {
      type: { summary: 'string' },
      defaultValue: { summary: 'dark' },
      category: 'Display',
    },
  },
  fullWidth: {
    name: 'full width',
    type: { name: 'boolean' },
    description: 'Take the full width of the viewport when in a container',
    table: {
      type: { summary: 'boolean' },
      defaultValue: { summary: 'false' },
      category: 'Display',
    },
  },
});
  
export default {
  title: 'Components/highlighted search',
  argTypes: getArgTypes(),
  args: getArgs(),
  decorators: [
    (storyFn) => {
      return `<ecl-grid container>${storyFn()}</ecl-grid>`;
    },
  ],
};

const Template = (args) => {
return `<ecl-highlighted-search
          el-title="${args.elTitle}"
          suggestion-label="${args.suggestionLabel}"
          helper-text="${args.helperText}"
          has-description
          input-label="${args.inputLabel}"
          submit-label="${args.submitLabel}"
          color-mode="${args.color_mode}"
          form-attrs='{ "method": "GET" }'
          full-width="${args.fullWidth}"
          horizontal-alignment="${args.horizontalAlignment}"
          background-color="${args.backgroundColor}"
          has-select="${args.hasSelect}"
        >
          ${args.description}
          <ecl-tag
            slot="tags"
            variant="link"
            url="${randomizedLink('/example.html')}"
          >
            Trainesheep
          </ecl-tag>
          <ecl-tag
            slot="tags"
            variant="link"
            url="${randomizedLink('/example.html')}"
          >
            It & Digital
          </ecl-tag>
          <ecl-tag
            slot="tags"
            variant="link"
            url="${randomizedLink('/example.html')}"
          >
            Policy and law
          </ecl-tag>
          <ecl-tag
            slot="tags"
            variant="link"
            url="${randomizedLink('/example.html')}"
          >
            Tranlation
          </ecl-tag>
          <ecl-tag
            slot="tags"
            variant="link"
            url="${randomizedLink('/example.html')}"
          >
            Communication
          </ecl-tag>
          <ecl-tag
            slot="tags"
            variant="link"
            url="${randomizedLink('/example.html')}"
          >
            Finance and Economics
          </ecl-tag>
          ${args.hasSelect &&
          `<div slot="highlighted-search-select" style="display: contents">
            <ecl-form-group
              class="sc-ecl-highlighted-search-${args.theme}"
              style-class="sc-ecl-highlighted-search-${args.theme}"
              label="Select a country"
            >
              <ecl-select
                multiple
                multiple-search-text="Search"
                multiple-close-text="Close"
                multiple-search-no-results-text="No results found"
                multiple-all-text="Select all"
                multiple-clear-all-text="Clear all"
                button-label="Toggle dropdwon"
                multiple-counter-text="Selected:"
                select-id="custom-select"
                name="ecl-select"
                width="l"
                option-number-label="Options found"
                style-class="ecl-highlighted-search__form-select sc-ecl-highlighted-search-${args.theme}"
              > 
                <optgroup label="European countries">
                  <option value=1>Belgium</option>
                  <option value=2>France</option>
                  <option value=3 disabled>Luxembourg</option>
                  <option value=4>Germany</option>
                  <option value=5 selected>Bulgaria</option>
                  <option value=6>Italy</option>
                  <option value=7>Romania</option>
                  <option value=8>Greece</option>
                  <option value=9>Hungary</option>
                  <option value=10>Portugal</option>
                </optgroup>
                <optgroup label="Non European countries">
                  <option value=11>China</option>
                  <option value=12>Turkey</option>
                </optgroup>
              </ecl-select>
            </ecl-form-group>
          </div>`
        }
        </ecl-highlighted-search>`;
  };
  
  export const Default = Template.bind({});
  Default.storyName = 'Default';
  