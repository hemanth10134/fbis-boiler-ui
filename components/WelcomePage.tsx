import React from 'react';

const WelcomePage: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("License number submitted!");
  }
  return (
    <div 
      className="container mx-auto p-4 sm:p-8 bg-cover bg-center rounded-2xl"
      style={{
        backgroundImage: "url('https://www.transparenttextures.com/patterns/blueprint.png')",
        backgroundColor: '#eef2ff'
      }}
    >
      <div 
        className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden"
      >
        <div className="p-8 sm:p-12">
            {/* Header */}
            <div className="text-center mb-10 animate-fade-in-up">
                <h1 className="text-4xl font-bold text-slate-800 tracking-tight">Welcome to the FBIS Dashboard</h1>
                <p className="text-slate-500 mt-2 text-lg">Manage your factory and boiler inspections efficiently.</p>
            </div>
          
            {/* License Form */}
            <div style={{ animationDelay: '150ms' }} className="animate-fade-in-up max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 bg-white/50 p-4 rounded-xl border border-slate-200 shadow-inner">
                  <label htmlFor="factory-license" className="font-semibold text-slate-700 text-sm flex-shrink-0">
                    Enter Your Factory License Number:
                  </label>
                  <input
                    id="factory-license"
                    type="text"
                    placeholder="e.g., MYB-1234"
                    className="border border-slate-300 rounded-lg w-full py-3 px-4 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200 bg-white shadow-sm"
                  />
                  <button
                    type="submit"
                    className="w-full sm:w-auto flex-shrink-0 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 px-6 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Submit
                  </button>
                </form>
            </div>

            {/* Informational Text */}
            <div style={{ animationDelay: '300ms' }} className="animate-fade-in-up text-center mt-10 space-y-4 text-sm text-slate-600 max-w-3xl mx-auto">
                <p className="bg-teal-50/70 border-l-4 border-teal-400 p-4 rounded-r-lg">
                  If you are a new user without a valid License Number, please navigate to 
                  <strong className="text-teal-700"> Services-Factories &gt; Approval of Plans</strong>.
                </p>
                <p className="bg-amber-50/70 border-l-4 border-amber-400 p-4 rounded-r-lg">
                  For new Boiler users, please click on 
                  <strong className="text-amber-700"> Services-Boilers &gt; Issue of Boiler/Economiser Certificate on Annual inspection</strong>.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;