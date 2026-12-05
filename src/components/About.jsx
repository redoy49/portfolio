import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 w-full bg-[rgb(251,252,255)] text-gray-800"
    >
      <div className="w-full max-w-[1600px] mx-auto px-5 lg:px-8 xl:px-[8%]">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-[#7081C8]">
          About Me
        </h2>

        <div className="max-w-5xl mx-auto text-lg leading-relaxed text-left space-y-6 p-6 md:p-10 bg-white rounded-2xl shadow-lg border border-gray-100">
          <p>
            I&apos;m <strong className="text-[#7081C8]">Mohin Ridoy</strong>, a
            Full-Stack Web Developer based in Dhaka, Bangladesh, currently
            completing a BBA in Accounting while building production software.
          </p>

          <p>
            My core stack is{" "}
            <strong className="text-gray-900">
              Next.js, TypeScript, React, Node.js, PostgreSQL (Drizzle ORM), and
              MongoDB
            </strong>
            . I enjoy taking products from schema design to shipped interfaces,
            with recent work spanning multi-channel AI automation tools,
            serverless job queues, and Unicode-safe Bangla text engines.
          </p>

          <p>
            I care about predictable backend APIs, fast UI state updates, and
            fixing the edge cases that break real users&apos; workflows. I&apos;m
            open to full-stack developer roles in Dhaka or remote teams.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
