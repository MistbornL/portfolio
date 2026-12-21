import {
  tsiskari,
  ceiling,
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  social,
  figma,
  docker,
  aqtra,
  mima,
  metaverse,
  d2g,
  traiding,
  threejs,
  scandiweb,
  itransition,
  toe,
  skybound,
  verde,
  tfh,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "React.js Developer",
    company_name: "Mima",
    icon: mima,
    iconBg: "#383E56",
    date: "Aug 2020 - May 2022",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Itransition Group",
    icon: itransition,
    iconBg: "#E6DEDD",
    date: "May 2022 - Sep 2022",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Scandiweb",
    icon: scandiweb,
    iconBg: "#383E56",
    date: "Sep 2022 - Jan 2022",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Python Developer",
    company_name: "aqtra",
    icon: aqtra,
    iconBg: "#E6DEDD",
    date: "Feb 2023 - Sep 2023",
    points: [
      "Developing and maintaining web applications using Iron Python c# python and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Retool JS developer",
    company_name: "Tools For Humanity",
    icon: tfh,
    iconBg: "#383E56",
    date: "Jan 2024 - Present",
    points: [
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Built and maintained complex Retool apps with custom JavaScript logic, dynamic queries, and API integrations to support fraud prevention, compliance, and user verification systems.",
      "Ensured data accuracy and integrity across tools by integrating validation rules, real-time error handling, and logging mechanisms.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "It's honestly hard to explain how integral you are to this team  #TeamPlayer",
    name: "Giga Paitchadze",
    designation: "IT Project Manager",
    company: "Fintech",
    image:
      "https://media.licdn.com/dms/image/D4D03AQGEpfJA0tIltg/profile-displayphoto-shrink_200_200/0/1688672129694?e=1698883200&v=beta&t=ankkmXyDethgPXPAncFKOH2tRkLC61jEEkbw_6J7R-4",
  },
];

const projects = [
  {
    name: "Tsiskari",
    description:
      "TSISKARI is a full-stack live art auction platform for original paintings, drawings and photography by independent Georgian artists. Collectors bid in real time, with every bid public and timestamped, while artists list a work in minutes and set their own opening price and bid step. Payment is held safely until the buyer has the artwork in hand, and every sale comes with a certificate of authenticity.",
    tags: [
      {
        name: "full-stack",
        color: "green-text-gradient",
      },
      {
        name: "Next",
        color: "blue-text-gradient",
      },
      {
        name: "Node.js",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: tsiskari,
    source_code_link: "https://tsiskariart.ge",
  },
  {
    name: "Stretch Ceiling",
    description:
      "A website for a stretch ceiling installer in Tbilisi, in Georgian, English and Russian. Visitors can design their ceiling in an interactive visualizer by picking the finish, colour and light temperature, and book a free measurement through WhatsApp. Each language is pre-rendered to static HTML with its own SEO tags and sitemap.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "TS",
        color: "blue-text-gradient",
      },
      {
        name: "motion",
        color: "green-text-gradient",
      },
      {
        name: "Shadcn",
        color: "pink-text-gradient",
      },
    ],
    image: ceiling,
    source_code_link: "https://ceeling.vercel.app",
  },
  {
    name: "Verde",
    description:
      "Verde is an innovative project designed to bring nature and sustainability to the forefront of urban living. By combining modern technology with a deep commitment to environmental consciousness, Verde aims to create a greener and healthier lifestyle for individuals and communities.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "TS",
        color: "blue-text-gradient",
      },
      {
        name: "e-commerce",
        color: "green-text-gradient",
      },
      {
        name: "Shadcn",
        color: "pink-text-gradient",
      },
    ],
    image: verde,
    source_code_link: "https://verde.ge",
  },
  {
    name: "Skybound",
    description:
      "Skybound is a traveling representative project for those who love new experiences and adventures",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "TS",
        color: "blue-text-gradient",
      },
      {
        name: "motion",
        color: "green-text-gradient",
      },
      {
        name: "Shadcn",
        color: "pink-text-gradient",
      },
    ],
    image: skybound,
    source_code_link: "https://skybound.ge",
  },
  {
    name: "Metaverse",
    description:
      "Metaverse is a new thing in the future, where you can enjoy the virtual world by feeling like it's really real, you can feel what you feel in this metaverse world, because this is really the madness of the metaverse of today, using only VR devices you can easily explore the metaverse world you want, turn your dreams into reality",
    tags: [
      {
        name: "Next",
        color: "blue-text-gradient",
      },
      {
        name: "motion",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: metaverse,
    source_code_link: "https://github.com/MistbornL/metaverse-next",
  },

  {
    name: "Trading",
    description:
      "Discover the world of online trading with XTRADE, a cutting-edge trading platform that offers a seamless and engaging experience. Immerse yourself in the financial markets through this dynamic website that boasts sleek design and smooth animations. Explore a comprehensive range of information about XTRADE, including its history, achievements, and accolades.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "motionJs",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: traiding,
    source_code_link: "https://github.com/MistbornL/trading",
  },
  {
    name: "Tic Tac Toe",
    description:
      "Introducing the Tic-Tac-Toe Game project: an engaging and modern rendition of the classic game. Play against the CPU or challenge a friend in this two-player strategy game. The website features an intuitive interface, captivating visuals, and smooth animations. Whether you're testing your skills against the computer or engaging in friendly competition, our Tic-Tac-Toe game promises an enjoyable and nostalgic experience",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },

      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: toe,
    source_code_link: "https://github.com/MistbornL/tic-tac-toe",
  },
  {
    name: "D2G",
    description:
      "Welcome to our website, where innovation meets logistics excellence. As the creators behind D2G Global, we take immense pride in offering top-tier freight solutions that redefine the industry. With a focus on reliability, efficiency, and exceptional customer service, our platform is designed to ensure your cargo's seamless journey from origin to destination. Explore our specialized services, expertly crafted to meet your diverse freight needs. Join us in revolutionizing the way logistics is experienced – welcome to a new era of transportation solutions.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "EmailJS",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: d2g,
    source_code_link: "https://github.com/MistbornL/broproj",
  },
  {
    name: "Misty",
    description:
      "At Misty, I'm redefining the way people connect and share moments with each other. my platform is a vibrant community where users from all over the world come together to capture, express, and explore life's beautiful moments. With ongoing development and innovation, we're committed to making your social networking experience better every day. Join us, and let's write the next chapter together.",
    tags: [
      {
        name: "React",
        color: "blue-text-gradient",
      },
      {
        name: "Node.js",
        color: "green-text-gradient",
      },
      {
        name: "Tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: social,
    source_code_link: "https://github.com/MistbornL/social-app",
  },
];

export { services, technologies, experiences, testimonials, projects };
