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
    name: 'NLP',
    description: 'From cleaning text to Word2Vec, classifiers and a full project you can put online, with graphs and things to try.',
    meta: '20 lessons · English and Hinglish',
    url: '/learn/nlp.html',
    progress: { key: 'learn-nlp-v1', total: 20 },
  },
  {
    name: 'MCP',
    description: 'Connect AI to real tools: build your own MCP servers, put them online with login, and write a chatbot that uses them.',
    meta: '20 lessons · English and Hinglish',
    url: '/learn/mcp.html',
    progress: { key: 'learn-mcp-v1', total: 20 },
  },
  {
    name: 'PyTorch',
    description: 'Tensors, autograd and real projects: networks that recognise clothes, answer questions and finish sentences.',
    meta: '23 lessons · English and Hinglish',
    url: '/learn/pytorch.html',
    progress: { key: 'learn-pytorch-v1', total: 23 },
  },
  {
    name: 'LangGraph',
    description: 'Build AI agents in Python: graphs, chatbots with memory, tools, RAG, human approval and tracing. Runs free, no API key.',
    meta: '27 lessons · English and Hinglish',
    url: '/learn/langgraph.html',
    progress: { key: 'learn-langgraph-v1', total: 27 },
  },
  {
    name: 'Deep Learning',
    description: 'From one neuron to your own transformer: digit readers, photo classifiers, translators, with 40+ things to try and real results.',
    meta: '59 lessons · English and Hinglish',
    url: '/learn/dl.html',
    progress: { key: 'learn-dl-v1', total: 59 },
  },
  {
    name: 'Machine Learning',
    description: 'Every important algorithm from linear regression to XGBoost, on real data. 97 lessons with videos, graphs and live practice.',
    meta: '97 lessons · English and Hinglish',
    url: '/learn/ml.html',
    progress: { key: 'learn-ml-v1', total: 97 },
  },
  {
    name: 'Degree Notes',
    description: 'Software Engineering, Software Testing, Deep Learning and SPG notes, with solved PYQs and quick revision.',
    meta: '4 courses · English and Hinglish',
    url: 'https://iitmdegreenotes.github.io/',
  },
];
