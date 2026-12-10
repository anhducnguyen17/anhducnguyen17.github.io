import protonxLogo from '../assets/protonx.jpg'
import tcModelCard from '../assets/protonx-tc-v1.4-card.png'
import vtv1Clip from '../assets/videos/protonx-vtv1-clip.mp4'
import vtv1Poster from '../assets/videos/protonx-vtv1-poster.jpg'

/*
 * Work Experience detail pages.
 * One entry per company → one tab on the Work Experience page.
 * To add a future company, append another object with the same shape.
 *
 * Story blocks:
 *   { type: 'hook', text }             large opening line (supports *italic* and **bold**)
 *   { type: 'heading', text }          small section heading inside a story
 *   { type: 'paragraph', text }        body text (supports *italic* and **bold**)
 *   { type: 'list', items: [text] }    bullet list (supports *italic* and **bold**)
 *   { type: 'visual', name }           animated visual component, looked up by name
 *   { type: 'stats', items: [{ label, before, after }] }   before → after result cards
 *   { type: 'image', src, alt, caption, link?, size? }     static image with caption (size: 'narrow' caps the width, for charts)
 *   { type: 'callout', text }          highlighted milestone line
 *   { type: 'video', src, poster?, title, caption?, link? }   self-hosted clip (credit the source in caption)
 *   { type: 'video', youtubeId, start?, end?, title, caption?, link? }   YouTube embed limited to start–end seconds (only if embedding is allowed)
 */

