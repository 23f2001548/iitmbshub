/*
 * Learning tracks listed on /learn. Only courses and notes made by the hub's
 * author belong here; other people's sites go in links.js.
 *
 * `url` under /learn/ is a static page in public/ and opens in the same tab.
 * `progress` is optional: the localStorage key where the course keeps a
 * `done` map of finished lessons, and how many lessons there are.
 */
export const tracks = [
  {
    name: 'FastAPI',
    description: 'Learn FastAPI one small step at a time, with examples, exercises and mini projects.',
    meta: '24 lessons · English and Hinglish',
    url: '/learn/fastapi.html',
    progress: { key: 'fastapi-steps-v1', total: 24 },
  },
  {
    name: 'Degree Notes',
    description: 'Software Engineering, Software Testing, Deep Learning and SPG notes, with solved PYQs and quick revision.',
    meta: '4 courses · English and Hinglish',
    url: 'https://iitmdegreenotes.github.io/',
  },
];
