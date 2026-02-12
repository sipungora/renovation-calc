import { Link } from 'react-router-dom';
import { checkLocalLicense } from '@/services/activationService';

export default function Landing() {const { isValid } = checkLocalLicense();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Renovation Cost Calculator
          </h1>
          <p className="text-xl text-gray-600">
            Get accurate renovation estimates in seconds
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">Accurate Estimates</h3>
            <p className="text-gray-600">
              Conservative cost calculations based on industry standards
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🌍</div>
            <h3 className="text-xl font-semibold mb-2">Regional Pricing</h3>
            <p className="text-gray-600">
              Adjusts for US, EU, UK, and Australian markets
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2">Instant Results</h3>
            <p className="text-gray-600">
              Get your estimate with confidence range immediately
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          {isValid ? (
            <div>
              <h2 className="text-2xl font-bold text-green-600 mb-4">
                ✓ License Active
              </h2>
              <Link to="/calculator" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
                Go to Calculator
              </Link>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Ready to get started?
              </h2>
              <p className="text-gray-600 mb-6">
                Purchase on Etsy, then activate your license to access the calculator
              </p>
              <div className="flex gap-4 justify-center">
                <a href="https://www.etsy.com/your-shop-link" target="_blank" rel="noopener noreferrer" className="inline-block bg-orange-500 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-orange-600 transition">
                  Buy on Etsy
                </a>
                <Link to="/activate" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
                  Activate License
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center text-gray-500 text-sm">
          <p>This is an estimation tool, not a quote.</p>
          <p>Actual costs may vary by contractor, materials, and location.</p>
        </div>
      </div>
    </div>
  );
}
