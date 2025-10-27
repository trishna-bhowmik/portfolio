import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-12 px-6 text-gray-800">
      <h2 className="text-3xl font-bold mb-6">About Me</h2>
      <div className="space-y-4 text-lg leading-relaxed">
        <p>
          Hi! I'm <span className="font-semibold text-blue-600">Trishna Bhowmik</span>, 
          a 21-year-old aspiring and passionate <span className="font-semibold">Software Developer</span> 
          from <span className="text-gray-700 font-medium">Agartala, Tripura, India</span>.
          I’m deeply curious about how mathematics and logic shape the world of technology, 
          and I love transforming ideas into impactful digital experiences.
        </p>

        <p>
          I’m currently pursuing my <span className="font-semibold">Bachelor’s degree of Engineering in Computational Mathematics</span> 
          where I’ve developed a strong foundation in programming, algorithms, and system design. 
          My earlier schooling at <span className="font-medium">Baikhora Higher Secondary School</span> 
          built my love for problem-solving and analytical thinking, which naturally led me into coding.
        </p>

        <p>
          At present, I’m exploring the world of <span className="font-semibold">Machine Learning and software development</span> — 
          particularly <span className="font-medium">graph-based models, recommender systems</span> 
          and I’m also passionate about building efficient, user-focused web applications 
          and backend systems that blend creativity with data-driven logic.
        </p>

        <p>
          When I’m not coding, you’ll often find me reading about emerging tech trends, 
          exploring UI/UX design ideas, or solving brain-teasing math problems. 
          I also enjoy sketching, writing, listening to instrumental music — 
          they keep my creativity alive and anchoring also.
        </p>

        <div className="mt-6">
          <h3 className="text-2xl font-semibold mb-3">Tech Stack</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li><strong>Languages:</strong>C++, C, Python, JavaScript, SQL</li>
            <li><strong>Frameworks & Libraries:</strong> React, Node.js, Express, Flask, Spring Boot, Tailwind CSS</li>
            <li><strong>Machine Learning:</strong> Scikit-learn, TensorFlow, PyTorch</li>
            <li><strong>Databases:</strong> MongoDB, MySQL</li>
            <li><strong>Tools & Platforms:</strong> Git, GitHub, Postman, VS Code, Jupyter Notebook</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default About
