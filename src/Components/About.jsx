import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="max-w-5xl mx-auto py-32 px-6">
      <motion.h2
        className="text-4xl font-bold mb-6"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
      >
        About Me
      </motion.h2>

      <motion.p
        className="text-gray-300 text-lg"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        I am a passionate web developer who loves building beautiful,
        performant, and user-friendly web applications using React and
        modern technologies.
      </motion.p>
    </section>
  );
};

export default About;
