
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

const MainPage = () => {
  const { isAuthenticated } = useAuthStore();
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Thank you for your feedback!');
    setFeedback('');
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100 py-10">
      <Helmet>
        <title>Welcome | Finance Manager</title>
      </Helmet>
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center animate-fade-in">
        <div className="flex items-center mb-4">
          <span className="text-4xl mr-2">💸</span>
          <h1 className="text-4xl font-extrabold text-primary-700 tracking-tight">Finance Manager</h1>
        </div>
        <p className="text-lg text-gray-700 mb-6 text-center max-w-xl">
          Take control of your personal finances! Track your expenses, manage accounts, and plan your budget with ease and security.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {!isAuthenticated && (
            <>
              <button
                onClick={() => navigate('/login')}
                className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="bg-white border border-primary-600 text-primary-700 font-semibold px-6 py-2 rounded-lg shadow hover:bg-primary-50 transition"
              >
                Register
              </button>
            </>
          )}
          {isAuthenticated && (
            <button
              onClick={() => navigate('/dashboard')}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-2 rounded-lg shadow transition"
            >
              Go to Dashboard
            </button>
          )}
        </div>
        {isAuthenticated && (
          <div className="w-full bg-blue-50 border border-blue-200 rounded-lg p-6 mb-4 animate-fade-in">
            <h2 className="text-xl font-semibold mb-2 text-primary-700">We value your feedback!</h2>
            <form onSubmit={handleFeedbackSubmit}>
              <textarea
                className="w-full border border-gray-300 rounded p-2 mb-2"
                rows="3"
                placeholder="Share your feedback..."
                value={feedback}
                onChange={e => setFeedback(e.target.value)}
                required
              />
              <button
                type="submit"
                className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700"
                disabled={submitted}
              >
                {submitted ? 'Submitted' : 'Submit Feedback'}
              </button>
            </form>
          </div>
        )}
      </div>
      <div className="mt-8 text-gray-500 text-sm text-center">
        &copy; {new Date().getFullYear()} Finance Manager. All rights reserved.
      </div>
    </div>
  );
};

export default MainPage;
