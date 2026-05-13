import { motion } from 'framer-motion';

const SectionWrapper = (Component, idName) => {
  return function HOC() {
    return (
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ amount: 0.25 }}
        className="max-w-7xl mx-auto px-4 relative z-0"
        id={idName}
      >
        <span className="hash-span" id={idName}>
          &nbsp;
        </span>
        <Component />
      </motion.section>
    );
  };
};

export default SectionWrapper;
