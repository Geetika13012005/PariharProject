import React, { useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { toast } from 'react-toastify';
import axios, { AxiosError } from 'axios';

const Feedback: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const apiUrl = import.meta.env.VITE_API_URL;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!rating) {
      toast.error("Please select a rating");
      return;
    }

    toast.loading("Submitting feedback...");

    try {
      const res = await axios.post(
        `${apiUrl}/api/feedback`,
        {
          name,
          email,
          rating: rating.toString(), // ✅ ensure backend compatibility
          message
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      );

      toast.dismiss();
      toast.success(res?.data?.message || "Feedback submitted successfully");

      // ✅ Only after success
      setSubmitted(true);
      setName('');
      setEmail('');
      setRating(0);
      setMessage('');

    } catch (err: unknown) {
      toast.dismiss();
      const error = err as AxiosError<{ message: string }>;
      toast.error(error?.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <MessageSquare className="mx-auto h-12 w-12 text-green-500" />
          <h2 className="mt-2 text-3xl font-bold text-gray-900">
            We Value Your Feedback
          </h2>
          <p className="mt-2 text-lg text-gray-600">
            Your feedback helps us improve our products and services
          </p>
        </div>

        {submitted && (
          <div className="rounded-md bg-green-50 p-4 mb-6">
            <div className="flex">
              <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-800">
                  Feedback Submitted
                </h3>
                <p className="mt-1 text-sm text-green-700">
                  Thank you for your feedback!
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="bg-white shadow sm:rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border rounded-md p-2"
              />

              <input
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border rounded-md p-2"
              />
            </div>

            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                >
                  <svg
                    className={`h-8 w-8 ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </button>
              ))}
              <span className="ml-2 text-sm text-gray-500">
                {rating ? `${rating}/5` : 'Select rating'}
              </span>
            </div>

            <textarea
              rows={4}
              placeholder="Your feedback..."
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="border rounded-md p-2 w-full"
            />

            <button
              type="submit"
              className="flex items-center justify-center bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
            >
              <Send className="h-4 w-4 mr-2" />
              Submit Feedback
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Feedback;
