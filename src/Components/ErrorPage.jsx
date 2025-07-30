import React from 'react';
import { Home, ArrowLeft, RefreshCw, AlertTriangle } from 'lucide-react';

const ErrorPage = () => {
  
  const handleGoHome = () => {
    
    window.location.href = '/';
  };

  const handleGoBack = () => {
   
    window.history.back();
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-indigo-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-purple-200 rounded-full opacity-20 animate-pulse delay-500"></div>
        </div>

        {/* Main Error Card */}
        <div className="relative bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-12 backdrop-blur-sm">
          {/* Error Icon with Animation */}
          <div className="mb-8 relative">
            <div className="mx-auto w-32 h-32 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center shadow-lg animate-bounce">
              <AlertTriangle className="w-16 h-16 text-white" />
            </div>
            <div className="absolute inset-0 w-32 h-32 mx-auto bg-red-400 rounded-full opacity-20 animate-ping"></div>
          </div>

          {/* Error Code */}
          <div className="mb-6">
            <h1 className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-gray-600 via-gray-800 to-gray-900 bg-clip-text text-transparent leading-none">
              404
            </h1>
          </div>

          {/* Error Title */}
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Oops! Page Not Found
          </h2>

          {/* Error Description */}
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            The page you're looking for seems to have wandered off into the
            digital wilderness. Don't worry though, we'll help you find your way
            back to safety!
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {/* Go Home Button */}
            <button
              onClick={handleGoHome}
              className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3"
            >
              <Home className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span>Go Home</span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 to-blue-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            {/* Go Back Button */}
            <button
              onClick={handleGoBack}
              className="group relative px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-gray-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
              <span>Go Back</span>
            </button>

            {/* Refresh Button */}
            <button
              onClick={handleRefresh}
              className="group relative px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-3"
            >
              <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              <span>Refresh</span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-700 to-green-800 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Additional Help Text */}
          <div className="mt-12 pt-8 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-4">
              If you think this is a mistake, please contact our support team
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <a
                href="mailto:support@example.com"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                📧 support@FitForge.com
              </a>
              <a
                href="tel:+1234567890"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                📞 +008 01303-002784
              </a>
            </div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="mt-8 flex justify-center gap-4 opacity-50">
          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce delay-200"></div>
          <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce delay-400"></div>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
