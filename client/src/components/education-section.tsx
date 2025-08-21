import { motion } from "framer-motion";
import { University, School, GraduationCap } from "lucide-react";

export default function EducationSection() {
  const educationData = [
    {
      id: 1,
      icon: University,
      degree: "Bachelor's Degree",
      period: "2021 - 2025",
      institution: "St. Mary's Engineering College",
      field: "Computer Science Engineering - Data Science",
      location: "Deshmukhi, Rangareddy",
      description: "Pursuing my passion for data science and software development with hands-on projects and industry-relevant coursework.",
      tags: ["Data Science", "Machine Learning", "Web Development"],
      gradient: "from-orange-500 to-red-500 dark:from-purple-500 dark:to-blue-500",
      borderColor: "border-orange-500/50 dark:border-purple-500/50",
      iconColor: "text-orange-500 dark:text-purple-400",
      dotColor: "bg-orange-500 dark:bg-purple-500",
    },
    {
      id: 2,
      icon: School,
      degree: "Intermediate",
      period: "2019 - 2021",
      institution: "New Chaitanya Junior College",
      field: "MPC (Mathematics, Physics, Chemistry)",
      location: "Himayatnagar, Hyderabad, Telangana",
      description: "Built strong analytical and problem-solving skills through comprehensive science and mathematics education.",
      tags: ["Mathematics", "Physics", "Chemistry"],
      gradient: "from-red-500 to-orange-600 dark:from-blue-500 dark:to-indigo-500",
      borderColor: "border-red-500/50 dark:border-blue-500/50",
      iconColor: "text-red-500 dark:text-blue-400",
      dotColor: "bg-red-500 dark:bg-blue-500",
    },
    {
      id: 3,
      icon: GraduationCap,
      degree: "Secondary School",
      period: "Until 2019",
      institution: "Brilliant Grammar High School",
      field: "Class X Completion",
      location: "Narayanaguda, Hyderabad, Telangana",
      description: "Developed fundamental academic skills and discovered my passion for technology and problem-solving.",
      tags: ["Academic Excellence", "Leadership"],
      gradient: "from-orange-600 to-yellow-500 dark:from-green-500 dark:to-emerald-500",
      borderColor: "border-orange-600/50 dark:border-green-500/50",
      iconColor: "text-orange-600 dark:text-green-400",
      dotColor: "bg-orange-600 dark:bg-green-500",
    },
  ];

  return (
    <section id="education" className="py-20 bg-background dark:bg-slate-900">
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
              Education Journey
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My academic path through various institutions that shaped my technical expertise
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-orange-500 to-red-500 dark:from-purple-500 dark:to-blue-500 hidden lg:block"></div>
          
          <div className="space-y-12">
            {educationData.map((edu, index) => (
              <motion.div
                key={edu.id}
                className={`flex flex-col lg:${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} items-center`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="lg:w-1/2 lg:px-12 mb-8 lg:mb-0">
                  <div className={`bg-gradient-to-br from-card to-muted p-8 rounded-2xl shadow-xl border border-border hover:${edu.borderColor} transition-all duration-300 hover:transform hover:scale-105`}>
                    <div className="flex items-center mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${edu.gradient} rounded-full flex items-center justify-center mr-4`}>
                        <edu.icon className="text-white h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground" data-testid={`text-degree-${edu.id}`}>{edu.degree}</h3>
                        <p className={`${edu.iconColor} font-medium`} data-testid={`text-period-${edu.id}`}>{edu.period}</p>
                      </div>
                    </div>
                    <h4 className="text-2xl font-bold text-foreground mb-2" data-testid={`text-institution-${edu.id}`}>{edu.institution}</h4>
                    <p className="text-muted-foreground mb-4" data-testid={`text-field-${edu.id}`}>{edu.field}</p>
                    <p className="text-sm text-muted-foreground/80 mb-4" data-testid={`text-location-${edu.id}`}>{edu.location}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {edu.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className={`px-3 py-1 bg-gradient-to-r ${edu.gradient}/20 text-foreground rounded-full text-sm`}
                          data-testid={`tag-${edu.id}-${tagIndex}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={`lg:w-1/2 lg:px-12`}>
                  <div className={`text-center ${index % 2 === 0 ? 'lg:text-left' : 'lg:text-right'}`}>
                    <div className={`w-6 h-6 ${edu.dotColor} rounded-full mx-auto ${index % 2 === 0 ? 'lg:mx-0' : 'lg:ml-auto lg:mr-0'} mb-4 shadow-lg`}></div>
                    <h5 className="text-lg font-semibold text-foreground mb-2">
                      {index === 0 ? 'Current Studies' : index === 1 ? 'Foundation Years' : 'Early Excellence'}
                    </h5>
                    <p className="text-muted-foreground" data-testid={`text-description-${edu.id}`}>{edu.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
