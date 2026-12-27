// Edit your content here. The components read from these arrays.
//
// The project "code" links point to your own GitHub repositories.

export const skills = [
  'JavaScript', 'React', 'Node.js', 'Express',
  'HTML5', 'CSS3', 'MySQL', 'REST APIs',
  'Git & GitHub', 'OpenAI API', 'Tailwind CSS', 'Responsive design',
];

export const stats = [
  { num: '3', label: 'Full-stack projects built' },
  { num: '1', label: 'Intensive bootcamp completed' },
  { num: '6+', label: 'Core technologies learned' },
  { num: '100%', label: 'Ready to contribute' },
];

export const projects = [
  {
    slug: 'evangadi-forum',
    title: 'Evangadi Forum',
    media: 'm3',
    mediaLabel: 'Evangadi Forum',
    image: '/projects/evangadi-login.png',
    imageAlt: 'The Evangadi Forum sign-in page, with the forum intro on the left and a login form on the right',
    overviewImage: '/projects/evangadi-dashboard.png',
    overviewImageAlt: 'The Evangadi Forum home feed, showing the welcome panel, some stats, and a list of questions',
    overviewImageCaption: 'The home feed, where you browse questions and search the forum.',
    short:
      'A question and answer forum where people can post questions and help each other out. This was our main team project, with real login, a database, and Google sign-in.',
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'Google OAuth'],
    code: 'https://github.com/Eyerusalem-birhanu/AI-Powered-Evangadi-Forum',
    live: 'https://ai-powered-evangadi-forum-five.vercel.app/',
    overview: [
      "Evangadi Forum is a question and answer community, a bit like a smaller Stack Overflow. People can sign up, log in, post a question, and answer questions from other users.",
      "This was the biggest project my team and I built in the bootcamp, and it's the one I'm most proud of. It has a real backend and a real database behind it, not just a frontend. We set up proper user accounts, added Google sign-in so people can log in with their Google account, and stored everything in a MySQL database.",
    ],
    features: [
      'Sign up and log in with secure user accounts',
      'Google sign-in as an alternative to email and password',
      'Post a question and get answers from other users',
      'A MySQL database that stores the users, questions, and answers',
      'A React frontend and a Node and Express backend that talk to each other',
    ],
    stack: 'React (Vite) on the frontend, Node.js and Express on the backend, a MySQL database, and Google OAuth for sign-in.',
    learned: [
      'How the frontend and backend talk to each other through an API',
      'Setting up login and keeping secrets like keys out of the code',
      'Writing SQL and running database migrations',
      'Working in a team with Git branches and shared code',
    ],
  },
  {
    slug: 'chatgpt-clone',
    title: 'ChatGPT Clone',
    media: 'm2',
    mediaLabel: 'ChatGPT Clone',
    icon: '/projects/chatgpt-icon.svg',
    short:
      'A chat app where you type a message and get a reply back from an AI, built to feel like ChatGPT.',
    tags: ['React', 'Node.js', 'Express', 'API'],
    code: 'https://github.com/Eyerusalem-birhanu/chatgpt-clone',
    live: 'https://chatgpt-clone-dusky-tau.vercel.app/',
    overview: [
      "This is a chat app that works like ChatGPT. You type a message, it goes off to an AI, and the reply shows up in the conversation.",
      "I built it with a React frontend and a Node backend. Keeping a backend means the API key stays safe on the server instead of being exposed in the browser. It was a good project for learning how a frontend and backend work together, and how to handle requests that take a second or two to come back.",
    ],
    features: [
      'A chat interface where your messages and the AI replies stack up in a conversation',
      'A React frontend talking to a Node and Express backend',
      'The API key kept safe on the backend, not in the browser',
      'Handles the short wait while the AI is working on a reply',
    ],
    stack: 'React (Vite) on the frontend and Node.js with Express on the backend.',
    learned: [
      'Sending requests to an outside AI API',
      'Why some work belongs on the backend and not the frontend',
      'Showing a loading state while you wait for a response',
      'Splitting a project into frontend and backend folders',
    ],
  },
  {
    slug: 'netflix-clone',
    title: 'Netflix Clone',
    media: 'm1',
    mediaLabel: 'Netflix Clone',
    icon: '/projects/netflix-icon.svg',
    short:
      'A Netflix-style homepage that pulls real movie data and lets you browse posters by category.',
    tags: ['React', 'Vite', 'Movie API'],
    code: 'https://github.com/Eyerusalem-birhanu/Netflix-clone',
    live: 'https://netflix-clone-red-two-29.vercel.app/',
    overview: [
      "This is a frontend clone of the Netflix homepage. It pulls real movie and show data from a public API and lays it out in rows you can scroll through, with posters and the familiar dark look.",
      "It was my first project where the whole screen was built from live data coming from an API, instead of text I typed in by hand. Since it is frontend only, the focus was on React components, fetching data, and making it look right on any screen size.",
    ],
    features: [
      'Rows of movies and shows pulled from a live movie API',
      'A Netflix-style dark layout with poster artwork',
      'Built from small reusable React components',
      'Responsive, so it works on phones and larger screens',
    ],
    stack: 'React (Vite) on the frontend, pulling data from a public movie API.',
    learned: [
      'Fetching data from an API and showing it on the page',
      'Breaking a page down into small reusable components',
      'Looping over data to build lists in React',
      'Making a layout responsive with CSS',
    ],
  },
];

export const journey = [
  {
    when: '2026',
    title: 'Evangadi Full-Stack Bootcamp',
    text: 'An intensive program covering HTML, CSS, JavaScript, React, Node.js, and databases. My team and I built three full projects while we learned.',
  },
  {
    when: 'Before that',
    title: 'From health officer to accounting to code',
    text: "My path here hasn't been a straight line. I first trained as a health officer, then earned a master's in accounting and worked at Bank of Abyssinia. Changing fields more than once taught me how to pick up something new from scratch, which is exactly what I'm doing now with code.",
  },
  {
    when: 'Now',
    title: 'Looking for my first role',
    text: "I'm looking for a junior or entry-level developer job where I can work on a real product, keep learning, and grow into a solid engineer.",
  },
];

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Eyerusalem-birhanu' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/eyerusalem-birhanu-114448192' },
];

export const contactEmail = 'jerrybirhanu94@gmail.com';
