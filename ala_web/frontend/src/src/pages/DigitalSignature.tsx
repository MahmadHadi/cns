import { useState } from 'react';
import axios from 'axios';

const API_URL = 'https://cns-be-ikdc.onrender.com/api/signature';

const DigitalSignature = () => {
  const [publicKey, setPublicKey] = useState('');
  const [message, setMessage] = useState('');
  const [signature, setSignature] = useState('');
  const [verifyMessage, setVerifyMessage] = useState('');
  const [verifySignature, setVerifySignature] = useState('');
  const [verificationResult, setVerificationResult] = useState<null | boolean>(null);
  const [loading, setLoading] = useState(false);

  const generateKeys = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/generate-keys`);
      setPublicKey(response.data.publicKey);
      alert('Keys generated successfully');
    } catch (error) {
      console.error(error);
      alert('Error generating keys');
    }
    setLoading(false);
  };

  const signMessage = async () => {
    if (!message) {
      alert('Please enter a message to sign');
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/sign`, { message });
      setSignature(response.data.signature);
      alert('Message signed successfully');
    } catch (error) {
      console.error(error);
      alert('Error signing message. Generate keys first.');
    }
    setLoading(false);
  };

  const handleVerify = async () => {
    if (!verifyMessage || !verifySignature) {
      alert('Please enter both message and signature to verify');
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/verify`, {
        message: verifyMessage,
        signature: verifySignature
      });
      setVerificationResult(response.data.isValid);
    } catch (error) {
      console.error(error);
      alert('Error verifying signature');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold mb-6">Digital Signature System (RSA + SHA-256)</h1>
        
        {/* Step 1: Generate Keys */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">Step 1: Generate RSA Key Pair</h2>
          <button
            onClick={generateKeys}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            Generate Keys
          </button>
          {publicKey && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Public Key:</label>
              <textarea
                value={publicKey}
                readOnly
                rows={6}
                className="w-full border border-gray-300 rounded p-2 font-mono text-sm"
              />
            </div>
          )}
        </div>

        {/* Step 2: Sign Message */}
        <div className="mb-8 p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">Step 2: Sign a Message</h2>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter message to sign"
            rows={3}
            className="w-full border border-gray-300 rounded p-2 mb-3"
          />
          <button
            onClick={signMessage}
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
          >
            Sign Message
          </button>
          {signature && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Signature (Base64):</label>
              <textarea
                value={signature}
                readOnly
                rows={4}
                className="w-full border border-gray-300 rounded p-2 font-mono text-sm"
              />
            </div>
          )}
        </div>

        {/* Step 3: Verify Signature */}
        <div className="p-4 border border-gray-200 rounded-lg">
          <h2 className="text-xl font-semibold mb-3">Step 3: Verify a Signature</h2>
          <textarea
            value={verifyMessage}
            onChange={(e) => setVerifyMessage(e.target.value)}
            placeholder="Enter message to verify"
            rows={3}
            className="w-full border border-gray-300 rounded p-2 mb-3"
          />
          <textarea
            value={verifySignature}
            onChange={(e) => setVerifySignature(e.target.value)}
            placeholder="Enter signature to verify (Base64)"
            rows={4}
            className="w-full border border-gray-300 rounded p-2 mb-3"
          />
          <button
            onClick={handleVerify}
            disabled={loading}
            className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:bg-gray-400"
          >
            Verify Signature
          </button>
          {verificationResult !== null && (
            <div className="mt-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Verification Result:</label>
              <div className={`p-3 rounded ${verificationResult ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                {verificationResult ? 'SUCCESSFUL - Signature is valid' : 'FAILED - Signature is invalid'}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DigitalSignature;