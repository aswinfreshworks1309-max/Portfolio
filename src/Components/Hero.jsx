import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="h-screen flex items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl font-bold">
          Hi, I'm <span className="text-blue-400">Aswin</span>
        </h1>
        <p className="mt-4 text-xl text-gray-300">
          Frontend Developer • React • UI Lover
        </p>
      </motion.div>
    </section>
  );
};

export default Hero;
