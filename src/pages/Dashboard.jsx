import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  onSnapshot, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from "firebase/firestore";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Pending");

  // Real-time Data Fetching from Firestore
  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, "jobs"), where("userId", "==", user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setJobs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, [user]);

  // Add Job Function
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!company || !role) return;
    try {
      await addDoc(collection(db, "jobs"), {
        userId: user.uid,
        company,
        role,
        status,
        createdAt: serverTimestamp()
      });
      setCompany(""); 
      setRole("");
    } catch (err) { 
      console.error("Error adding job:", err); 
    }
  };

  // Delete Job Function
  const deleteJob = async (id) => {
    try {
      await deleteDoc(doc(db, "jobs", id));
    } catch (err) {
      console.error("Error deleting job:", err);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans">
      {/* --- PREMIUM NAVIGATION BAR --- */}
      <nav className="bg-[#043873] text-white py-4 px-8 md:px-12 flex justify-between items-center shadow-xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          
          <h1 className="text-xl font-bold italic tracking-tight">
             jobTrackr 
          </h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Logged in as</span>
            <span className="text-sm font-medium text-blue-100">{user?.email}</span>
          </div>
          <button 
            onClick={logout} 
            className="bg-white/10 hover:bg-red-500 hover:text-white border border-white/20 px-6 py-2 rounded-xl font-bold text-xs transition-all duration-300 backdrop-blur-sm cursor-pointer active:scale-95 shadow-sm"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6 md:p-10 space-y-10">
        
        {/* Analytics Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200">
            <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider">Total Applied</p>
            <h3 className="text-4xl font-black text-[#043873]">{jobs.length}</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200 border-l-4 border-l-yellow-400">
            <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider">Pending Response</p>
            <h3 className="text-4xl font-black text-yellow-600">{jobs.filter(j => j.status === "Pending").length}</h3>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200 border-l-4 border-l-green-500">
            <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-wider">Offers/Interviews</p>
            <h3 className="text-4xl font-black text-green-600">{jobs.filter(j => j.status === "Offer" || j.status === "Interview").length}</h3>
          </div>
        </div>

        {/* Add Job Form */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-200">
          <h2 className="text-xl font-bold mb-6 text-zinc-800 tracking-tight">Add New Application</h2>
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" placeholder="Company Name" value={company}
              className="flex-1 p-4 bg-zinc-50 border border-zinc-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) => setCompany(e.target.value)}
              required
            />
            <input 
              type="text" placeholder="Job Role" value={role}
              className="flex-1 p-4 bg-zinc-50 border border-zinc-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) => setRole(e.target.value)}
              required
            />
            <select 
              className="p-4 bg-zinc-50 border border-zinc-200 rounded-2xl outline-none cursor-pointer font-medium"
              value={status} onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="Interview">Interview</option>
              <option value="Rejected">Rejected</option>
              <option value="Offer">Offer</option>
            </select>
            <button className="bg-[#4F9CF9] text-white px-10 py-4 rounded-2xl font-bold hover:bg-blue-600 transition shadow-lg shadow-blue-200 cursor-pointer active:scale-95">
              Add Job
            </button>
          </form>
        </div>

        {/* Jobs Table */}
        <div className="bg-white rounded-3xl shadow-sm border border-zinc-200 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-zinc-50/50 border-b border-zinc-100">
              <tr>
                <th className="p-5 font-bold text-zinc-500 text-xs uppercase tracking-widest">Company</th>
                <th className="p-5 font-bold text-zinc-500 text-xs uppercase tracking-widest">Role</th>
                <th className="p-5 font-bold text-zinc-500 text-xs uppercase tracking-widest">Status</th>
                <th className="p-5 font-bold text-zinc-500 text-xs uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-blue-50/20 transition-colors">
                  <td className="p-5 font-bold text-zinc-800">{job.company}</td>
                  <td className="p-5 text-zinc-600 font-medium">{job.role}</td>
                  <td className="p-5">
                    <span className={`px-4 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider ${
                      job.status === 'Offer' ? 'bg-green-100 text-green-700' : 
                      job.status === 'Rejected' ? 'bg-red-100 text-red-700' : 
                      job.status === 'Interview' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <button onClick={() => deleteJob(job.id)} className="text-zinc-300 hover:text-red-500 font-bold text-xs transition cursor-pointer">
                      REMOVE
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {jobs.length === 0 && (
            <div className="p-24 text-center">
               <div className="text-4xl mb-4 text-zinc-200 font-black italic">Empty Stack</div>
               <p className="text-zinc-400 text-sm">Your career path is waiting. Add your first job application!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}