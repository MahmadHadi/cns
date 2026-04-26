import { useState } from 'react';
import axios from 'axios';

const API_URL = 'https://cns-be-ikdc.onrender.com/api/hash';

const HashCompare = () => {
  const [originalMessage, setOriginalMessage] = useState('Cryptography and Network Security Assignment');
  const [modifiedMessage, setModifiedMessage] = useState('Cryptography and Network Security Assignmenf');
  const [originalHashes, setOriginalHashes] = useState<null | {
    sha1: string;
    sha256: string;
    sha512: string;
  }>(null);
  const [modifiedHashes, setModifiedHashes] = useState<null | {
    sha1: string;
    sha256: string;
    sha512: string;
  }>(null);
  const [loading, setLoading] = useState(false);

  const compareHashes = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_URL}/compare`, {
        originalMessage,
        modifiedMessage
      });
      setOriginalHashes(response.data.original);
      setModifiedHashes(response.data.modified);
    } catch (error) {
      console.error(error);
      alert('Error comparing hashes');
    }
    setLoading(false);
  };

  const calculateDifference = (hash1: string, hash2: string): number => {
    let diff = 0;
    for (let i = 0; i < Math.min(hash1.length, hash2.length); i++) {
      if (hash1[i] !== hash2[i]) diff++;
    }
    return diff;
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold mb-6">Secure Hash Algorithm Comparison (SHA-1, SHA-256, SHA-512)</h1>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">Original Message:</label>
          <textarea
            value={originalMessage}
            onChange={(e) => setOriginalMessage(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded p-2 mb-4"
          />
          
          <label className="block text-sm font-medium text-gray-700 mb-1">Modified Message (single character changed):</label>
          <textarea
            value={modifiedMessage}
            onChange={(e) => setModifiedMessage(e.target.value)}
            rows={3}
            className="w-full border border-gray-300 rounded p-2 mb-4"
          />
          
          <button
            onClick={compareHashes}
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            Compare Hashes
          </button>
        </div>

        {originalHashes && modifiedHashes && (
          <div className="mt-6">
            <div className="overflow-x-auto">
              <table className="min-w-full border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2 text-left">Algorithm</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Original Message Hash</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Modified Message Hash</th>
                    <th className="border border-gray-300 px-4 py-2 text-left">Differences</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-semibold">SHA-1</td>
                    <td className="border border-gray-300 px-4 py-2 font-mono text-sm break-all">{originalHashes.sha1}</td>
                    <td className="border border-gray-300 px-4 py-2 font-mono text-sm break-all">{modifiedHashes.sha1}</td>
                    <td className="border border-gray-300 px-4 py-2">{calculateDifference(originalHashes.sha1, modifiedHashes.sha1)} / 40</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-semibold">SHA-256</td>
                    <td className="border border-gray-300 px-4 py-2 font-mono text-sm break-all">{originalHashes.sha256}</td>
                    <td className="border border-gray-300 px-4 py-2 font-mono text-sm break-all">{modifiedHashes.sha256}</td>
                    <td className="border border-gray-300 px-4 py-2">{calculateDifference(originalHashes.sha256, modifiedHashes.sha256)} / 64</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 px-4 py-2 font-semibold">SHA-512</td>
                    <td className="border border-gray-300 px-4 py-2 font-mono text-sm break-all">{originalHashes.sha512}</td>
                    <td className="border border-gray-300 px-4 py-2 font-mono text-sm break-all">{modifiedHashes.sha512}</td>
                    <td className="border border-gray-300 px-4 py-2">{calculateDifference(originalHashes.sha512, modifiedHashes.sha512)} / 128</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold mb-2">Avalanche Effect Observation:</h3>
              <p className="text-gray-700">
                A small change in the input message (single character changed) causes a large change in the output hash.
                For SHA-256, approximately {Math.round((calculateDifference(originalHashes.sha256, modifiedHashes.sha256) / 64) * 100)}% 
                of the hash output changed, demonstrating the avalanche effect.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HashCompare;