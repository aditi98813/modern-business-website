import careerImg from "../assets/career.png";

function Careerblog() {
  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Image */}
        <img
          src={careerImg}
          alt="Career Blog"
          className="w-full h-auto object-contain mb-8"
        />

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          How to Start a Career in IT in 2026: A Practical Roadmap
        </h1>

        <p className="text-gray-500 mb-8">Blog Post</p>

        {/* Content */}
        <div className="text-gray-700 leading-7 space-y-4">
          <p>
            Starting a career in IT today is exciting but can feel overwhelming
            because of the many roles, tools, and learning paths available. This
            guide breaks down a practical roadmap you can follow whether you’re
            a student, a career-changer, or someone returning to work after a
            break. Follow these steps to build skills that employers value and
            land your first IT role.
          </p>

          <h2 className="text-xl font-semibold mt-6">1. Choose a focus area</h2>

          <p>
            - Software development: building applications, web apps, and
            services. - DevOps/cloud engineering: CI/CD, automation, and cloud
            platforms like AWS/Azure/GCP. - Data science/analytics: statistics,
            machine learning, and data visualization. - Cybersecurity:
            protecting systems, threat detection, and incident response. - IT
            support/ops: helpdesk, system administration, and network basics.
            Pick one area to start. You can pivot later, but initial focus helps
            you gain depth.
          </p>

          <h2 className="text-xl font-semibold mt-6">
            2. Learn the fundamentals
          </h2>

          <p>
            - Computer science basics: algorithms, data structures, and system
            design concepts. - Networking and operating systems: TCP/IP, DNS,
            Linux/Windows administration. - Programming: start with one language
            (Python for general use, JavaScript for web, or Java/C# for
            enterprise). Use free and paid resources: online courses (Coursera,
            edX, Udemy), tutorials, and books.
          </p>

          <h2 className="text-xl font-semibold mt-6">
            3. Build practical skills
          </h2>

          <p>
            - Hands-on projects: build small apps, automate tasks, analyze
            datasets, or secure a lab environment. - Version control: learn Git
            and host code on GitHub or GitLab. - Cloud practice: use free tiers
            on AWS/Azure/GCP and follow guided labs. Aim for 3–6 portfolio
            projects that show end-to-end skills.
          </p>
          <h2 className="text-xl font-semibold mt-6">
            4. Gain credentials (optional but helpful)
          </h2>
          <p>
            - Certifications: AWS Certified Cloud Practitioner, CompTIA
            A+/Network+/Security+, Google Data Analytics, or vendor-specific
            certs depending on your focus. - Bootcamps and university courses:
            accelerate learning and get career support. Certs can help get past
            resume filters, but real projects matter most.
          </p>
          <h2 className="text-xl font-semibold mt-6">
            5. Prepare job-ready materials (optional but helpful)
          </h2>
          <p>
            - Resume: clear, concise, achievement-focused bullet points.
            Highlight projects, technologies, and measurable outcomes. -
            LinkedIn: complete profile, a professional photo, and project
            descriptions. - Portfolio site: host projects, code links, demos,
            and a short bio.
          </p>
          <h2 className="text-xl font-semibold mt-6">
            6. Gain experience (optional but helpful)
          </h2>
          <p>
            - Internships and apprenticeships: great for first roles. -
            Freelance or volunteer: small paid gigs, open-source contributions,
            or non-profit projects. - Networking: meetups, online communities,
            alumni, and informational interviews.
          </p>
          <h2 className="text-xl font-semibold mt-6">
            7. Interview preparation
          </h2>
          <p>
            - Technical interviews: practice coding problems (LeetCode,
            HackerRank) and system design basics. - Behavioral interviews:
            prepare STAR-format stories for teamwork, problem-solving, and
            learning. - Mock interviews: get feedback from peers or mentors.
          </p>
          <h2 className="text-xl font-semibold mt-6">
            8. Keep learning and adapt
          </h2>
          <p>
            - Follow industry blogs, newsletters, and YouTube channels. - Track
            trends: AI/ML, cloud-native, cybersecurity automation, and developer
            experience. - Continuous improvement: learn new tools, refresh
            fundamentals, and expand your portfolio.
          </p>
          <h2 className="text-xl font-semibold mt-6">
            Example 3-month plan (beginner)
          </h2>
          <p>
            - Month 1: Learn Python basics, Git, and Linux commands; build a
            small script project. - Month 2: Build a web app or data project;
            deploy it on a cloud free tier; document it. - Month 3: Create
            resume and LinkedIn, apply for internships, and practice interview
            problems.
          </p>
          <h2 className="text-xl font-semibold mt-6">Final tip</h2>
          <p>
            Focus on consistent, small wins: daily practice, weekly project
            progress, and monthly networking. Employers hire people who can
            learn, communicate, and solve problems—not just those with perfect
            resumes.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Careerblog;
