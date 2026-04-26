import { useState } from 'react';
import axios from 'axios';

const API_URL = 'https://cns-be-ikdc.onrender.com/api/hmac';

const HmacSimulation = () => {
  const [secretKey, setSecretKey] = useState('supersecretkey123');
  const [message, setMessage] = useState('Transfer $1000 to Account 9876543210');
  const [generatedMac, setGeneratedMac] = useState('');
  const [verifySecretKey, setVerifySecretKey] = useState('');
  const [verifyMessage, setVerifyMessage] = useState('');
  const [verifyMac, setVerifyMac] = useState('');
  const [verificationResult, setVerificationResult] = useState<null | boolean>(null);
  const [expectedMac, setExpectedMac] = useState('');
  const [loading, setLoading] = useState(false);

  const generateMac = async () => {
    if (!secretKey || !message) {
      alert('Please enter both secret key and message');
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/generate`, {
        secretKey,
        message
      });
      setGeneratedMac(response.data.mac);
      alert('MAC generated successfully');
    } catch (error) {
      console.error(error);
      alert('Error generating MAC');
    }
    setLoading(false);
  };

  const handleVerifyMac = async () => {
    if (!verifySecretKey || !verifyMessage || !verifyMac) {
      alert('Please enter secret key, message, and MAC to verify');
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/verify`, {
        secretKey: verifySecretKey,
        message: verifyMessage,
        receivedMac: verifyMac
      });
      setVerificationResult(response.data.isValid);
      setExpectedMac(response.data.expectedMac);
    } catch (error) {
      console.error(error);
      alert('Error verifying MAC');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold mb-6">HMAC Message Authentication Code Simulation</h1>
        
        {/* Sender Section */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-3 bg-blue-50 p-2 rounded">Sender Side</h2>
          
          <label className="block text-sm font-medium text-gray-700 mb-1">Shared Secret Key:</label>
          <input
            type="text"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            className="w-full border border-gray-300 rounded p-2 mb-3"
          />
          
          <label className="block text-sm font-medium text-gray-700 mb-1">Message:</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded p-2 mb-3"
          />
          
          <button
            onClick={generateMac}
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
          >
            Generate MAC
          </button>
          
          {generatedMac && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Generated MAC (HMAC-SHA256):</label>
              <textarea
                value={generatedMac}
                readOnly
                rows={3}
                className="w-full border border-gray-300 rounded p-2 font-mono text-sm bg-gray-50"
              />
              <p className="text-sm text-gray-500 mt-1">
                This MAC is transmitted along with the message to the receiver.
              </p>
            </div>
          )}
        </div>

        {/* Receiver Section */}
        <div className="p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-3 bg-purple-50 p-2 rounded">Receiver Side</h2>
          
          <label className="block text-sm font-medium text-gray-700 mb-1">Shared Secret Key (same as sender):</label>
          <input
            type="text"
            value={verifySecretKey}
            onChange={(e) => setVerifySecretKey(e.target.value)}
            placeholder="Enter the shared secret key"
            className="w-full border border-gray-300 rounded p-2 mb-3"
          />
          
          <label className="block text-sm font-medium text-gray-700 mb-1">Received Message:</label>
          <textarea
            value={verifyMessage}
            onChange={(e) => setVerifyMessage(e.target.value)}
            rows={3}
            placeholder="Enter the received message"
            className="w-full border border-gray-300 rounded p-2 mb-3"
          />
          
          <label className="block text-sm font-medium text-gray-700 mb-1">Received MAC:</label>
          <textarea
            value={verifyMac}
            onChange={(e) => setVerifyMac(e.target.value)}
            rows={3}
            placeholder="Enter the received MAC"
            className="w-full border border-gray-300 rounded p-2 mb-3"
          />
          
          <button
            onClick={handleVerifyMac}
            disabled={loading}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:bg-gray-400"
          >
            Verify MAC
          </button>
          
          {verificationResult !== null && (
            <div className="mt-3">
              <div className={`p-3 rounded ${verificationResult ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {verificationResult ? 'VERIFICATION SUCCESSFUL - Message is authentic and integrity is intact' : 'VERIFICATION FAILED - Message may have been tampered or key mismatch'}
              </div>
              {!verificationResult && expectedMac && (
                <div className="mt-2 p-2 bg-yellow-50 rounded">
                  <p className="text-sm text-gray-700">
                    <strong>Expected MAC:</strong> {expectedMac}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Quick Tip */}
        <div className="mt-6 p-3 bg-gray-50 rounded text-sm text-gray-600">
          <strong>Tip:</strong> To test successful verification, copy the exact message and MAC from the Sender Side into the Receiver Side fields with the same secret key. To test tamper detection, change the message slightly.
        </div>
      </div>
    </div>
  );
};

export default HmacSimulation;