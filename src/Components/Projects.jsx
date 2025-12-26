import { motion } from "framer-motion";

const Projects = () => {
  return (
    <section id="projects" className="py-32 max-w-6xl mx-auto px-6">
      <h2 className="text-4xl font-bold mb-10">Projects</h2>

      <motion.div
        className="bg-gray-800 p-6 rounded-xl"
        whileHover={{ scale: 1.03 }}
      >
        <h3 className="text-2xl font-semibold">Bus Management System</h3>
        <p className="text-gray-300 mt-2">
          A full-stack application for managing bus schedules and bookings.
        </p>
        <p className="mt-2 text-sm text-blue-400">
          React • FastAPI • PostgreSQL
        </p>
      </motion.div>
    </section>
  );
};

export default Projects;
