import { useState, useEffect } from 'react';
import {
  FileText,
  ClipboardCheck,
  Briefcase,
  Calculator,
  Receipt,
  Rocket,
} from 'lucide-react';



const iconMap = {
  FileText,
  ClipboardCheck,
  Briefcase,
  Calculator,
  Receipt,
  Rocket,
};

export default function PracticeAreas() {
  const [practiceAreas, setPracticeAreas] = useState([]);
  const [loading, setLoading] = useState(false);


  const fetchPracticeAreasData = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://cafirmserver.onrender.com/app/fetchpracticearea');
      const data = await response.json();
      console.log('checklogdata',data);
      if(data.success){
          setPracticeAreas(data.data);
      setLoading(false);
      }
    
    } catch (error) {
      console.error('Error fetching advisors:', error);
      setLoading(false);
    }
  };

  useEffect(()=>{
    fetchPracticeAreasData()
  },[])

 

  return (
    <div className="min-h-screen bg-gradient-to-br from-mint-50 via-white to-emerald-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Practice Areas</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Specialized expertise across multiple domains to serve your diverse financial needs.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
            <p className="mt-4 text-gray-600">Loading practice areas...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => {
              const Icon = iconMap[area.icon] || FileText;
              return (
                <div
                  key={area.id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-8 border border-teal-100 hover:border-teal-300 hover:-translate-y-2 group cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{area.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
