import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useTheme } from "./ThemeContext";
import ResumePage from "./components/Resume";

const FEATURED_REPOS = [
  "EV-Range-Prediction-System"   // 👈 ADD THIS
];

const PROJECT_DETAILS = {
"EV-Range-Prediction-System": {
  title: "Electric Vehicle Range Prediction System",
  description:
    "A machine learning-based system designed to predict electric vehicle driving range using multiple regression models. It includes data preprocessing, feature engineering, and comparative model evaluation to improve prediction accuracy and reduce range anxiety.",
  tech: [
    "Python",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Scikit-Learn",
    "Machine Learning"
  ],
  demoLink: "",
  image:
    "https://www.avl.com/sites/default/files/styles/social_media/public/2023-01/gl_iodp_image_avl_battery_lifecycle_management_visual.png.jpg?h=d1cb525d&itok=qDQhXjgM",
},
};

export default function App() {
  const [projects, setProjects] = useState([]);
  const { theme } = useTheme();

  useEffect(() => {
    async function fetchProjects() {
      try {
        const response = await fetch(
  "https://api.github.com/users/ankitsingh12decp-ops/repos?per_page=50"
);

        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }

        const repos = await response.json();

        const filteredProjects = repos
          .filter((repo) => FEATURED_REPOS.includes(repo.name))
          .map((repo) => {
            const customData = PROJECT_DETAILS[repo.name] || {};

            return {
              title: customData.title || repo.name.replace(/-/g, " "),
              description:
                customData.description ||
                repo.description ||
                "Check out this project on GitHub",
              tech: customData.tech || [repo.language || "Project"],
              githubLink: repo.html_url,
              demoLink: customData.demoLink || repo.homepage || repo.html_url,
              image: customData.image || null,
            };
          });

        const sortedProjects = FEATURED_REPOS.map((repoName) =>
          filteredProjects.find((project) =>
            project.githubLink.includes(repoName)
          )
        ).filter(Boolean);

        setProjects(sortedProjects);
      } catch (error) {
        console.error("Error fetching projects:", error);

        const fallbackProjects = FEATURED_REPOS.map((repoName) => {
          const customData = PROJECT_DETAILS[repoName] || {};

          return {
            title: customData.title || repoName.replace(/-/g, " "),
            description: customData.description || "GitHub Project",
            tech: customData.tech || ["Project"],
            githubLink: `https://github.com/ankitsingh12decp-ops/${repoName}`,
            demoLink:
              customData.demoLink ||
              `https://github.com/ankitsingh12ap/${repoName}`,
            image: customData.image || null,
          };
        });

        setProjects(fallbackProjects);
      }
    }

    fetchProjects();
  }, []);

  const containerClass =
    theme === "dark"
      ? "relative bg-slate-950 text-slate-100"
      : "relative bg-white text-slate-900";

  return (
    <main className={containerClass}>
      <Navbar />

      <Routes>
        {/* HOME */}
        <Route
          path="*"
          element={
            <>
              <Hero />
              <About />
              <Skills />
              <Projects projects={projects} />
              <Certifications />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* RESUME */}
        <Route path="/resume" element={<ResumePage />} />
      </Routes>
    </main>
  );
}