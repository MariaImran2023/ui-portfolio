import newsapp from '../assets/newsApp.png';
import firebase from '../assets/firebase.png';
import port from '../assets/portfolio.png';
import n from '../assets/n.png';
import career from '../assets/career.png';
import smart from '../assets/smart.png';
import i2c from '../assets/i2c.png';

export const PROJECTS = [
    {
      title: "Netflix Movie/TV Show Recommender",
      image: n,
      description: "A web-based system to recommend similar Netflix shows and movies using K-Means clustering. The show and movie data was preprocessed and analyzed based on genre, rating, and duration (number of seasons and minutes). A Flask backend was built to handle predictions and served through a RESTful API. The frontend was designed in React.js with a responsive interface, form-based input, and dynamic results display. The backend was deployed on Railway, while the frontend was made publicly accessible via Vercel.",
      technologies: ["Python", "Flask", "React.js", "Pandas", "Scikit-learn", "Seaborn"],
      github: ["https://github.com/MariaImran2023/netflix-recommender"],
      live: ['https://netflix-recommender-five.vercel.app/']
    },
    {
      title: "Career Path Recommender Web App",
      image: career,
      description: "A web application that suggests career paths based on user-entered skills. Real-world job data was collected and preprocessed, and a custom matching algorithm was created to rank suitable roles. A Flask API powered the backend logic, and Plotly was used for data visualization on the frontend. The application was deployed with the backend on Railway and the frontend on Vercel",
      technologies: ["Flask", "Python", "Pandas", "React JS", "Plotly"],
      github: ["https://github.com/MariaImran2023/i2c-frontend"],
      live: ['https://i2c-frontend-23d3.vercel.app/']
    },
    {
      title: "i2c Interface",
      image: i2c,
      description: "A pixel-perfect, accessibility-compliant responsive web interface developed based on a provided Figma design. The UI was implemented using React.js with strict adherence to W3C HTML validation and WCAG AA accessibility standards (cleared with AxeTool). It includes a fully functional slider component, form with native JavaScript validation (no external libraries), and local storage support to persist submission state and prevent duplicate entries.",
      technologies: ["React.js", "JavaScript", "HTML5", "CSS3", "Local Storage", "Accessibility (WCAG AA)"],
      github: ["https://github.com/MariaImran2023/netflix-recommender"],
      live: ['https://netflix-recommender-five.vercel.app/']
    },
    {
      title: "Smart-Hire: AI-Based Recruitment Platform",
      image: smart,
      description: "An intelligent recruitment system that uses NLP and AI to automate and improve hiring. A CV parser was developed using spaCy and SBERT embeddings for efficient job-candidate matching. The platform also features a job posting engine, a unbiased ranking algorithm, and feedback functionality. PostgreSQL handled database operations, and Flask RESTful APIs supported communication with the React.js frontend. Automated messaging was integrated to improve the recruitment workflow",
      technologies: ["Python", "Flask", "PostgreSQL", "React JS", "spaCy", "SBERT"],
    },
    {
      title: "News App",
      image: newsapp,
      description: "The News App, developed using React JS, fetches daily updated news from NewsAPI and presents them in a structured manner. Users can switch between various news categories, including General, Business, Entertainment, Health, Science, Sports, and Technology. The app features dark and light mode options, infinite scroll for continuous browsing, and a loading indicator for a smoother experience. It incorporates both class-based and function-based components to demonstrate a versatile approach to React development.",
      technologies: ["HTML", "CSS", "JavaScript", "React JS", "News API"],
      github: ["https://github.com/MariaImran2023/NewsApp-Function-Based-Components-React"],
    },
    {
      title: "SignUp using Firebase",
      image: firebase,
      description: "This project implements a user authentication system using Firebase, enabling users to sign up, log in, and reset their passwords. It adds user data to Firebase upon registration and handles various authentication errors with clear, custom messages. Errors include issues like duplicate emails, invalid email formats, and weak passwords. The password reset functionality also includes specific error handling for invalid emails and non-existent users, ensuring a smooth and user-friendly experience.",
      technologies: ["HTML", "CSS", "JavaScript", "React JS", "Firebase Authentication", "Firebase SDK"],
      github: "https://github.com/MariaImran2023/signup-login-and-reset-using-firebase"
    },
    {
      title: "Portfolio Website",
      image: port,
      description: "This personal portfolio website is designed to showcase my experience, skills, projects, and contact information. It features a well-organized layout that highlights my professional journey, technical expertise, and key projects.",
      technologies: ["HTML", "Tailwind CSS", "React JS", "JavaScript"],
      github: "https://github.com/MariaImran2023/Portfolio-website"
    },
];

