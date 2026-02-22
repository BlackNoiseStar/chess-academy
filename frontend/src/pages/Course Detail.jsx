import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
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

const CourseOverview = ({ course }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-96 object-cover border-2 border-black"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Course';
            }}
          />
        </div>
        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="border border-black px-3 py-1 text-sm">{course.level}</span>
            <span className="border border-black px-3 py-1 text-sm">{course.category}</span>
          </div>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif mb-6">{course.title}</h1>
          <p className="text-lg mb-8 max-w-prose">{course.fullDescription}</p>
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="border-2 border-black p-4">
              <div className="flex items-center gap-3 mb-2">
                <Icon name="Clock" className="w-5 h-5" />
                <span className="font-bold">Duration</span>
              </div>
              <p>{course.duration}</p>
            </div>
            <div className="border-2 border-black p-4">
              <div className="flex items-center gap-3 mb-2">
                <Icon name="Users" className="w-5 h-5" />
                <span className="font-bold">Students</span>
              </div>
              <p>{course.students} enrolled</p>
            </div>
          </div>
          <div className="border-2 border-black p-6 mb-8">
            <div className="text-4xl font-bold mb-2">${course.price}</div>
            <p className="mb-4">One-time payment for full course access</p>
            <button className="w-full border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300">
              Enroll Now
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const CurriculumBreakdown = ({ curriculum }) => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Curriculum Breakdown</h2>
      <div className="space-y-6">
        {curriculum.map((week, index) => (
          <div key={index} className="border-2 border-black p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="border-2 border-black w-12 h-12 flex items-center justify-center font-bold">
                {index + 1}
              </div>
              <h3 className="text-xl font-serif font-bold">Week {index + 1}</h3>
            </div>
            <h4 className="font-bold mb-2">{week.topic}</h4>
            <p>{week.description}</p>
            {week.materials && (
              <div className="mt-4">
                <h5 className="font-bold mb-2">Materials:</h5>
                <ul className="list-disc list-inside space-y-1">
                  {week.materials.map((material, i) => (
                    <li key={i}>{material}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CoachInformation = ({ coach }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Your Instructor</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <img
            src={coach.image}
            alt={coach.name}
            className="w-full h-80 object-cover border-2 border-black"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/400x600/ffffff/000000?text=Coach';
            }}
          />
        </div>
        <div className="md:col-span-2">
          <h3 className="text-2xl font-serif font-bold mb-2">{coach.name}</h3>
          <p className="font-bold mb-4">{coach.title}</p>
          <p className="mb-6 max-w-prose">{coach.bio}</p>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="border-2 border-black p-4">
              <div className="flex items-center gap-3 mb-2">
                <Icon name="Award" className="w-5 h-5" />
                <span className="font-bold">Peak Rating</span>
              </div>
              <p>{coach.peakRating}</p>
            </div>
            <div className="border-2 border-black p-4">
              <div className="flex items-center gap-3 mb-2">
                <Icon name="Star" className="w-5 h-5" />
                <span className="font-bold">Experience</span>
              </div>
              <p>{coach.experience}</p>
            </div>
          </div>
          <div className="mb-6">
            <h4 className="font-bold mb-2">Specialties:</h4>
            <div className="flex flex-wrap gap-2">
              {coach.specialties.map((specialty, index) => (
                <span key={index} className="border border-black px-3 py-1 text-sm">
                  {specialty}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-2">Notable Achievements:</h4>
            <ul className="list-disc list-inside space-y-1">
              {coach.achievements.map((achievement, index) => (
                <li key={index}>{achievement}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const StudentReviews = ({ reviews }) => {
  const [sortBy, setSortBy] = useState("recent");
  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    return new Date(b.date) - new Date(a.date);
  });

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-5xl font-serif">Student Reviews</h2>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border-2 border-black px-4 py-2 bg-white"
          >
            <option value="recent">Most Recent</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedReviews.map((review, index) => (
            <div key={index} className="border-2 border-black p-6">
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/100x100/ffffff/000000?text=Photo';
                  }}
                />
                <div>
                  <h4 className="font-bold">{review.name}</h4>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Icon
                        key={i}
                        name={i < review.rating ? "Star" : "Star"}
                        className={`w-4 h-4 ${i < review.rating ? "fill-black" : ""}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="mb-4">{review.comment}</p>
              <div className="text-sm text-gray-600">
                {new Date(review.date).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const EnrollmentCTA = ({ course }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <div className="border-2 border-black p-8 md:p-12 text-center">
        <h2 className="text-3xl md:text-5xl font-serif mb-6">Ready to Start?</h2>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Join {course.students} students who have already enrolled in this course and started their journey to chess mastery.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
          <div className="text-4xl font-bold">${course.price}</div>
          <div className="text-lg">One-time payment</div>
          <div className="border border-black px-3 py-1 text-sm">30-day money-back guarantee</div>
        </div>
        <button className="border-2 border-black px-8 py-4 text-lg hover:bg-black hover:text-white transition-colors duration-300 mb-4">
          Enroll Now
        </button>
        <p className="text-sm">Lifetime access • Certificate of completion • Downloadable resources</p>
      </div>
    </div>
  </section>
);

const RelatedCourses = ({ courses, currentId }) => {
  const related = courses.filter((c) => c.id !== currentId).slice(0, 3);

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-12">You Might Also Like</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          {related.map((course) => (
            <Link key={course.id} to={`/courses/${course.id}`} className="group border-2 border-black p-6 hover:bg-black hover:text-white transition-colors duration-300">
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
                <span className="text-sm border border-current px-2 py-1">{course.level}</span>
                <span className="text-sm">{course.duration}</span>
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">{course.title}</h3>
              <p className="mb-4 text-sm">{course.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">${course.price}</span>
                <span className="text-sm">View Course →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const CourseDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // TODO: connect API endpoint /api/courses/:id
    const mockCourses = [
      {
        id: 1,
        title: "Opening Principles for Beginners",
        description: "Master the fundamentals of chess openings",
        fullDescription: "This comprehensive course covers all essential opening principles, helping you start every game with confidence. Learn development, center control, king safety, and more through interactive lessons and practical exercises.",
        level: "Beginner",
        category: "Opening",
        duration: "4 weeks",
        price: 199,
        students: 156,
        image: "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=1200&h=800&fit=crop&auto=format",
        learningOutcomes: [
          "Understand and apply fundamental opening principles",
          "Develop pieces effectively and efficiently",
          "Control the center of the board",
          "Castle for king safety at the right time",
          "Avoid common opening traps and mistakes"
        ],
        curriculum: [
          { topic: "Introduction to Opening Principles", description: "Understanding the key concepts that guide all good openings", materials: ["Video lectures", "Interactive exercises", "Practice positions"] },
          { topic: "Development and Tempo", description: "Learn to develop your pieces quickly while maintaining initiative", materials: ["Puzzle set", "Annotated games", "Quiz"] },
          { topic: "Center Control", description: "Master the importance of central squares and piece activity", materials: ["Video analysis", "Practice games", "Homework"] },
          { topic: "King Safety and Castling", description: "When and how to castle for maximum safety and piece coordination", materials: ["Video lessons", "Practical examples", "Test positions"] }
        ],
        coach: {
          name: "Sarah Chen",
          title: "International Master",
          bio: "Sarah is an experienced chess instructor with over 10 years of teaching experience. She has coached numerous national champions and specializes in opening theory and strategic planning.",
          image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=600&h=800&fit=crop&auto=format",
          peakRating: "2450 ELO",
          experience: "15+ years",
          specialties: ["Opening Theory", "Strategic Planning", "Beginner Instruction"],
          achievements: [
            "Women's International Master (2015)",
            "National Coach of the Year (2020)",
            "Author of 'Opening Principles Simplified'",
            "Coached 3 National Champions"
          ]
        },
        reviews: [
          {
            name: "John Smith",
            rating: 5,
            comment: "Excellent course! Sarah explains everything clearly and the exercises really help reinforce the concepts.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&auto=format",
            date: "2024-01-15"
          },
          {
            name: "Emily Rodriguez",
            rating: 5,
            comment: "This course transformed my opening play. I finally understand why certain moves are played and can anticipate my opponent's plans.",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=200&h=200&fit=crop&auto=format",
            date: "2024-01-10"
          },
          {
            name: "Michael Zhang",
            rating: 4,
            comment: "Very comprehensive introduction to openings. The pacing is perfect for beginners like me.",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format",
            date: "2024-01-05"
          }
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
        students: 89,
        image: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?w=1200&h=800&fit=crop&auto=format",
        learningOutcomes: [
          "Spot tactical opportunities in any position",
          "Calculate combinations 3-5 moves ahead",
          "Avoid falling into tactical traps",
          "Execute mating patterns with precision"
        ],
        curriculum: [
          { topic: "Forks and Double Attacks", description: "Master the art of attacking two targets simultaneously", materials: ["Puzzle database", "Video examples", "Practice sheets"] },
          { topic: "Pins and Skewers", description: "Learn to immobilize and capture pieces through tactical motifs", materials: ["Interactive puzzles", "Game analysis", "Quiz"] },
          { topic: "Discovered Attacks", description: "Unleash powerful attacks by moving pieces to reveal threats", materials: ["Video lectures", "Exercise set", "Homework"] },
          { topic: "Back Rank Mates", description: "Execute classic mating patterns using back rank weaknesses", materials: ["Pattern recognition drills", "Mate in 2-3 puzzles"] },
          { topic: "Sacrificial Combinations", description: "Understand when and how to sacrifice material for attack", materials: ["Famous game examples", "Calculation exercises"] },
          { topic: "Advanced Tactics", description: "Complex combinations and calculation techniques", materials: ["Master level puzzles", "Time pressure exercises"] }
        ],
        coach: {
          name: "Alex Rodriguez",
          title: "Grandmaster",
          bio: "GM Rodriguez is renowned for his tactical brilliance and has won numerous international tournaments. He brings decades of competitive experience to his teaching.",
          image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop&auto=format",
          peakRating: "2650 ELO",
          experience: "20+ years",
          specialties: ["Tactical Training", "Calculation Methods", "Competitive Play"],
          achievements: [
            "Grandmaster (2010)",
            "3-time National Champion",
            "Olympiad Gold Medalist",
            "Peak Rating 2650"
          ]
        },
        reviews: [
          {
            name: "Lisa Wang",
            rating: 5,
            comment: "Alex's tactical course is phenomenal. My calculation ability improved dramatically after just a few weeks.",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=200&h=200&fit=crop&auto=format",
            date: "2024-01-20"
          },
          {
            name: "David Kim",
            rating: 5,
            comment: "The puzzles are challenging but perfectly structured. I can now see tactics much faster in my games.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&auto=format",
            date: "2024-01-18"
          }
        ]
      }
    ];
    setCourses(mockCourses);
    const found = mockCourses.find((c) => c.id === parseInt(id));
    setCourse(found);
  }, [id]);

  if (!course) {
    return (
      <div className="min-h-screen bg-white text-black font-serif flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif mb-4">Course Not Found</h1>
          <Link to="/courses" className="border-2 border-black px-6 py-3 hover:bg-black hover:text-white transition-colors duration-300">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <CourseOverview course={course} />
        <CurriculumBreakdown curriculum={course.curriculum} />
        <CoachInformation coach={course.coach} />
        <StudentReviews reviews={course.reviews} />
        <EnrollmentCTA course={course} />
        <RelatedCourses courses={courses} currentId={course.id} />
      </main>
      <Footer />
    </div>
  );
};

export default CourseDetail;