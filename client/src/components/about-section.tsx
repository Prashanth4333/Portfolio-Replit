import { motion } from "framer-motion";
import { GraduationCap, Code, TrendingUp } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
              <p>
                I'm Prashanth, a dedicated Computer Science Engineering student at St. Mary's Engineering College, graduating in 2025. My specialization in Data Science drives my passion for transforming complex data into meaningful insights and building innovative web applications.
              </p>
              <p>
                With a strong foundation in modern web technologies and programming languages, I enjoy creating responsive, user-friendly applications that solve real-world problems. My journey in technology is fueled by curiosity and a constant desire to learn and adapt to emerging trends.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new frameworks, working on personal projects, or analyzing data patterns to uncover hidden stories. I believe in the power of technology to make a positive impact on society.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="bg-gradient-to-r from-purple-500/20 to-blue-500/20 px-4 py-2 rounded-full border border-purple-500/30">
                <GraduationCap className="inline h-4 w-4 mr-2 text-purple-400" />
                <span className="text-sm font-medium">Data Science Specialist</span>
              </div>
              <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 px-4 py-2 rounded-full border border-blue-500/30">
                <Code className="inline h-4 w-4 mr-2 text-blue-400" />
                <span className="text-sm font-medium">Full Stack Developer</span>
              </div>
              <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 px-4 py-2 rounded-full border border-green-500/30">
                <TrendingUp className="inline h-4 w-4 mr-2 text-green-400" />
                <span className="text-sm font-medium">Problem Solver</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=800" 
                alt="Professional headshot" 
                className="w-full h-auto object-cover" 
                data-testid="image-about"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
            </div>
            
            {/* Floating stats */}
            <motion.div 
              className="absolute -top-6 -right-6 bg-gradient-to-r from-purple-500 to-blue-500 p-6 rounded-2xl shadow-xl"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-white" data-testid="text-graduate-year">2025</div>
                <div className="text-sm text-purple-100">Graduate</div>
              </div>
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-6 -left-6 bg-gradient-to-r from-blue-500 to-indigo-500 p-6 rounded-2xl shadow-xl"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-white" data-testid="text-specialization">CS</div>
                <div className="text-sm text-blue-100">Data Science</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
