import znoFig1 from '../assets/publications/zno-fig1-workflow.png'
import znoFig2 from '../assets/publications/zno-fig2-training-size.png'
import znoFig3 from '../assets/publications/zno-fig3-solvent-removal.png'
import rivfFig4 from '../assets/publications/rivf-fig4-comment-shuffling.png'

/*
 * Publications: one entry per paper → one tab on the Publication page,
 * and one row in the main-page Publications section.
 * Story blocks use the same shape as src/data/workExperience.js.
 */

export const publications = [
    {
        id: 'zno-zif8',
        shortTitle: 'Small language models for materials synthesis',
        title: 'Can Small Language Models Learn Materials Synthesis From Limited Experiments? A ZnO-to-ZIF-8 Case Study',
        authors: 'Ngo T. Que, Nguyen T. T. Duyen, Nguyen A. Duc, Anh D. Phan',
        role: 'Co-author',
        venue: 'physica status solidi (b), Vol. 263, Issue 10, e70323 (2026)',
        status: 'Published',
        link: 'https://doi.org/10.1002/pssb.70323',
        code: 'https://github.com/adphan35/Small-language-models-for-ZIF-8-synthesis/tree/main',
        blocks: [
            { type: 'heading', text: 'Why: cooking without a cookbook' },
            {
                type: 'paragraph',
                text: 'Imagine baking a cake where five things decide whether it comes out perfect or collapses: two ingredients, how much of each you mix, the oven temperature, and the baking time. Now imagine each test bake takes hours and costs real money, so you’ve only ever baked **68 cakes**.',
            },
            {
                type: 'paragraph',
                text: 'That’s what our materials scientists face. They turn a thin layer of **zinc oxide (ZnO)** into **ZIF-8**, a crystal full of tiny pores, like a molecular sponge. Thin ZIF-8 films are useful for filters (membranes), sensors, and protective coatings. But the conversion is tricky. With the right “recipe” (the two liquids, or *solvents*, their mixing ratio, the temperature, and the time), you get a smooth, complete film. With the wrong one, you get holes, cracks, or a film that peels off.',
            },
            { type: 'visual', name: 'recipe-machine' },
            {
                type: 'paragraph',
                text: 'So the question was: **can AI learn which recipes work from just 68 experiments?** Classic machine-learning methods already do this reasonably well. We wanted to know whether **small language models**, the same kind of AI behind chatbots but compact enough to run on a single free cloud GPU, could do it too.',
            },
            { type: 'heading', text: 'How: turning each experiment into a sentence' },
            {
                type: 'paragraph',
                text: 'Language models read text, not spreadsheets. So we wrote each experiment as a short “recipe card”, and the model’s job was to read the card and answer with one word: **High** quality or **Low** quality.',
            },
            { type: 'visual', name: 'recipe-card-model' },
            {
                type: 'paragraph',
                text: 'We trained four small language models (TinyLlama, Qwen2, Phi-2, and Gemma 2B) on these cards. We used a lightweight training trick (LoRA) that adjusts only a small part of each model, so it runs on modest hardware.',
            },
            {
                type: 'paragraph',
                text: 'To keep the comparison fair, we raced them against more than ten classic machine-learning methods under exactly the same rules. The 68 experiments were split into 10 groups. Each time, the models learned from 9 groups and were tested on the one group they had never seen. That repeated until every group had been the test once.',
            },
            { type: 'visual', name: 'fair-test' },
            {
                type: 'image',
                src: znoFig1,
                alt: 'Workflow overview: ZnO-to-ZIF-8 synthesis parameters analysed by classical machine learning and by small language models to classify film quality as high or low',
                caption: 'The big picture: the same experiments go to classic machine-learning methods and to small language models, which both predict film quality. (Fig. 1 from the paper)',
            },
            { type: 'heading', text: 'What we found' },
            { type: 'visual', name: 'zno-scoreboard' },
            {
                type: 'list',
                items: [
                    '**They matched the best classic methods.** The top language models (TinyLlama and Qwen2) predicted the right outcome about **93 times out of 100**, level with the best classic methods.',
                    '**They still worked with less data.** With only about 45 training experiments, they stayed above 80% accuracy.',
                    '**They learned real patterns, not shortcuts.** When we hid the solvent names, accuracy barely changed. The model was relying on the actual conditions (temperature, time, ratio), not memorising labels.',
                    '**Training was needed.** Simply showing the model a few examples in the prompt, without training it, was far less reliable.',
                    '**Yes/no worked; exact numbers didn’t.** Asking “good or bad film?” worked well. Asking for the exact percentage of the surface covered was too hard for *every* method with so little data.',
                ],
            },
            {
                type: 'image',
                src: znoFig2,
                size: 'narrow',
                alt: 'Box plots of accuracy for TinyLlama, Qwen2, Phi-2 and Gemma2B as the number of training samples grows from 34 to 61',
                caption: 'More training experiments → higher accuracy. Even with about 45 experiments, the models stay around or above 80%. (Fig. 2 from the paper)',
            },
            {
                type: 'image',
                src: znoFig3,
                size: 'narrow',
                alt: 'Box plots of TinyLlama accuracy, precision, recall and F1 with all features, without solvent 1, without solvent 2, and without both',
                caption: 'Hiding the solvent names barely changes the results, so the model relies on the real conditions. (Fig. 3 from the paper)',
            },
            {
                type: 'callout',
                text: '**Takeaway:** even with a tiny lab notebook, a compact language model can learn which recipes work, as well as the established tools do. That opens a new way to use AI in experimental materials science.',
            },
        ],
    },
    {
        id: 'comments-evidence-priors',
        shortTitle: 'Are comments evidence in fake-news detection?',
        title: 'Are Comments Evidence or Priors? Mining Post-Specificity in Social-Context Fake News Detection',
        authors: 'Anh Duc Nguyen, An Quang Thai Do, Duc Thanh Vu',
        role: 'First author',
        venue: 'RIVF 2026: The 20th International Conference on Computing and Communication Technologies',
        status: 'Accepted',
        link: 'https://rivf2026.org/accepted-papers.html',
        blocks: [
            { type: 'heading', text: 'Why: are the comments really telling us anything?' },
            {
                type: 'paragraph',
                text: 'On Reddit, a post is more than a headline and a picture. Underneath, people comment: *“This is photoshopped.” “Source?” “lol, satire.”* Many AI fake-news detectors read those comments too, and they do get better at spotting fake posts.',
            },
            {
                type: 'paragraph',
                text: 'The usual explanation is that the crowd is pointing at the problem: people notice that *this* photo doesn’t match *this* headline, and the AI picks up on it.',
            },
            {
                type: 'paragraph',
                text: 'But there’s another possibility. Maybe different kinds of posts simply attract different *kinds* of comment sections. Some get almost no comments, some get long arguments, some get lots of question marks. If so, the AI might be learning “what this type of post’s comments usually look like”, not “what people said about this particular post”.',
            },
            { type: 'visual', name: 'evidence-vs-fingerprint' },
            {
                type: 'paragraph',
                text: 'Both explanations make the AI score better. Only one means it’s actually *reading the evidence*. We wanted to find out which.',
            },
            { type: 'heading', text: 'How: the comment-swapping test' },
            {
                type: 'paragraph',
                text: 'We used about 39,000 Reddit posts, each with a headline, an image, its comments, and one of six labels (true, satire, misleading, imposter, false connection, or manipulated).',
            },
            {
                type: 'paragraph',
                text: 'We trained a detector that looks at the post itself plus simple signals from its comments, such as tone, doubtful words (“fake”, “source?”), and how long and how many the comments are. Then we ran the key experiment: **we kept the post the same but swapped in someone else’s comments.**',
            },
            {
                type: 'list',
                items: [
                    '**Swap with a completely random post’s comments.** If the detector gets worse, comments matter.',
                    '**Swap with comments from a different post *of the same type*** (for example, another satire post). If the detector does *just as well*, then it never needed this post’s own comments. A “typical comment section for this kind of post” was enough.',
                ],
            },
            { type: 'visual', name: 'comment-swap' },
            { type: 'heading', text: 'What we found' },
            {
                type: 'list',
                items: [
                    '**Comments do help.** Adding them made the detector better, across every test setup we tried, including predicting newer posts from older ones.',
                    '**Random swaps hurt.** With a random post’s comments, the detector did *worse than having no comments at all*.',
                    '**Same-type swaps didn’t hurt at all.** With comments from another post of the same type, it did just as well as with the real comments.',
                    '**A telling clue:** one category (“false connection”, where the headline and image don’t belong together) had *no comments at all* in the dataset. The silence itself became a signal.',
                ],
            },
            { type: 'visual', name: 'silent-category' },
            {
                type: 'image',
                src: rivfFig4,
                size: 'narrow',
                alt: 'Bar chart of the gain from comments: real comments +0.081, random swap -0.056, within-label swap +0.083, within-label-and-month swap +0.079',
                caption: 'How much comments help, depending on whose comments the detector sees: its own (Real), a random post’s (Random), or another post of the same type (Within label). (Fig. 4 from the paper)',
            },
            {
                type: 'callout',
                text: '**Takeaway:** comments are useful, but in this dataset mostly as a *fingerprint of the post type*, not as people pointing out what’s wrong with a specific post. So before claiming an AI “explains its decision using comments”, researchers should run swap tests like ours.',
            },
        ],
    },
    {
        id: 'lgo',
        shortTitle: 'LGO: helping AI predict indoor airflow',
        title: 'LGO: A Local Geometry Branch for Augmenting Neural Operators in 3D Indoor Airflow Prediction',
        authors: 'Anh Duc Nguyen, Chi Hai Do, Nam Bui Khanh, Hieu V. Vu, Hai Hung Pham, Dung D. Le',
        role: 'Co-first author',
        venue: 'Submitted to ICLR 2027',
        status: 'Under review',
        link: '',
        blocks: [
            { type: 'heading', text: 'Why: where should the air vents go?' },
            {
                type: 'paragraph',
                text: 'Where you put the air-conditioning vents in a room changes everything: which corners feel stuffy, where cold air blasts down, how fresh air moves around. Engineers check this with **airflow simulations**. They’re accurate but slow: one room layout takes around half an hour to compute. Trying hundreds of layouts quickly becomes impractical.',
            },
            { type: 'visual', name: 'room-vents' },
            {
                type: 'paragraph',
                text: 'AI models called **neural operators** can predict the airflow in seconds instead. They’re good at the *big picture*, the overall circulation of air in the room. But they struggle with the *details right next to a vent*, where a fast jet of air shoots out. To predict that jet well, the model needs to know “how far am I from the nearest vent, and in which direction?”, and neural operators don’t get that information directly.',
            },
            { type: 'heading', text: 'How: giving the AI a “local view”' },
            {
                type: 'paragraph',
                text: 'We built **LGO**, a small add-on that plugs into an existing neural operator. For every point in the room it’s asked about, LGO looks around and finds the nearest pieces of each kind of surface: the vents blowing air in, the vents taking air out, and the walls. It then tells the main model where they are *relative to that point*.',
            },
            { type: 'visual', name: 'local-view' },
            {
                type: 'paragraph',
                text: 'Two design choices make it work:',
            },
            {
                type: 'list',
                items: [
                    '**It always looks for vents separately from walls.** Walls are huge and vents are small, so if you just look for “the nearest surfaces”, you’d only ever see walls.',
                    '**It starts switched off.** At first the add-on changes nothing, so any improvement afterwards is clearly its doing.',
                ],
            },
            {
                type: 'paragraph',
                text: 'We tested it on 193 simulated room layouts. To make sure the AI wasn’t just recognising layouts similar to ones it had seen, we tested on layouts where the vents had been moved far away from any training example.',
            },
            { type: 'heading', text: 'What we found' },
            {
                type: 'list',
                items: [
                    '**Better predictions on all three AI models we added it to**, while making each model only about 1% bigger.',
                    '**It held up on unfamiliar layouts.** Without LGO, the models’ accuracy dropped noticeably on new layouts; with LGO, it barely changed.',
                    '**It recovers the jets.** Without LGO, the air jets from the vents get smeared into a blur; with it, their shape and path come back.',
                    '**Still fast:** a full prediction takes seconds, more than 100× faster than the half-hour simulation.',
                    '**An honest limit:** in the zone where people actually sit, we saw no clear gain. The simulation data itself isn’t precise enough there to tell the models apart.',
                ],
            },
            { type: 'visual', name: 'jet-sharpness' },
            {
                type: 'callout',
                text: '**Takeaway:** giving AI a sense of “what’s right next to me” helps it predict airflow in rooms it has never seen, which is a step toward designing better ventilation much faster.',
            },
        ],
    },
]
