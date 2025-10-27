import React from 'react'

const projectList = [
  {
    title: 'Health Assistant Chatbot',
    description: 'Full-stack chatbot built with React (frontend), Flask (backend), and a BERT-based intent classifier. Supports English, Hindi, and Tamil for multilingual health queries.',
    link: 'https://github.com/trishna-bhowmik/Health-Assistance',
    tech: ['React', 'Flask', 'NLP']
  },
  {
    title: 'Skill Swap Platform – StackIt',
    description: 'Skill-swap marketplace built using React (Vite + Tailwind) and Express.js backend. Features include user authentication, skill listings, and real-time messaging.',
    link: 'https://github.com/trishna-bhowmik/skill_swap_web',
    tech: ['React', 'Express', 'Node.js', 'MongoDB', 'Tailwind']
  },
  {
    title: 'Movie Booking Platform',
    description: 'Complete full-stack movie booking site built with React and Node.js, implementing both backend and frontend for seat bookings, payments, and movie listings.',
    link: 'https://github.com/yourusername/movie-booking',
    tech: ['React', 'Node.js', 'Express', 'MongoDB']
  },
  {
    title: 'Pneumonia Diagnosis using CNN',
    description: 'A deep learning model trained on chest X-ray images to detect pneumonia using Convolutional Neural Networks (CNN). Achieved high accuracy and explainability through Grad-CAM visualization.',
    link: 'https://github.com/trishna-bhowmik/Pneumonia-Diagnosis-Assistant',
    tech: ['Python', 'TensorFlow', 'Keras', 'CNN', 'Deep Learning']
  },
  {
    title: 'Stock Price Prediction using LSTM',
    description: 'A time-series forecasting model that predicts future stock prices using Long Short-Term Memory (LSTM) neural networks. Includes visualization of trends and evaluation metrics.',
    link: 'https://github.com/trishna-bhowmik/stock-price-prediction',
    tech: ['Python', 'TensorFlow', 'Keras', 'LSTM', 'Pandas']
  },
  {
    title: 'Customer Churn Prediction',
    description: 'Machine learning project that predicts customer churn using classification algorithms like Random Forest and XGBoost. Includes data preprocessing, feature selection, and model evaluation.',
    link: 'https://github.com/trishna-bhowmik/Customer_Churn_Prediction',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'XGBoost', 'Matplotlib']
  },
]

const Projects = () => {
  return (
    <section id="projects" className="py-12">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Projects</h2>
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projectList.map((proj, idx) => (
          <div
            key={idx}
            className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
          >
            <h3 className="text-2xl font-semibold mb-2 text-gray-900">{proj.title}</h3>
            <p className="text-gray-700 mb-4">{proj.description}</p>
            <p className="text-sm text-gray-500 mb-2">
              <strong>Tech stack:</strong> {proj.tech.join(', ')}
            </p>
            <a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline font-medium"
            >
              View on GitHub →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
