import { useState, useEffect } from 'react';
import { Search, Clock, IndianRupee } from 'lucide-react';



export default function Services() {
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredServices(services);
    } else {
      const filtered = services.filter(
        (service) =>
          service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          service.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredServices(filtered);
    }
  }, [searchQuery, services]);


  const fetchServicesData = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://cafirmserver.onrender.com/app/fetchService');
      const data = await response.json();
      console.log('checklogdata',data);
      if(data.success){
          setServices(data.data);
      setLoading(false);
      }
    
    } catch (error) {
      console.error('Error fetching advisors:', error);
      setLoading(false);
    }
  };

  useEffect(()=>{
    fetchServicesData()
  },[])


  return (
    <div className="min-h-screen bg-gradient-to-br from-mint-50 via-white to-teal-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive financial solutions tailored to meet your business and personal needs.
          </p>
        </div>

        <div className="mb-8 animate-fade-in">
          <div className="relative max-w-2xl mx-auto">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 border-2 border-teal-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-300 shadow-sm hover:shadow-md"
            />
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
            <p className="mt-4 text-gray-600">Loading services...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-teal-100 hover:border-teal-300 hover:-translate-y-2 hover:bg-teal-50 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="h-2 bg-gradient-to-r from-teal-500 to-emerald-400"></div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                    {service.title}
                  </h3>
                  <div className="flex items-center space-x-6 mb-4 text-sm">
                    <div className="flex items-center text-gray-600">
                      <Clock size={16} className="mr-2 text-teal-600" />
                      <span>{service.duration}</span>
                    </div>
                    <div className="flex items-center text-teal-600 font-semibold">
                      <IndianRupee size={16} className="mr-1" />
                      <span>{service.price.replace('₹', '')}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && filteredServices.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">No services found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
