const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Student Information Section */}
          <div className="mb-6 pb-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Student Information</h2>
            <p className="text-gray-700"><span className="font-medium">Name:</span> Mahmadhadi Nayani</p>
            <p className="text-gray-700"><span className="font-medium">Enrollment Number:</span> 2023090509090039</p>
            <p className="text-gray-700"><span className="font-medium">Subject:</span> CNS | ALA</p>
            <p className="text-gray-700"><span className="font-medium">Semester / Year:</span> 6 / 3</p>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Cryptography and Network Security
          </h1>
          <p className="text-gray-600 mb-6">
            This website demonstrates three fundamental concepts in cryptography:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Digital Signature System (RSA + SHA-256)</li>
            <li>Secure Hash Algorithms (SHA-1, SHA-256, SHA-512)</li>
            <li>HMAC Message Authentication Code</li>
          </ul>
          
          {/* Backend Notice */}
          <div className="mt-6 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> Backend is hosted on Render. It may take 30-60 seconds to wake up on first request. Please wait a moment after clicking any button.
            </p>
          </div>

          <p className="text-gray-600 mt-4">
            Use the navigation bar above to explore each module.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;