import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-black">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-20">
        <Link to="/" className="text-2xl font-serif font-bold">Chess Academy</Link>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/courses" className="hover:underline">Courses</Link>
          <Link to="/schedule" className="hover:underline">Schedule</Link>
          <Link to="/tournaments" className="hover:underline">Tournaments</Link>
          <Link to="/login" className="hover:underline">Login</Link>
          <Link to="/book-trial" className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">Book Trial</Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          <Icon name={open ? "X" : "Menu"} className="w-6 h-6" />
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t-2 border-black">
          <nav className="flex flex-col gap-4 p-4">
            <Link to="/" onClick={() => setOpen(false)} className="hover:underline">Home</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="hover:underline">About</Link>
            <Link to="/courses" onClick={() => setOpen(false)} className="hover:underline">Courses</Link>
            <Link to="/schedule" onClick={() => setOpen(false)} className="hover:underline">Schedule</Link>
            <Link to="/tournaments" onClick={() => setOpen(false)} className="hover:underline">Tournaments</Link>
            <Link to="/login" onClick={() => setOpen(false)} className="hover:underline">Login</Link>
            <Link to="/book-trial" onClick={() => setOpen(false)} className="border-2 border-black px-4 py-2 text-center hover:bg-black hover:text-white transition-colors duration-300">Book Trial</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

