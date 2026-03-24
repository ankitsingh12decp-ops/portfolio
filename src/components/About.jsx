import { useEffect, useRef, useState } from "react";

function CounterCard({ value, label }) {
  const [count, setCount] = useState(0);
  const cardRef = useRef(null);
  const hasStarted = useRef(false);

  const numericValue = parseInt(value);
  const suffix = isNaN(numericValue)
    ? ""
    : value.replace(numericValue.toString(), "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStarted.current || isNaN(numericValue)) {
          return;
        }

        hasStarted.current = true;

        let start = 0;
        const duration = 1500;
        const increment = numericValue / (duration / 16);

        const timer = setInterval(() => {
          start += increment;

          if (start >= numericValue) {
            setCount(numericValue);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 16);
      },
      { threshold: 0.4 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, [numericValue]);

  return (
    <div
      ref={cardRef}
      className="rounded-2xl border border-white/10 bg-slate-800/70 p-6 text-center shadow-lg transition duration-300 hover:-translate-y-2 hover:border-indigo-400/50 hover:shadow-indigo-500/20"
    >
      <h3 className="text-3xl font-bold text-indigo-400">
        {isNaN(numericValue) ? value : `${count}${suffix}`}
      </h3>
      <p className="mt-2 text-sm text-slate-300">{label}</p>
    </div>
  );
}

export default function About() {
  const stats = [
    { value: "5+", label: "Projects" },
    { value: "5+", label: "Certificates" },
    { value: "3★", label: "HackerRank" },
    { value: "2027", label: "Grad Year" },
  ];

const insightCards = [
  {
    icon: "📊",
    title: "Data Science & Analytics",
    desc: "Analyze, clean, and interpret complex datasets using Python, Pandas, NumPy, and visualization tools like Matplotlib and Tableau to extract meaningful insights and support data-driven decisions.",
  },
  {
    icon: "🤖",
    title: "Machine Learning",
    desc: "Build and deploy supervised and unsupervised machine learning models using scikit-learn to solve real-world problems such as prediction, classification, and clustering with optimized performance.",
  },
  {
    icon: "☁️",
    title: "Big Data & Technologies",
    desc: "Work with large-scale data processing tools including Hadoop and Apache technologies, along with SQL and cloud-based systems, to manage, process, and analyze high-volume data efficiently.",
  },
];

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 py-20 text-center md:text-left"
    >
      <div className="inline-block">
        <h2 className="text-3xl font-bold text-white md:text-4xl">About Me</h2>
        <div className="mt-2 h-1 w-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
      </div>

      <p className="mt-6 leading-8 text-slate-300">
        I am a Computer Science Engineering undergraduate at Lovely Professional University with a strong interest in{" "}
        <span className="font-semibold text-indigo-400">
          Data Science, Machine Learning, and Data-Driven Application Development
        </span>
        . I am passionate about analyzing data, building intelligent systems, and creating scalable solutions that solve real-world problems.
      </p>

      <p className="mt-4 leading-8 text-slate-300">
        I have hands-on experience with{" "}
        <span className="font-semibold text-indigo-400">
          Python, C++, Java, SQL, Pandas, NumPy, Matplotlib, scikit-learn, Tableau, Hadoop, and Apache technologies
        </span>{" "}
        through projects involving data analysis, predictive modeling, and large-scale data processing. I focus on writing clean, efficient, and maintainable code while delivering reliable and insight-driven solutions.
      </p>

      <p className="mt-4 leading-8 text-slate-300">
        I am actively seeking{" "}
        <span className="font-semibold text-indigo-400">
          Internship or Entry-Level Data Science / Machine Learning Roles
        </span>{" "}
        where I can contribute to data-driven teams, learn from industry professionals, and grow as a{" "}
        <span className="font-semibold text-indigo-400">
          Data Scientist / Machine Learning Engineer
        </span>
        .
      </p>

      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
        {stats.map((stat) => (
          <CounterCard
            key={stat.label}
            value={stat.value}
            label={stat.label}
          />
        ))}
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {insightCards.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-slate-800/50 p-6 shadow-lg transition duration-300 hover:-translate-y-2 hover:border-indigo-400/40"
          >
            <div className="mb-3 text-4xl">{item.icon}</div>
            <h3 className="mb-2 text-lg font-semibold text-white">
              {item.title}
            </h3>
            <p className="text-sm leading-7 text-slate-300">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}