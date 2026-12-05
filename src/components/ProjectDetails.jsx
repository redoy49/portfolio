// ProjectDetails.jsx
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { FaLink, FaArrowLeft, FaGithub } from "react-icons/fa";
import { HiOutlineLightBulb } from "react-icons/hi";
import { motion as Motion } from "framer-motion";
import { projects } from "../data/projects";

const ProjectDetails = () => {
  const { name } = useParams();
  const project = projects.find((p) => p.slug === name) || null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [name]);

  if (!project)
    return (
      <div className="w-full h-screen flex items-center justify-center text-2xl text-red-500">
        Project not found.
      </div>
    );

  // Framer Motion Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    hover: { scale: 1.03, transition: { type: "spring", stiffness: 400, damping: 10 } },
  };

  return (
    <Motion.section
      className="w-full max-w-[1200px] mx-auto px-5 py-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Back Button */}
      <Motion.div variants={itemVariants} whileHover={{ x: -5 }} className="mb-6 inline-block">
        <HashLink
          smooth
          to="/#projects"
          className="inline-flex items-center gap-2 text-[#7081C8] hover:underline"
        >
          <FaArrowLeft /> Back to Projects
        </HashLink>
      </Motion.div>

      {/* Project Title */}
      <Motion.h1
        className="text-3xl md:text-4xl font-bold mb-6 text-[#7081C8]"
        variants={itemVariants}
      >
        {project.name}
      </Motion.h1>

      {/* Project Image */}
      {project.image_url && (
        <Motion.img
          src={project.image_url}
          alt={project.name}
          className="w-full rounded-lg mb-6 object-contain aspect-video"
          variants={itemVariants}
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        />
      )}

      {/* Description */}
      <Motion.p
        className="text-gray-700 text-lg mb-6 leading-relaxed"
        variants={itemVariants}
      >
        {project.description}
      </Motion.p>

      {/* Tech Stack */}
      <Motion.div className="mb-6" variants={containerVariants}>
        <h3 className="text-xl font-semibold text-[#7081C8] mb-3">Technologies Used</h3>
        <div className="flex flex-wrap gap-2">
          {project.tech_stack?.map((tech, i) => (
            <Motion.span
              key={i}
              className="px-3 py-1 bg-gray-200 rounded-full text-sm font-medium"
              variants={itemVariants}
              whileHover={{ scale: 1.1 }}
            >
              {tech}
            </Motion.span>
          ))}
        </div>
      </Motion.div>

      {/* Live & GitHub Links */}
      <Motion.div className="flex flex-wrap gap-4 mb-10" variants={itemVariants}>
        {project.live_link && (
          <a
            href={project.live_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#7081C8] hover:bg-[#5a6bb5] text-white px-4 py-2 rounded-full transition"
          >
            <FaLink /> Live Site
          </a>
        )}
        {project.github_link && (
          <a
            href={project.github_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition"
          >
            <FaGithub /> {project.github_server_link ? "GitHub Client" : "GitHub Code"}
          </a>
        )}
        {project.github_server_link && (
          <a
            href={project.github_server_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-full transition"
          >
            <FaGithub /> GitHub Server
          </a>
        )}
      </Motion.div>

      {/* Challenges & Future Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {project.challenges && (
          <Motion.div
            className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex flex-col h-full"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            <h3 className="text-xl font-semibold text-[#7081C8] mb-4 border-b pb-2 border-gray-200">
              Challenges Faced
            </h3>
            <ul className="text-base text-gray-700 space-y-2 flex-grow">
              {project.challenges.map((ch, i) => (
                <li key={i} className="flex items-start gap-2">
                  <HiOutlineLightBulb className="mt-1 text-[#7081C8] flex-shrink-0" />
                  <span>{ch}</span>
                </li>
              ))}
            </ul>
          </Motion.div>
        )}

        {project.future_plans && (
          <Motion.div
            className="bg-white p-6 rounded-lg shadow-md border border-gray-100 flex flex-col h-full"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
          >
            <h3 className="text-xl font-semibold text-[#7081C8] mb-4 border-b pb-2 border-gray-200">
              Future Improvements
            </h3>
            <ul className="text-base text-gray-700 space-y-2 flex-grow">
              {project.future_plans.map((fp, i) => (
                <li key={i} className="flex items-start gap-2">
                  <HiOutlineLightBulb className="mt-1 text-[#7081C8] flex-shrink-0" />
                  <span>{fp}</span>
                </li>
              ))}
            </ul>
          </Motion.div>
        )}
      </div>
    </Motion.section>
  );
};

export default ProjectDetails;