const Footer = () => (
  <footer className="bg-white border-t-2 border-black">
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-serif font-bold mb-4">Chess Academy</h3>
          <p className="max-w-prose">Master the game of kings with expert instruction and competitive play.</p>
        </div>
        <div>
          <h4 className="font-serif font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:underline">Home</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/courses" className="hover:underline">Courses</Link></li>
            <li><Link to="/schedule" className="hover:underline">Schedule</Link></li>
            <li><Link to="/tournaments" className="hover:underline">Tournaments</Link></li>
            <li><Link to="/book-trial" className="hover:underline">Book Trial</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif font-bold mb-4">Contact</h4>
          <p>123 Chess Street<br />Mind City, MC 12345<br />info@chessacademy.com</p>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t-2 border-black text-center">
        <p>&copy; {new Date().getFullYear()} Chess Academy. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

const Hero = () => (
  <section className="relative min-h-[50vh] flex items-center justify-center">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">Courses</h1>
      <p className="text-xl md:text-2xl max-w-3xl mx-auto">From beginner basics to grandmaster strategies, find your perfect course.</p>
    </div>
  </section>
);

const CourseCategories = ({ selected, setSelected }) => {
  const categories = ["All", "Opening", "Middle Game", "Endgame", "Tactics", "Strategy"];

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-8">Categories</h2>
        <div className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`border-2 border-black px-4 py-2 transition-colors duration-300 ${
                selected === cat ? "bg-black text-white" : "hover:bg-black hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const LevelFilters = ({ level, setLevel }) => {
  const levels = ["All", "Beginner", "Intermediate", "Advanced"];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-8">Level</h2>
        <div className="flex flex-wrap gap-4">
          {levels.map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={`border-2 border-black px-4 py-2 transition-colors duration-300 ${
                level === l ? "bg-black text-white" : "hover:bg-black hover:text-white"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const CourseCard = ({ course, onSelect }) => (
  <div className="border-2 border-black p-6 hover:border-black transition-colors duration-300">
    <img
      src={course.image}
      alt={course.title}
      className="w-full h-48 object-cover mb-4"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Course';
      }}
    />
    <div className="flex items-center justify-between mb-2">
      <span className="text-sm border border-black px-2 py-1">{course.level}</span>
      <span className="text-sm border border-black px-2 py-1">{course.category}</span>
    </div>
    <h3 className="text-xl font-serif font-bold mb-2">{course.title}</h3>
    <p className="mb-4 text-sm">{course.description}</p>
    <div className="space-y-2 mb-4 text-sm">
      <div className="flex items-center gap-2">
        <Icon name="Clock" className="w-4 h-4" />
        <span>{course.duration}</span>
      </div>
      <div className="flex items-center gap-2">
        <Icon name="User" className="w-4 h-4" />
        <span>{course.coach}</span>
      </div>
      <div className="flex items-center gap-2">
        <Icon name="Users" className="w-4 h-4" />
        <span>{course.students} students</span>
      </div>
    </div>
    <div className="flex items-center justify-between">
      <span className="text-2xl font-bold">${course.price}</span>
      <button
        onClick={() => onSelect(course)}
        className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300"
      >
        View Details
      </button>
    </div>
  </div>
);

const CourseModal = ({ course, onClose }) => {
  if (!course) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white border-2 border-black w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b-2 border-black">
          <h2 className="text-3xl font-serif font-bold">{course.title}</h2>
          <button onClick={onClose} className="hover:bg-black hover:text-white p-2 transition-colors duration-300">
            <Icon name="X" className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-64 object-cover mb-6"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Course';
            }}
          />
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-serif font-bold mb-4">Course Details</h3>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3">
                  <Icon name="Clock" className="w-5 h-5" />
                  <span>Duration: {course.duration}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="User" className="w-5 h-5" />
                  <span>Instructor: {course.coach}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="Users" className="w-5 h-5" />
                  <span>Enrolled: {course.students} students</span>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="BarChart" className="w-5 h-5" />
                  <span>Level: {course.level}</span>
                </div>
              </div>
              <p className="mb-6">{course.fullDescription}</p>
              <div className="mb-6">
                <h4 className="font-serif font-bold mb-2">What You'll Learn</h4>
                <ul className="list-disc list-inside space-y-1">
                  {course.learningOutcomes.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold mb-4">Curriculum</h3>
              <div className="space-y-3 mb-6">
                {course.curriculum.map((week, i) => (
                  <div key={i} className="border border-black p-3">
                    <div className="font-bold">Week {i + 1}</div>
                    <div>{week.topic}</div>
                  </div>
                ))}
              </div>
              <div className="border-2 border-black p-6 mb-6">
                <div className="text-3xl font-bold mb-2">${course.price}</div>
                <p className="mb-4">One-time payment for full course access</p>
                <button className="w-full border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300">
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RecommendedCourses = ({ courses, currentId }) => {
  const recommended = courses.filter((c) => c.id !== currentId).slice(0, 3);

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-12">Recommended Courses</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          {recommended.map((course) => (
            <CourseCard key={course.id} course={course} onSelect={() => {}} />
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingInformation = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12 text-center">Pricing</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="border-2 border-black p-8 text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Beginner</h3>
          <div className="text-4xl font-bold mb-4">$199</div>
          <p className="mb-6">4-week foundation courses</p>
          <ul className="space-y-2 mb-6 text-left">
            <li>• Basic rules & tactics</li>
            <li>• Opening principles</li>
            <li>• Simple endgames</li>
            <li>• Practice puzzles</li>
          </ul>
          <button className="w-full border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300">
            View Courses
          </button>
        </div>
        <div className="border-2 border-black p-8 text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Intermediate</h3>
          <div className="text-4xl font-bold mb-4">$399</div>
          <p className="mb-6">6-week strategy courses</p>
          <ul className="space-y-2 mb-6 text-left">
            <li>• Positional play</li>
            <li>• Tactical combinations</li>
            <li>• Opening theory</li>
            <li>• Game analysis</li>
          </ul>
          <button className="w-full border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300">
            View Courses
          </button>
        </div>
        <div className="border-2 border-black p-8 text-center">
          <h3 className="text-2xl font-serif font-bold mb-4">Advanced</h3>
          <div className="text-4xl font-bold mb-4">$599</div>
          <p className="mb-6">8-week master classes</p>
          <ul className="space-y-2 mb-6 text-left">
            <li>• Deep strategy</li>
            <li>• Endgame technique</li>
            <li>• Tournament prep</li>
            <li>• GM insights</li>
          </ul>
          <button className="w-full border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300">
            View Courses
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedLevel, setSelectedLevel] = useState("All");
  const [selectedCourse, setSelectedCourse] = useState(null);

  useEffect(() => {
    // TODO: connect API endpoint /api/courses
    const mockCourses = [
      {
        id: 1,
        title: "Opening Principles for Beginners",
        description: "Master the fundamentals of chess openings",
        fullDescription: "This comprehensive course covers all essential opening principles, helping you start every game with confidence. Learn development, center control, king safety, and more.",
        level: "Beginner",
        category: "Opening",
        duration: "4 weeks",
        price: 199,
        coach: "IM Sarah Chen",
        students: 156,
        image: "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=800&h=600&fit=crop&auto=format",
        learningOutcomes: [
          "Understand opening principles",
          "Develop pieces effectively",
          "Control the center",
          "Castle for king safety"
        ],
        curriculum: [
          { topic: "Introduction to Opening Principles" },
          { topic: "Development and Tempo" },
          { topic: "Center Control" },
          { topic: "King Safety and Castling" }
        ]
      },
      {
        id: 2,
        title: "Tactical Patterns Mastery",
        description: "Recognize and execute tactical combinations",
        fullDescription: "Develop your tactical vision with this intensive course covering forks, pins, skewers, discovered attacks, and more combinational themes.",
        level: "Intermediate",
        category: "Tactics",
        duration: "6 weeks",
        price: 299,
        coach: "GM Alex Rodriguez",
        students: 89,
        image: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?w=800&h=600&fit=crop&auto=format",
        learningOutcomes: [
          "Spot tactical opportunities",
          "Calculate combinations",
          "Avoid tactical traps",
          "Execute mating patterns"
        ],
        curriculum: [
          { topic: "Forks and Double Attacks" },
          { topic: "Pins and Skewers" },
          { topic: "Discovered Attacks" },
          { topic: "Back Rank Mates" },
          { topic: "Sacrificial Combinations" },
          { topic: "Advanced Tactics" }
        ]
      },
      {
        id: 3,
        title: "Endgame Technique",
        description: "Convert advantages in the final phase",
        fullDescription: "Master the art of endgame play with essential theoretical positions, practical techniques, and conversion strategies.",
        level: "Advanced",
        category: "Endgame",
        duration: "8 weeks",
        price: 399,
        coach: "GM Ivan Sokolov",
        students: 67,
        image: "https://images.unsplash.com/photo-1605372227917-8fe383983c02?w=800&h=600&fit=crop&auto=format",
        learningOutcomes: [
          "Master basic endgames",
          "Understand opposition",
          "Convert material advantages",
          "Defend difficult positions"
        ],
        curriculum: [
          { topic: "King and Pawn Endings" },
          { topic: "Rook Endgames" },
          { topic: "Minor Piece Endings" },
          { topic: "Queen Endings" },
          { topic: "Advanced Techniques" },
          { topic: "Practical Play" },
          { topic: "Time Management" },
          { topic: "Tournament Preparation" }
        ]
      },
      {
        id: 4,
        title: "Strategic Planning",
        description: "Develop long-term positional understanding",
        fullDescription: "Learn to formulate and execute strategic plans based on pawn structure, piece activity, and positional factors.",
        level: "Intermediate",
        category: "Strategy",
        duration: "6 weeks",
        price: 349,
        coach: "IM Lisa Wang",
        students: 112,
        image: "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?w=800&h=600&fit=crop&auto=format",
        learningOutcomes: [
          "Evaluate positions",
          "Create strategic plans",
          "Understand pawn structures",
          "Coordinate pieces effectively"
        ],
        curriculum: [
          { topic: "Positional Evaluation" },
          { topic: "Pawn Structure Basics" },
          { topic: "Good vs Bad Pieces" },
          { topic: "Strategic Planning" },
          { topic: "Prophylaxis" },
          { topic: "Transformation" }
        ]
      },
      {
        id: 5,
        title: "Sicilian Defense Deep Dive",
        description: "Master the most popular opening",
        fullDescription: "Comprehensive coverage of the Sicilian Defense, including Najdorf, Dragon, and Scheveningen variations.",
        level: "Advanced",
        category: "Opening",
        duration: "8 weeks",
        price: 449,
        coach: "GM Magnus Petrov",
        students: 43,
        image: "https://images.unsplash.com/photo-1522098593008-cf2667b43f97?w=800&h=600&fit=crop&auto=format",
        learningOutcomes: [
          "Understand Sicilian structures",
          "Master key variations",
          "Handle typical positions",
          "Prepare opening repertoire"
        ],
        curriculum: [
          { topic: "Introduction to Sicilian" },
          { topic: "Najdorf Variation" },
          { topic: "Dragon Variation" },
          { topic: "Scheveningen Setup" },
          { topic: "Anti-Sicilian Systems" },
          { topic: "Typical Middlegames" },
          { topic: "Endgame Transitions" },
          { topic: "Modern Theory" }
        ]
      },
      {
        id: 6,
        title: "Chess Fundamentals",
        description: "Build a solid foundation for beginners",
        fullDescription: "Perfect starting point for new players. Learn rules, basic tactics, and fundamental strategies.",
        level: "Beginner",
        category: "Strategy",
        duration: "4 weeks",
        price: 149,
        coach: "FM David Kim",
        students: 234,
        image: "https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=800&h=600&fit=crop&auto=format",
        learningOutcomes: [
          "Understand all rules",
          "Basic tactical patterns",
          "Opening principles",
          "Simple endgames"
        ],
        curriculum: [
          { topic: "Board Setup and Rules" },
          { topic: "Piece Movement" },
          { topic: "Basic Tactics" },
          { topic: "First Opening Principles" }
        ]
      }
    ];
    setCourses(mockCourses);
    setFilteredCourses(mockCourses);
  }, []);

  useEffect(() => {
    let filtered = courses;
    if (selectedCategory !== "All") {
      filtered = filtered.filter((c) => c.category === selectedCategory);
    }
    if (selectedLevel !== "All") {
      filtered = filtered.filter((c) => c.level === selectedLevel);
    }
    setFilteredCourses(filtered);
  }, [selectedCategory, selectedLevel, courses]);

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <Hero />
        <CourseCategories selected={selectedCategory} setSelected={setSelectedCategory} />
        <LevelFilters level={selectedLevel} setLevel={setSelectedLevel} />
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-5xl font-serif mb-12">All Courses ({filteredCourses.length})</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} onSelect={setSelectedCourse} />
              ))}
            </div>
          </div>
        </section>
        <RecommendedCourses courses={courses} currentId={selectedCourse?.id} />
        <PricingInformation />
      </main>
      <Footer />
      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </div>
  );
};

export default Courses;