import { useState, useEffect } from 'react';
import { Briefcase, Award } from 'lucide-react';
import { advisorsData } from '../Jsondata/JsonData';


export default function Advisors() {
  const [advisors, setAdvisors] = useState([]);
  const [loading, setLoading] = useState(false);


  const fetchAdvisorsData = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://cafirmserver.onrender.com/app/fetchadvisors');
      const data = await response.json();
      console.log('checklogdata',data);
      if(data.success){
          setAdvisors(data.data);
      setLoading(false);
      }
    
    } catch (error) {
      console.error('Error fetching advisors:', error);
      setLoading(false);
    }
  };

  useEffect(()=>{
    fetchAdvisorsData()
  },[])





  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Expert Advisors
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet our highly qualified chartered accountants dedicated to ensuring your financial success.
          </p>
        </div>

       
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
            <p className="mt-4 text-gray-600">Loading advisors...</p>
          </div>
        ) : (
         
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {advisors.map((advisor, index) => (
              <div
                key={advisor.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-cyan-100 hover:border-cyan-300 hover:-translate-y-2 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
               
                <div className="relative overflow-hidden">
                  <img
                    src={advisor.imageurl}
                    alt={advisor.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-cyan-600 transition-colors duration-300">
                    {advisor.name}
                  </h3>
                  <div className="flex items-center text-cyan-600 font-semibold mb-2">
                    <Briefcase size={16} className="mr-2" />
                    <span className="text-sm">{advisor.designation}</span>
                  </div>
                  <div className="flex items-center text-gray-600 mb-3">
                    <Award size={16} className="mr-2 text-amber-500" />
                    <span className="text-sm font-medium">{advisor.specialization}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {advisor.bio}
                  </p>
                </div>

                
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-100/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
