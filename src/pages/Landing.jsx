import { Link } from "react-router-dom";

export default function Landing() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen scroll-smooth">
      <nav className="flex justify-between items-center px-6 md:px-20 py-5 bg-[#043873] text-white sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tight italic">jobTrackr</span>
        </div>
        <div className="hidden md:flex space-x-10 items-center font-medium">
          <Link to="/signup" className="hover:text-blue-300 transition-colors">Solutions</Link>
          
          <button 
            onClick={() => scrollToSection('about')} 
            className="hover:text-blue-300 transition-colors cursor-pointer"
          >
            About
          </button>
          
          <button 
            onClick={() => scrollToSection('contact')} 
            className="hover:text-blue-300 transition-colors cursor-pointer"
          >
            Contact
          </button>
        </div>
        <div>
          <Link to="/login" className="bg-[#FFE492] text-[#043873] px-8 py-3 rounded-lg font-bold hover:bg-yellow-500 transition shadow-md">
            Login
          </Link>
        </div>
      </nav>

      <header className="flex-1 flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-20 bg-[#043873] text-white">
        <div className="max-w-2xl space-y-8 text-left">
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Get More Done with JobTrackr
          </h1>
          <p className="text-zinc-300 text-lg md:text-xl font-light">
            Add your job applications, track their progress, and improve your strategy with useful insights.
          </p>
          <Link to="/signup" className="inline-flex items-center bg-[#4F9CF9] px-10 py-5 rounded-lg text-lg font-bold hover:bg-blue-600 transition shadow-lg active:scale-95">
            Get Started!
          </Link>
        </div>

        <div className="mt-12 md:mt-0 w-full max-w-xl">
          <div className="bg-[#C4DEFD] aspect-[4/3] rounded-xl shadow-2xl border-4 border-white/10 overflow-hidden flex items-center justify-center">
            <img 
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000" 
              alt="JobTrackr App Preview" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </header>

      <section id="about" className="py-24 px-6 md:px-20 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-[#043873]">About <span className="text-[#4F9CF9]">Us</span></h2>
            <p className="text-zinc-600 text-lg leading-relaxed">
              JobTrackr was born out of a simple need: making the job hunt less chaotic. We believe that every applicant deserves a clear overview of their career journey. Our platform is designed to simplify application management, helping you focus on what matters most for landing your dream job.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <h4 className="text-2xl font-bold text-[#043873]">100%</h4>
                <p className="text-sm text-zinc-500">Free to use</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[#043873]">Real-time</h4>
                <p className="text-sm text-zinc-500">Data Tracking</p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-[#4F9CF9]/10 p-8 rounded-3xl border border-[#4F9CF9]/20">
             <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-blue-500">
                   <p className="font-bold text-[#043873]">Organize Tasks</p>
                   <p className="text-xs text-zinc-500">Keep track of every interview and follow-up.</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border-l-4 border-yellow-500 ml-6">
                   <p className="font-bold text-[#043873]">Improve Strategy</p>
                   <p className="text-xs text-zinc-500">Analyze which roles get the most responses.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#043873] text-white pt-20 pb-10 px-6 md:px-20 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
          <div className="col-span-1 md:col-span-1 space-y-4">
            <h3 className="text-2xl font-bold italic">jobTrackr</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Empowering job seekers to manage their applications with confidence and clarity.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-bold text-lg">Resources</h4>
            <ul className="text-zinc-400 space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition">Blog</Link></li>
              <li><Link to="/" className="hover:text-white transition">Help Center</Link></li>
              <li><Link to="/" className="hover:text-white transition">Career Tips</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-lg">Contact Us</h4>
            <ul className="text-zinc-400 space-y-2 text-sm">
              <li>Email: support@jobtrackr.com</li>
              <li>Location: Karachi, Pakistan</li>
              
            </ul>
          </div>
        </div>
        
        <div className="text-center pt-10 text-zinc-500 text-xs">
          © {new Date().getFullYear()} JobTrackr. All rights reserved.
        </div>
      </footer>
    </div>
  );
}