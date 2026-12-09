import { newSpecPage } from '@stencil/core/testing';
import { EclQuiz } from '../ecl-quiz';
import { EclQuizCard } from '../ecl-quiz-card';
import { EclIcon } from '../../ecl-icon/ecl-icon';
import { EclSliderPager } from '../../ecl-slider/ecl-slider-pager';

describe('ecl-quiz', () => {
  beforeEach(() => {
    (global as any).ECL = {};
  });
  
  it('reveal renders correctly', async () => {
    const page = await newSpecPage({
      components: [EclQuiz, EclQuizCard, EclIcon, EclSliderPager],
      html: `<ecl-quiz
        quiz-title="Ut enim ad minim veniam"
        description="Nulla est ad excepteur sint officia fugiat aute commodo ullamco amet culpa eiusmod labore.
                  Esse nostrud aliqua pariatur pariatur officia non laboris cillum velit dolore in sit laboris fugiat."
        item-id="quiz-example"
        variant="reveal"
        prev-label="Previous"
        no-script
        next-label="Next"
      >
        <ecl-quiz-card
          variant="reveal"
          main-icon="sparkle"
          item-id="card-reveal-1"
          micro-title-question="Question"
          micro-title-answer="Answer"
          image="https://inno-ecl.s3.amazonaws.com/media/examples/example-image.jpg"
          image-display="reveal"
          question="When you travel in the EU, what happens to your roaming charges?"
          answer="You usually pay the same at home, no extra roaming fees."
          flip-text="Reveal answer"
          back-text="Flip back"
        >
        </ecl-quiz-card>
        <ecl-quiz-card
          variant="reveal"
          main-icon="sparkle"
          item-id="card-reveal-2"
          micro-title-question="Question"
          micro-title-answer="Answer"
          image="https://inno-ecl.s3.amazonaws.com/media/examples/example-image2.jpg"
          image-display="always"
          question="What document allows EU citizens to travel freely between most EU countries?"
          answer="A valid ID card or passport is usually enough."
          flip-text="Reveal answer"
          back-text="Flip back"
        >
        </ecl-quiz-card>
        <ecl-quiz-card
          variant="reveal"
          main-icon="sparkle"
          item-id="card-reveal-3"
          micro-title-question="Question"
          micro-title-answer="Answer"   
          question="What currency is used in many EU countries?"
          answer="The euro (€) is used in many EU member states.."
          flip-text="Reveal answer"
          back-text="Flip back"
        >
        </ecl-quiz-card>
        <ecl-quiz-card
          variant="reveal"
          main-icon="sparkle"
          item-id="card-reveal-4"
          micro-title-question="Question"
          micro-title-answer="Answer"
          question="Lorem ipsum dolor sit amet, consectetur adipiscing elit?"
          answer="Duis id mattis libero. Quisque accumsan nisi in nisl ultrices dictum"
          flip-text="Reveal answer"
          back-text="Flip back"
        >
        </ecl-quiz-card>
        <ecl-quiz-card
          variant="reveal"
          main-icon="sparkle"
          item-id="card-reveal-4"
          micro-title-question="Question"
          micro-title-answer="Answer"
          question="Lorem ipsum dolor sit amet, consectetur adipiscing elit?"
          answer="Duis id mattis libero. Quisque accumsan nisi in nisl ultrices dictum"
          flip-text="Reveal answer"
          back-text="Flip back"
        >
        </ecl-quiz-card>
      </ecl-quiz>`,
    });

    expect(page.root).toMatchSnapshot();
  });

  it('poll renders correctly', async () => {
    const page = await newSpecPage({
      components: [EclQuiz, EclQuizCard, EclIcon],
      html: `<ecl-quiz
        quiz-title="Ut enim ad minim veniam"
        description="Nulla est ad excepteur sint officia fugiat aute commodo ullamco amet culpa eiusmod labore.
                  Esse nostrud aliqua pariatur pariatur officia non laboris cillum velit dolore in sit laboris fugiat"
        item-id="quiz-example"
        variant="poll"
        with-background
        prev-label="Previous"
        next-label="Next"
        no-script
        color-mode="orange"
      >
        <ecl-quiz-card
          item-id="card-poll-1"
          variant="poll"
          image="https://inno-ecl.s3.amazonaws.com/media/examples/example-image.jpg"
          image-display="reveal"
          main-icon="question-mark"
          question="Which institution proposes new EU laws?"
          answer-title="The correct answer is A."
          answer="The European Commission has the exclusive right to propose new EU laws"
          options='[
            { "label": "European commission", "correct": "true" },
            { "label": "European parliament" }, { "label": "European Central Bank" },
            { "label": "Court of Justice of the European Union" }
          ]'
        >
        </ecl-quiz-card>
        <ecl-quiz-card
          variant="poll"
          item-id="card-poll-2"
          image="https://inno-ecl.s3.amazonaws.com/media/examples/example-image2.jpg"
          image-display="always"
          main-icon="question-mark"
          question="What document allows EU citizens to travel freely between most EU countries?"
          answer-title="The correct answer is B."
          answer="A valid ID card or passport is usually enough to travel freely between most EU countries."
          options='[
            { "label": "A valid ID card." },
            { "label": "A valid ID card or passport", "correct": "true" },
            { "label": "A valid passport." }, { "label": "None of these" }
          ]'
        >
        </ecl-quiz-card>
        <ecl-quiz-card
          item-id="card-poll-3"
          variant="poll"
          main-icon="question-mark"
          question="What currency is used in many EU countries?"
          answer-title="The correct answer is C."
          answer="The Euro is the official currency used by many EU conutries"
          options='[
            { "label": "The pound is the most used currency in the EU" },
            { "label": "The Leu is by far the most used currency in the European Union" },
            { "label": "The euro (€) is used in many EU member states.", "correct": "true" }
          ]'
        >
        </ecl-quiz-card>
        <ecl-quiz-card
          item-id="card-poll-4"
          variant="poll"
          main-icon="question-mark"
          question="Lorem ipsum dolor sit amet, consectetur adipiscing elit?"
          answer-title="The correct answer is B."
          answer="Duis id mattis libero. Quisque accumsan nisi"
          options='[
            { "label": "Duis id mattis libero. Quisque accumsan nisi in nisl ultrices dictum" },
            { "label": "Lorem ipsum dolor sit amet, consectetur adipiscing elit.", "correct": "true" },
            { "label": "Ivamus auctor blandit auctor." }
          ]'
        >
        </ecl-quiz-card>
      </ecl-quiz>`,
    });

    expect(page.root).toMatchSnapshot();
  });
});
