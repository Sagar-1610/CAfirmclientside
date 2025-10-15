import { ArrowRight, FileText, Users, Briefcase } from 'lucide-react';

export default function Home({ onNavigate }) {
  const cards = [
    {
      title: 'Our Services',
      description: 'Comprehensive tax, audit, and accounting solutions tailored to your needs.',
      icon: FileText,
      path: 'services',
      gradient: 'from-teal-500 to-emerald-400',
    },
    {
      title: 'Expert Advisors',
      description: 'Meet our team of qualified chartered accountants with diverse expertise.',
      icon: Users,
      path: 'advisors',
      gradient: 'from-emerald-500 to-teal-400',
    },
    {
      title: 'Practice Areas',
      description: 'Explore our specialized domains of practice and industry experience.',
      icon: Briefcase,
      path: 'practice-areas',
      gradient: 'from-teal-600 to-emerald-500',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-mint-100 via-teal-50 to-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Trusted <span className="text-teal-600">Chartered Accountant</span> Services
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Simplifying Tax, Finance, and Compliance for You.
            </p>
            <button
              onClick={() => onNavigate('services')}
              className="group bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 inline-flex items-center space-x-2"
            >
              <span>Explore Our Services</span>
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Our Firm</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              R Bhargava & Associates is a premier chartered accountancy firm dedicated to providing
              exceptional financial services to businesses and individuals. With over 15 years of
              combined experience, our team of qualified professionals delivers personalized solutions
              that drive growth and ensure compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cards.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-teal-100 hover:border-teal-300 hover:-translate-y-2"
                  onClick={() => onNavigate(card.path)}
                >
                  <div className={`h-2 bg-gradient-to-r ${card.gradient}`}></div>
                  <div className="p-8">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon size={32} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{card.description}</p>
                    <div className="flex items-center text-teal-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                      Learn More
                      <ArrowRight size={18} className="ml-2" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-teal-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-teal-600 mb-2">15+</div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-teal-600 mb-2">500+</div>
              <div className="text-gray-600 font-medium">Happy Clients</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-teal-600 mb-2">50+</div>
              <div className="text-gray-600 font-medium">Services Offered</div>
            </div>
            <div className="animate-fade-in">
              <div className="text-4xl md:text-5xl font-bold text-teal-600 mb-2">100%</div>
              <div className="text-gray-600 font-medium">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
