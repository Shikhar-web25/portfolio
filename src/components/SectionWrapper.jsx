import { motion } from 'framer-motion';

const SectionWrapper = (Component, idName) => {
  return function HOC() {
    return (
      <motion.section
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-7xl mx-auto px-6 py-16 sm:py-24 relative z-0 scroll-mt-20"
        id={idName}
      >
        <Component />
      </motion.section>
    );
  };
};

export default SectionWrapper;
