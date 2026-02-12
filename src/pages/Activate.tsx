import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { activateLicense } from '@/services/activationService';

export default function Activate() {
  const [email, setEmail] = useState('');
  const [orderId, setOrderId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await activateLicense({ email, orderId });

      if (result.success) {
        // Success! Redirect to calculator
        navigate('/calculator');
      } else {
        setError(result.error || 'Activation failed');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        {/* Back Link */}
        <Link to="/" className="text-blue-600 hover:text-blue-700 mb-6 inline-block">
          ← Back to Home
        </Link>

        {/* Card */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Activate Your License
          </h1>
          <p className="text-gray-600 mb-6">
            Enter the email and order ID from your Etsy purchase
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="your@email.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order ID
              </label>
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                required
                placeholder="ETSY-ORDER-12345"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Activating...' : 'Activate License'}
            </button>
          </form>

          <div className="mt-6 text-sm text-gray-500">
            <p className="font-semibold mb-2">Need help?</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Use the exact email from your Etsy purchase</li>
              <li>Order ID is provided in purchase confirmation</li>
              <li>Each license can only be activated once</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
