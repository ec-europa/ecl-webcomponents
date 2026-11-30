import { newSpecPage } from '@stencil/core/testing';
import { EclBlockquote } from '../ecl-blockquote';
import { EclPicture } from '../..//ecl-picture/ecl-picture';
import { EclSource } from '../../ecl-source/ecl-source';

describe('ecl-blockquote', () => {
  it('renders', async () => {
    const page = await newSpecPage({
      components: [EclBlockquote, EclPicture, EclSource],
      html: `<ecl-blockquote
              author="President Juncker"
              theme="ec"
              image="https://inno-ecl.s3.amazonaws.com/media/examples/example-image-square.jpg"
            >
              An interconnected grid will help deliver the ultimate goal of the Energy Union, 
              to make sure affordable, secure and sustainable energy, and also growth across the EU.
              <ecl-source
                label="Sources:"
                style-class="ecl-blockquote__sources"
              >
                <ecl-source-item
                  style-class="ecl-blockquote__source"
                  link="/example.html"
                  branded
                >
                  Eurostat
                </ecl-source-item>
                <ecl-source-item
                  style-class="ecl-blockquote__source"
                  link="/example.html"
                  branded
                >
                  DG CNECT
                </ecl-source-item>
              </ecl-source>
            </ecl-blockquote>`,
    });

    expect(page.root).toMatchSnapshot();
  });
});
