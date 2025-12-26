import { motion } from "framer-motion";

const skills = ["HTML", "CSS", "JavaScript", "React", "FastAPI", "PostgreSQL"];

const Skills = () => {
  return (
    <section id="skills" className="py-32 bg-gray-800">
      <h2 className="text-4xl text-center font-bold mb-10">Skills</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto px-6">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1 }}
            className="bg-gray-900 p-6 rounded-xl text-center shadow-lg"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
