import { motion } from 'framer-motion';

const AboutSection = () => {
  return (
    <section id="about" className="relative py-32 px-6 bg-monochrome-950 min-h-screen flex items-center justify-center">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-monochrome-200 space-y-6"
        >
          <h2 className="text-5xl font-bold text-monochrome-0 tracking-tight">
            More Than Code
          </h2>
          <p className="text-lg leading-relaxed">
            I'm a fervent believer in the power of clean architecture and thoughtful design. My journey into software engineering is fueled by a passion for creating elegant solutions to complex problems, always with a focus on user experience and performance.
          </p>
          <p className="text-lg leading-relaxed">
            From crafting intuitive interfaces to optimizing backend logic, I thrive on the challenge of building digital products that are not only functional but also delightful to use. I'm constantly exploring new technologies and methodologies to stay at the forefront of innovation.
          </p>
          <a 
            href="#projects" 
            className="inline-block px-8 py-3 border border-monochrome-700 text-monochrome-0 font-semibold rounded-full hover:bg-monochrome-800 transition-all duration-300"
          >
            Discover My Work
          </a>
        </motion.div>

        {/* Image/Graphic */}
        <motion.div
          className="relative w-full h-[500px] rounded-lg overflow-hidden shadow-xl border border-monochrome-800"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Placeholder for a dynamic graphic or personal image */}
          <div className="absolute inset-0 bg-gradient-to-br from-monochrome-800 to-monochrome-700 flex items-center justify-center text-monochrome-400 text-xl font-mono">
            {/* You can add an image tag here later */}
            graphic placeholder
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;