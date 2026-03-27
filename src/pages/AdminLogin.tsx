import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Hardcoded auth for frontend demo
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#667eea] to-[#764ba2] p-5">
      <div className="bg-white p-10 rounded-lg shadow-2xl w-full max-w-md">
        <h1 className="text-center text-2xl font-bold mb-8 text-gray-800">Admin Login</h1>
        
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-5 text-center text-sm border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block mb-2 text-gray-600 font-medium">Username</label>
            <input 
              type="text" 
              required 
              autoFocus
              className="w-full p-3 border-2 border-gray-200 rounded-md text-base focus:outline-none focus:border-[#667eea] transition-colors text-gray-800"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="mb-5">
            <label className="block mb-2 text-gray-600 font-medium">Password</label>
            <input 
              type="password" 
              required
              className="w-full p-3 border-2 border-gray-200 rounded-md text-base focus:outline-none focus:border-[#667eea] transition-colors text-gray-800"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            className="w-full p-3.5 bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white rounded-md text-base font-semibold cursor-pointer hover:-translate-y-0.5 transition-transform"
          >
            Login
          </button>
        </form>
        <p className="text-center mt-5 text-gray-400 text-sm">Default: admin / admin123</p>
      </div>
    </div>
  );
}

export default AdminLogin;