export const workExperiences = [
    {
        id: 'protonx',
        name: 'ProtonX',
        role: 'AI Engineer Intern (Model Training)',
        date: 'Aug 2026 – Present',
        logo: protonxLogo,
        link: 'https://www.linkedin.com/company/protonx/',
        summary:
            'ProtonX builds AI products for Vietnamese users. I train and fine-tune the models behind them: speech, text, and documents.',
        stories: [
            {
                id: 'speech-app-names',
                title: 'Teaching a Vietnamese voice model to hear English app names',
                blocks: [
                    {
                        type: 'hook',
                        text: '*“Mở Google Sheets.”* Any person understands this instantly. Our speech-to-text model heard **“Mở Google Sit.”** **Zoho** became **“Zoo.”** **Notion** became **“Nosừn.”**',
                    },
                    { type: 'visual', name: 'speech-pipeline' },
                    { type: 'heading', text: 'Why it mattered' },
                    {
                        type: 'paragraph',
                        text: 'At ProtonX, we’re building an AI agent connected to the tools people use at work every day: Zoho, Notion, Google Sheets, and more. The idea is simple: you *talk* to the agent, and it picks the right tool and gets the job done.',
                    },
                    {
                        type: 'paragraph',
                        text: 'But the agent can only act on what it hears. Our speech-to-text model was built for Vietnamese, because Vietnamese speakers are who we build for. English app names dropped into the middle of a Vietnamese sentence fell through the cracks. If the model writes “Zoo,” the agent has no idea you meant Zoho.',
                    },
                    { type: 'heading', text: 'What I did' },
                    {
                        type: 'paragraph',
                        text: 'My first task was to fine-tune the model so it would recognize these English app names inside natural Vietnamese speech.',
                    },
                    { type: 'heading', text: 'The result' },
                    {
                        type: 'stats',
                        items: [
                            { label: 'App names recognized in real human recordings', before: '27.6%', after: '96.6%' },
                            {
                                label: 'App names recognized in a mixed test set (sentences with app names + everyday sentences)',
                                before: '34.4%',
                                after: '93.8%',
                            },
                        ],
                    },
                    {
                        type: 'paragraph',
                        text: 'Now when someone says *“Nhắn tin cho khách qua Zoho”* (“Message the client via Zoho”), the words reach the agent correctly, and the agent opens Zoho and does the job.',
                    },
                ],
            },
            {
                id: 'text-correction',
                title: 'A smaller, faster model that fixes Vietnamese text',
                blocks: [
                    {
                        type: 'hook',
                        text: '*“Toi muoons ddawng kys hocj theem lowps tieengs Anh.”* To a computer, this is a mess. To a Vietnamese reader, it’s obvious: someone typed with their accent keyboard (Telex) switched off. They meant **“Tôi muốn đăng ký học thêm lớp tiếng Anh.”**',
                    },
                    {
                        type: 'paragraph',
                        text: 'Text like this is everywhere: quick messages, scanned documents read by machines, words glued together or broken apart. A text-correction model cleans it up so people, and other AI systems, can actually use it.',
                    },
                    { type: 'visual', name: 'text-correction' },
                    { type: 'heading', text: 'The problem' },
                    {
                        type: 'paragraph',
                        text: 'ProtonX already had a strong correction model, v1.3.1. It had two issues:',
                    },
                    {
                        type: 'list',
                        items: [
                            '**Size.** At 226M parameters, it was too heavy for tasks that need an answer *fast*.',
                            '**Blind spots.** Some mistakes still slipped through, such as Telex typos, words split into pieces, and “1O” written instead of “10”.',
                        ],
                    },
                    { type: 'heading', text: 'What I did' },
                    {
                        type: 'paragraph',
                        text: 'I led the fine-tuning of a much lighter model, v1.4. The goal was to make it faster without losing quality, and to fix the mistakes the bigger model kept missing.',
                    },
                    { type: 'heading', text: 'The result' },
                    { type: 'visual', name: 'model-size-speed' },
                    {
                        type: 'list',
                        items: [
                            '**About ¼ the size** (62.5M vs 226M parameters)',
                            '**About 4.8× faster** on the same hardware',
                            '**Fewer mistakes overall**, including many of the cases v1.3.1 got wrong',
                        ],
                    },
                    {
                        type: 'callout',
                        text: 'The model is released publicly on Hugging Face, and it was downloaded **more than 360 times last month**. It’s my first real contribution to the open-source community, and to the company’s public profile.',
                    },
                    {
                        type: 'image',
                        src: tcModelCard,
                        alt: 'Hugging Face page for protonx-models/protonx-tc-v1.4, Lightweight Vietnamese Text Correction v1.4, showing 62.5M parameters and the downloads-last-month chart',
                        caption: 'The model on Hugging Face (captured Dec 2026).',
                        link: 'https://huggingface.co/protonx-models/protonx-tc-v1.4',
                    },
                ],
            },
            {
                id: 'document-understanding',
                title: 'Teaching AI to read a page like a person does',
                badge: 'Current work',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'Right now I’m working with the team on **document understanding**: teaching AI to read a page the way a person does. That means finding each part of the page (the title, the authors, the paragraphs), marking exactly where each one sits, and working out the order a reader would follow. We’re building this for many kinds of documents: PDFs, bills, and research papers.',
                    },
                    { type: 'visual', name: 'document-layout' },
                ],
            },
            {
                id: 'vtv1',
                title: 'My moments at ProtonX (on VTV1)',
                blocks: [
                    {
                        type: 'paragraph',
                        text: 'ProtonX’s startup story, and the OCR model it built for Vietnamese, was featured on **VTV1**. Here’s the short part where I appear.',
                    },
                    {
                        type: 'video',
                        src: vtv1Clip,
                        poster: vtv1Poster,
                        title: 'Clip from VTV1’s “Khởi nghiệp trẻ – Mô hình OCR của người Việt” featuring ProtonX',
                        caption: 'Source: VTV1, segment “Khởi nghiệp trẻ – Mô hình OCR của người Việt” (Young startups: an OCR model by Vietnamese people), shared on the ProtonX YouTube channel as “Câu chuyện khởi nghiệp của ProtonX”. Clip from 26:09–26:28. © VTV / ProtonX.',
                        link: 'https://www.youtube.com/watch?v=PNt-OV3NtUM&t=1569s',
                    },
                ],
            },
        ],
    },
]
