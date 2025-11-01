import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Pulse Retail Analytics and Operations',
      description: 'Comprehensive retail dashboard tracking sales, KPIs, and operational insights across 500+ stores.',
      liveUrl: 'https://retail-hub-phi.vercel.app',
      sourceUrl: 'https://github.com/Prasanth14-afk/Retail-analytics-and-operations-',
      image: '/retail analytics.JPG',
    },
    {
      title: 'Financial Analytics – Apple',
      description: 'Multi-page financial dashboard analyzing Apple\'s revenue, profitability, and valuation trends.',
      liveUrl: 'https://apple-dashboard-app.vercel.app',
      sourceUrl: 'https://github.com/Prasanth14-afk/apple-dashboard',
      image: '/apple.JPG',
    },
    {
      title: 'A/B Testing of Cookie Cats Game',
      description: 'Analytics dashboard comparing player engagement and retention between control and variant groups.',
      liveUrl: 'https://a-b-testing-app.vercel.app',
      sourceUrl: 'https://github.com/Prasanth14-afk/A-B-testing-app',
      image: '/a:b testing.JPG',
    },
    {
      title: 'Customer Booking Analytics',
      description: 'Dashboard visualizing booking trends and customer segmentation insights.',
      liveUrl: 'https://customer-booking.vercel.app',
      sourceUrl: 'https://github.com/Prasanth14-afk/Customer_booking',
      image: '/flights.jpg',
    },
    {
      title: 'Home Credit Risk Dashboard',
      description: 'Interactive dashboard evaluating loan risk profiles using demographic and financial metrics.',
      liveUrl: 'https://home-credit-risk.vercel.app',
      sourceUrl: 'https://github.com/Prasanth14-afk/Home_credit_risk',
      image: '/Home credit risk.JPG',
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" className="section-container bg-gray-50/50 dark:bg-gray-900/50">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={containerVariants}
      >
        <motion.h2 variants={itemVariants} className="section-title">
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card overflow-hidden group hover:scale-105 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-700">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                  {project.description}
                </p>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-primary text-center text-sm flex items-center justify-center space-x-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 btn-secondary text-center text-sm flex items-center justify-center space-x-2"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
