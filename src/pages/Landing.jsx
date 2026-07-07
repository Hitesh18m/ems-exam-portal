import { useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

function Landing() {
  const [status, setStatus] = useState('checking...');

  useEffect(() => {
    axiosClient
      .get('/health')
      .then((res) => setStatus(res.data.message))
      .catch(() => setStatus('Backend unreachable'));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-blue-900">EMS Exam Portal</h1>
        <p className="mt-2 text-red-900">{status}</p>
      </div>
    </div>
  );
}

export default Landing;