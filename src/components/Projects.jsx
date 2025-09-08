const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col justify-center items-center p-10 bg-gray-100"
    >
      <h2 className="text-4xl font-bold mb-6">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-white shadow-lg p-6 rounded-lg">
          <h3 className="text-2xl font-semibold">Project 1</h3>
          <p className="text-gray-600">Description of your project here.</p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-lg">
          <h3 className="text-2xl font-semibold">Project 2</h3>
          <p className="text-gray-600">Description of your project here.</p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-lg">
          <h3 className="text-2xl font-semibold">Project 3</h3>
          <p className="text-gray-600">Description of your project here.</p>
        </div>
      </div>
    </section>
  );
};

export default Projects;
