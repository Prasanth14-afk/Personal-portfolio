import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe, Mail } from 'lucide-react';

const About = () => {
  const quickFacts = [
    { icon: MapPin, text: 'Based in India' },
    { icon: Globe, text: 'Open to Remote / Freelance' },
    { icon: Mail, text: 'pras14001@gmail.com' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="section-container bg-gray-50/50 dark:bg-gray-900/50">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          About Me
        </motion.h2>

        <div className="max-w-4xl mx-auto space-y-6">
          <motion.div variants={itemVariants} className="space-y-4 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
            <p>
              I'm a passionate <span className="font-semibold text-primary">Business & Data Analyst</span> focused on turning complex data into clear, actionable business insights.
            </p>
            <p>
              My objective is to bridge analytics and decision-making by designing dashboards, automations, and visual stories that help businesses grow smarter and faster.
            </p>
            <p>
              Skilled in <span className="font-semibold">SQL, Python, Power BI, Tableau, and Looker Studio</span> — I specialize in building data pipelines, analyzing customer behavior, and developing KPI dashboards that improve performance and efficiency.
            </p>
            <p>
              I believe great analytics start with great questions, and my goal is to make every dataset tell a meaningful story.
            </p>
          </motion.div>

          {/* Quick Facts */}
          <motion.div
            variants={itemVariants}
            className="grid md:grid-cols-3 gap-4 pt-8"
          >
            {quickFacts.map((fact, index) => (
              <div
                key={index}
                className="card p-6 flex items-center space-x-4 hover:scale-105 transition-transform duration-300"
              >
                <div className="p-3 bg-primary/10 rounded-lg">
                  <fact.icon className="w-6 h-6 text-primary" />
                </div>
                <p className="font-medium">{fact.text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
