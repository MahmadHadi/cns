const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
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
          <p className="text-gray-600 mt-6">
            Use the navigation bar above to explore each module.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;