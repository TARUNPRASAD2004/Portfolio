import { motion } from "framer-motion"; import { Github, Mail, FileText } from "lucide-react"; import { FaJava, FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa"; import { SiSpringboot, SiJavascript } from "react-icons/si";

export default function Portfolio() { return ( <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-gray-200 font-sans">
  {/*navbar*/}
  <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md text-white flex justify-center gap-8 py-4 z-50">
  <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
  <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
  <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
</nav>
 {/* Hero Section */} 
 <section className="flex flex-col items-center justify-center text-center py-20 px-4"> <motion.img src="henry.jfif" replace with your photo path alt="Profile" className="w-36 h-36 rounded-full border-4 border-cyan-400 mb-4 transition-transform duration-300 hover:scale-110" initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} /> <motion.h1 className="text-4xl md:text-5xl font-bold text-white" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} > Tarun Prasad </motion.h1> <p className="mt-3 text-cyan-400 text-lg">Java Developer | Spring Boot | React</p> </section>

{/* Summary */}
  <section className="max-w-4xl mx-auto px-6 py-12">
    <motion.div
      className="bg-gray-900/60 rounded-2xl p-8 shadow-lg"
      whileHover={{ scale: 1.02 }}
    >
      <h2 className="text-2xl font-semibold text-white mb-4">Professional Summary</h2>
      <p className="leading-relaxed text-gray-300">
        Passionate Java Developer with strong knowledge of Core Java, Spring Boot, and full-stack
        fundamentals. Experienced in building scalable backend services and modern user interfaces
        using React. I focus on clean architecture, performance, and writing maintainable code.
      </p>
    </motion.div>
  </section>

  {/* PROJECTS */}
<section id="projects" className="max-w-4xl mx-auto px-6 py-12">
  <h2 className="text-2xl font-semibold text-white mb-8 text-center">
    Projects
  </h2>

  <div className="bg-gray-900/70 border border-gray-800 rounded-2xl p-8 hover:border-cyan-400 transition">
    <h3 className="text-xl font-semibold text-cyan-400 mb-3">
      Clothes Shopping Website
    </h3>

    <p className="text-gray-300 leading-relaxed mb-6">
      A responsive front-end clothes shopping website built using HTML, CSS,
      and JavaScript. Includes product listings, interactive UI components,
      and a clean user-friendly design focused on real-world e-commerce
      experience.
    </p>

    <a
      href="https://github.com/yourgithub/clothes-shopping-website"
      target="_blank"
      className="inline-block bg-cyan-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400 transition"
    >
      View Project
    </a>
  </div>
</section>

  {/* Skills */}
  <section id="skills" className="max-w-5xl mx-auto px-6 py-12">
    <h2 className="text-2xl font-semibold text-white mb-8 text-center">Skills</h2>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
      {[
        { name: "Java", icon: <FaJava className="text-orange-500 text-4xl mx-auto" /> },
        { name: "Spring Boot", icon: <SiSpringboot className="text-green-500 text-4xl mx-auto" /> },
        { name: "HTML", icon: <FaHtml5 className="text-orange-600 text-4xl mx-auto" /> },
        { name: "CSS", icon: <FaCss3Alt className="text-blue-500 text-4xl mx-auto" /> },
        { name: "JavaScript", icon: <SiJavascript className="text-yellow-400 text-4xl mx-auto" /> },
        { name: "React", icon: <FaReact className="text-cyan-400 text-4xl mx-auto animate-spin" /> },
      ].map((skill) => (
        <motion.div
          key={skill}
          className="bg-gray-900/70 rounded-xl p-6 text-center border border-gray-800 hover:border-cyan-400"
          whileHover={{ y: -6 }}
        >
          {skill.icon}
          <p className="mt-3 text-lg font-medium text-cyan-300">{skill.name}</p>
        </motion.div>
      ))}
    </div>
  </section>

  {/* Links */}
  <section id="contact"className="max-w-4xl mx-auto px-6 py-12">
    <h2 className="text-2xl font-semibold text-white mb-6 text-center">Connect With Me</h2>
    <div className="flex flex-col md:flex-row justify-center gap-6">
      <a
        href="https://drive.google.com/" // replace with your resume link
        target="_blank"
        className="flex items-center gap-3 bg-cyan-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-cyan-400"
      >
        <FileText /> Resume
      </a>
      <a
        href="mailto:yourmail@gmail.com" // replace email
        className="flex items-center gap-3 bg-gray-800 px-6 py-3 rounded-xl hover:bg-gray-700"
      >
        <Mail className="text-cyan-400" /> Email
      </a>
      <a
        href="https://github.com/yourgithub" // replace github
        target="_blank"
        className="flex items-center gap-3 bg-gray-800 px-6 py-3 rounded-xl hover:bg-gray-700"
      >
        <Github className="text-cyan-400" /> GitHub
      </a>
    </div>
  </section>

  {/* Footer */}
  <footer className="text-center py-8 text-gray-500">
    © 2026 Tarun Prasad · Built with React & Tailwind CSS
  </footer>
</div>

); }