import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Core Analytics',
      skills: ['Python', 'SQL', 'Excel', 'Statistics'],
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Visualization',
      skills: ['Power BI', 'Tableau', 'Looker Studio', 'Matplotlib', 'Seaborn'],
      color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
    },
    {
      title: 'Data Analysis & Modeling',
      skills: ['Pandas', 'NumPy', 'scikit-learn (basic)'],
      color: 'bg-green-500/10 text-green-600 dark:text-green-400',
    },
    {
      title: 'Business Tools',
      skills: ['KPI Dashboards', 'Reporting Automation', 'PowerPoint'],
      color: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
    },
    {
      title: 'Soft Skills',
      skills: ['Problem Solving', 'Data Storytelling', 'Communication'],
      color: 'bg-primary/10 text-primary',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <section id="skills" className="section-container">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Skills & Tools
        </motion.h2>

        <div className="max-w-6xl mx-auto space-y-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className="card p-6"
            >
              <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 hover:scale-105 ${category.color}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
