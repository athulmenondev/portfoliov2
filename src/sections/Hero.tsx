import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="hero" className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-monochrome-1000">
      {/* Background Gradient Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-monochrome-400/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-monochrome-400 text-lg md:text-xl font-medium mb-4 tracking-widest uppercase">
            Software Engineer & Designer
          </h2>
          <h1 className="text-6xl md:text-8xl font-bold text-monochrome-0 tracking-tighter mb-6">
            Athul S Menon
          </h1>
          <p className="text-monochrome-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Turning complex problems into elegant, high-performance digital experiences. 
            Specializing in minimalist aesthetics and robust architecture.
          </p>
          
          <motion.div 
            className="flex flex-wrap gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            <a 
              href="#projects" 
              className="px-8 py-3 bg-monochrome-0 text-monochrome-1000 font-semibold rounded-full hover:bg-monochrome-200 transition-all duration-300"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3 border border-monochrome-700 text-monochrome-0 font-semibold rounded-full hover:bg-monochrome-800 transition-all duration-300"
            >
              Let's Talk
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-10 border-2 border-monochrome-700 rounded-full flex justify-center p-1"
      >
        <div className="w-1 h-2 bg-monochrome-0 rounded-full" />
      </motion.div>
    </section>
  );
};

export default Hero;