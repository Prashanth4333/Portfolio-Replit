import { motion } from "framer-motion";
import { GraduationCap, Code, TrendingUp, Download, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AboutSection() {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Prashanth_Chittimalla_Resume.pdf';
    link.click();
  };

  const handleViewResume = () => {
    window.open('/resume.pdf', '_blank');
  };

  return (
    <section id="about" className="py-20 bg-muted/30 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <div className="space-y-6 text-muted-foreground dark:text-gray-300 text-lg leading-relaxed">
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
              <div className="bg-gradient-to-r from-orange-500/20 to-red-500/20 dark:from-purple-500/20 dark:to-blue-500/20 px-4 py-2 rounded-full border border-orange-500/30 dark:border-purple-500/30">
                <GraduationCap className="inline h-4 w-4 mr-2 text-orange-500 dark:text-purple-400" />
                <span className="text-sm font-medium text-foreground">Data Science Specialist</span>
              </div>
              <div className="bg-gradient-to-r from-red-500/20 to-orange-600/20 dark:from-blue-500/20 dark:to-indigo-500/20 px-4 py-2 rounded-full border border-red-500/30 dark:border-blue-500/30">
                <Code className="inline h-4 w-4 mr-2 text-red-500 dark:text-blue-400" />
                <span className="text-sm font-medium text-foreground">Full Stack Developer</span>
              </div>
              <div className="bg-gradient-to-r from-orange-600/20 to-yellow-500/20 dark:from-green-500/20 dark:to-emerald-500/20 px-4 py-2 rounded-full border border-orange-600/30 dark:border-green-500/30">
                <TrendingUp className="inline h-4 w-4 mr-2 text-orange-600 dark:text-green-400" />
                <span className="text-sm font-medium text-foreground">Problem Solver</span>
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
            <div className="bg-gradient-to-br from-card to-muted p-8 rounded-2xl shadow-xl border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-6 text-center">My Resume</h3>
              
              {/* Resume Preview */}
              <div className="mb-6">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-500 dark:to-blue-500 p-1 rounded-xl">
                  <div className="bg-card rounded-lg p-6">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-500 dark:to-blue-500 rounded-full flex items-center justify-center mx-auto">
                        <GraduationCap className="text-white h-8 w-8" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-foreground">Prashanth Chittimalla</h4>
                        <p className="text-muted-foreground">Computer Science Engineering</p>
                        <p className="text-sm text-muted-foreground">Data Science Specialist</p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="text-center">
                          <div className="font-semibold text-foreground">Experience</div>
                          <div className="text-muted-foreground">Full Stack Intern</div>
                        </div>
                        <div className="text-center">
                          <div className="font-semibold text-foreground">Projects</div>
                          <div className="text-muted-foreground">3+ Major Projects</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Resume Actions */}
              <div className="space-y-3">
                <Button
                  onClick={handleViewResume}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 dark:from-purple-500 dark:to-blue-500 dark:hover:from-purple-600 dark:hover:to-blue-600 text-white"
                  data-testid="button-view-resume"
                >
                  <Eye className="mr-2 h-4 w-4" />
                  View Resume
                </Button>
                <Button
                  onClick={handleDownloadResume}
                  variant="outline"
                  className="w-full border-orange-500/30 hover:bg-orange-500/10 dark:border-purple-500/30 dark:hover:bg-purple-500/10"
                  data-testid="button-download-resume"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </div>
            </div>
            
            {/* Floating stats */}
            <motion.div 
              className="absolute -top-6 -right-6 bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-500 dark:to-blue-500 p-6 rounded-2xl shadow-xl"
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
                <div className="text-sm text-orange-100 dark:text-purple-100">Graduate</div>
              </div>
            </motion.div>
            
            <motion.div 
              className="absolute -bottom-6 -left-6 bg-gradient-to-r from-red-500 to-orange-600 dark:from-blue-500 dark:to-indigo-500 p-6 rounded-2xl shadow-xl"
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
                <div className="text-sm text-red-100 dark:text-blue-100">Data Science</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
