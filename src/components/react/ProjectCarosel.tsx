import { useRef } from 'react';

const projects = [
  { title: 'Proyecto 1', description: 'Descripción breve', image: '/avatar/avantar.png' },
  { title: 'Proyecto 2', description: 'Descripción breve', image: '/avatar/avantar.png' },
  { title: 'Proyecto 3', description: 'Descripción breve', image: '/avatar/avantar.png' },
  { title: 'Proyecto 4', description: 'Descripción breve', image: '/avatar/avantar.png' },
  { title: 'Proyecto 5', description: 'Descripción breve', image: '/avatar/avantar.png' },
];

export function ProjectCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (containerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      containerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="relative max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold leading-tight mb-6 animate-fade-in">Proyectos</h2>
      <div className="relative">
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-10 bg-white dark:bg-gray-800 p-4 rounded-full shadow-md hover:bg-mint-hover"
        >
          {'<'}
        </button>
        <div
          ref={containerRef}
          className="flex overflow-x-auto gap-6 scroll-smooth no-scrollbar"
        >
          {projects.map((project, index) => (
            <div key={index} className="min-w-[300px] bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 flex-shrink-0">
              <img src={project.image} alt={project.title} className="rounded-md mb-4 h-40 w-full object-cover" />
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-sm">{project.description}</p>
            </div>
          ))}
        </div>
        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 z-10 bg-white dark:bg-gray-800 p-4 rounded-full shadow hover:bg-mint-hover"
        >
          {'>'}
        </button>
      </div>
    </section>
  );
}
