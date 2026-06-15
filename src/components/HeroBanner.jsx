import { motion } from "framer-motion";

export default function HeroBanner() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 30
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      className="
      rounded-3xl
      p-10
      bg-gradient-to-r
      from-orange-500
      to-orange-700
      shadow-xl
    "
    >
      <h1
        className="
        text-5xl
        font-black
      "
      >
        Basketball IQ Pro
      </h1>

      <p
        className="
        mt-4
        text-xl
      "
      >
        Learn Basketball Like
        A Professional
      </p>

      <button
        className="
        mt-6
        bg-black
        px-6
        py-3
        rounded-xl
        hover:scale-105
        transition
      "
      >
        Start Learning
      </button>
    </motion.section>
  );
}