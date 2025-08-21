import { motion } from "framer-motion";
import { Code, Laptop, Palette } from "lucide-react";

export default function SkillsSection() {
  const technicalSkills = [
    { name: "HTML/CSS", level: "Advanced", progress: 92 },
    { name: "JavaScript", level: "Intermediate", progress: 80 },
    { name: "React.js", level: "Intermediate", progress: 75 },
    { name: "Node.js", level: "Basic", progress: 60 },
    { name: "Tailwind CSS", level: "Advanced", progress: 85 },
    { name: "Bootstrap", level: "Intermediate", progress: 80 },
  ];

  return (
    <section id="skills" className="py-20 bg-muted/30 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-400 dark:to-blue-400 bg-clip-text text-transparent">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Technical Skills */}
          <motion.div
            className="bg-gradient-to-br from-card to-muted p-8 rounded-2xl shadow-xl border border-border hover:border-orange-500/50 dark:hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-500 dark:to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Code className="text-white h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2" data-testid="text-technical-skills">Technical Skills</h3>
              <p className="text-muted-foreground">Frontend & Backend Technologies</p>
            </div>
            
            <div className="space-y-4">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-foreground font-medium" data-testid={`text-skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                      {skill.name}
                    </span>
                    <span className="text-orange-500 dark:text-purple-400 text-sm" data-testid={`text-level-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                      {skill.level}
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <motion.div
                      className="bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-500 dark:to-pink-500 h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          {/* Programming Skills */}
          <motion.div
            className="bg-gradient-to-br from-card to-muted p-8 rounded-2xl shadow-xl border border-border hover:border-red-500/50 dark:hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-orange-600 dark:from-blue-500 dark:to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Laptop className="text-white h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2" data-testid="text-programming-skills">Programming Skills</h3>
              <p className="text-muted-foreground">Data Science & Development</p>
            </div>
            
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-red-500 to-orange-600 dark:from-blue-500 dark:to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="text-white text-3xl font-bold" data-testid="text-python-icon">Py</span>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2" data-testid="text-python">Python</h4>
                <p className="text-muted-foreground text-sm mb-4">
                  Primary language for data science, machine learning, and backend development
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <span className="px-3 py-1 bg-orange-500/20 text-orange-600 dark:bg-blue-500/20 dark:text-blue-300 rounded-full text-xs">Data Analysis</span>
                  <span className="px-3 py-1 bg-red-500/20 text-red-600 dark:bg-cyan-500/20 dark:text-cyan-300 rounded-full text-xs">ML</span>
                  <span className="px-3 py-1 bg-orange-600/20 text-orange-700 dark:bg-indigo-500/20 dark:text-indigo-300 rounded-full text-xs">Web APIs</span>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="text-center p-4 bg-muted/50 rounded-xl">
                  <div className="text-blue-400 text-2xl mb-2">📊</div>
                  <p className="text-white font-medium text-sm">Data Processing</p>
                </div>
                <div className="text-center p-4 bg-muted/50 rounded-xl">
                  <div className="text-cyan-400 text-2xl mb-2">📈</div>
                  <p className="text-white font-medium text-sm">Visualization</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          {/* Design Tools */}
          <motion.div
            className="bg-gradient-to-br from-card to-muted p-8 rounded-2xl shadow-xl border border-border hover:border-orange-600/50 dark:hover:border-green-500/50 transition-all duration-300 hover:transform hover:scale-105"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-600 to-yellow-500 dark:from-green-500 dark:to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Palette className="text-white h-8 w-8" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2" data-testid="text-design-tools">Design Tools</h3>
              <p className="text-muted-foreground">UI/UX & Data Visualization</p>
            </div>
            
            <div className="space-y-6">
              <div className="design-tool-item">
                <div className="flex items-center p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 dark:from-purple-500 dark:to-pink-500 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-white text-xl font-bold">F</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-foreground font-bold" data-testid="text-figma">Figma</h4>
                    <p className="text-muted-foreground text-sm">UI/UX Design & Prototyping</p>
                  </div>
                  <div className="text-orange-500 dark:text-green-400">
                    <span data-testid="text-figma-rating">★★★★☆</span>
                  </div>
                </div>
              </div>
              
              <div className="design-tool-item">
                <div className="flex items-center p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-600 dark:from-yellow-500 dark:to-orange-500 rounded-lg flex items-center justify-center mr-4">
                    <span className="text-white text-xl">📊</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-foreground font-bold" data-testid="text-powerbi">Power BI</h4>
                    <p className="text-muted-foreground text-sm">Data Analytics & Visualization</p>
                  </div>
                  <div className="text-red-500 dark:text-green-400">
                    <span data-testid="text-powerbi-rating">★★★★★</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="text-center p-3 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 dark:from-green-500/20 dark:to-emerald-500/20 rounded-lg border border-orange-500/30 dark:border-green-500/30">
                  <div className="text-orange-500 dark:text-green-400 text-lg mb-2">🎨</div>
                  <p className="text-foreground font-medium text-xs">Design Systems</p>
                </div>
                <div className="text-center p-3 bg-gradient-to-r from-red-500/20 to-orange-600/20 dark:from-emerald-500/20 dark:to-teal-500/20 rounded-lg border border-red-500/30 dark:border-emerald-500/30">
                  <div className="text-red-500 dark:text-emerald-400 text-lg mb-2">📈</div>
                  <p className="text-foreground font-medium text-xs">Data Insights</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
