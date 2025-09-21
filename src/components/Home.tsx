const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-6">
        Welcome to <span className="text-usa-blue">USA Portfolio</span>
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
        Showcasing the best of American innovation, culture, and achievement.
      </p>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-bold mb-3 text-usa-blue">Portfolio</h2>
          <p className="text-gray-600">Explore our collection of work and projects that highlight American excellence.</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
          <h2 className="text-2xl font-bold mb-3 text-usa-red">About Us</h2>
          <p className="text-gray-600">Learn about our mission to promote and celebrate American achievements.</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow md:col-span-2 lg:col-span-1">
          <h2 className="text-2xl font-bold mb-3 text-usa-blue">Get In Touch</h2>
          <p className="text-gray-600">Contact us to learn more about our work and how you can get involved.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
