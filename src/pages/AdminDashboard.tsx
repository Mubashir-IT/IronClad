import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  
  const [stats] = useState({
    projects: 12,
    messages: 25,
    careers: 5
  });

  const [projects, setProjects] = useState([
    { id: 1, name: 'Skyline Tower', type: 'Commercial', status: 'Completed' },
    { id: 2, name: 'Riverdale Housing', type: 'Residential', status: 'In Progress' },
    { id: 3, name: 'Metro Logistics Hub', type: 'Industrial', status: 'Planning' }
  ]);

  useEffect(() => {
    const isAdmin = localStorage.getItem('isAdmin');
    if (!isAdmin) {
      navigate('/admin/login');
      return;
    }
    
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 800);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/admin/login');
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Delete this entry?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-gray-500">Loading data...</div>;
  }

  return (
    <div className="font-sans bg-[#f5f5f5] min-h-screen text-gray-800">
      <header className="bg-[#2c3e50] text-white p-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Admin Panel</h1>
        <div className="flex gap-4 items-center">
            <Link to="/" className="text-gray-300 hover:text-white">View Site</Link>
            <button onClick={handleLogout} className="bg-[#e74c3c] text-white px-4 py-2 rounded hover:bg-[#c0392b] transition-colors">Logout</button>
        </div>
      </header>
      
      <div className="max-w-6xl mx-auto my-8 px-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-5 rounded-lg shadow-sm">
            <h3 className="text-gray-500 text-sm uppercase font-semibold">Projects</h3>
            <div className="text-4xl font-bold text-[#3498db] mt-2.5">{stats.projects}</div>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm">
            <h3 className="text-gray-500 text-sm uppercase font-semibold">Messages</h3>
            <div className="text-4xl font-bold text-[#3498db] mt-2.5">{stats.messages}</div>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm">
            <h3 className="text-gray-500 text-sm uppercase font-semibold">Applications</h3>
            <div className="text-4xl font-bold text-[#3498db] mt-2.5">{stats.careers}</div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-5 mb-5">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Projects</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-[#f8f8f8]">
                        <th className="p-3 text-left border-b border-[#eee] font-semibold text-gray-600">ID</th>
                        <th className="p-3 text-left border-b border-[#eee] font-semibold text-gray-600">Name</th>
                        <th className="p-3 text-left border-b border-[#eee] font-semibold text-gray-600">Type</th>
                        <th className="p-3 text-left border-b border-[#eee] font-semibold text-gray-600">Status</th>
                        <th className="p-3 text-left border-b border-[#eee] font-semibold text-gray-600">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.length > 0 ? (
                        projects.map(project => (
                            <tr key={project.id}>
                                <td className="p-3 border-b border-[#eee]">{project.id}</td>
                                <td className="p-3 border-b border-[#eee]">{project.name}</td>
                                <td className="p-3 border-b border-[#eee]">{project.type}</td>
                                <td className="p-3 border-b border-[#eee]">{project.status}</td>
                                <td className="p-3 border-b border-[#eee]">
                                    <button 
                                        onClick={() => handleDelete(project.id)}
                                        className="bg-[#e74c3c] text-white px-3 py-1.5 rounded hover:bg-[#c0392b] transition-colors cursor-pointer text-sm"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={5} className="p-10 text-center text-gray-400">No data yet</td>
                        </tr>
                    )}
                </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
