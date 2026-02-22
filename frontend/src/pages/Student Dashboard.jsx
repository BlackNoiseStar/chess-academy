import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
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
          <Link to="/dashboard" className="hover:underline">Dashboard</Link>
          <Link to="/courses" className="hover:underline">Courses</Link>
          <Link to="/schedule" className="hover:underline">Schedule</Link>
          <Link to="/tournaments" className="hover:underline">Tournaments</Link>
          <button
            onClick={() => {
              localStorage.removeItem('authToken');
              window.location.reload();
            }}
            className="hover:underline"
          >
            Logout
          </button>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          <Icon name={open ? "X" : "Menu"} className="w-6 h-6" />
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t-2 border-black">
          <nav className="flex flex-col gap-4 p-4">
            <Link to="/dashboard" onClick={() => setOpen(false)} className="hover:underline">Dashboard</Link>
            <Link to="/courses" onClick={() => setOpen(false)} className="hover:underline">Courses</Link>
            <Link to="/schedule" onClick={() => setOpen(false)} className="hover:underline">Schedule</Link>
            <Link to="/tournaments" onClick={() => setOpen(false)} className="hover:underline">Tournaments</Link>
            <button
              onClick={() => {
                localStorage.removeItem('authToken');
                window.location.reload();
              }}
              className="hover:underline text-left"
            >
              Logout
            </button>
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
            <li><Link to="/dashboard" className="hover:underline">Dashboard</Link></li>
            <li><Link to="/courses" className="hover:underline">Courses</Link></li>
            <li><Link to="/schedule" className="hover:underline">Schedule</Link></li>
            <li><Link to="/tournaments" className="hover:underline">Tournaments</Link></li>
            <li><Link to="/news" className="hover:underline">News</Link></li>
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

const ProgressOverview = ({ student }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Welcome back, {student.name}</h2>
      <div className="grid md:grid-cols-4 gap-6">
        <div className="border-2 border-black p-6">
          <div className="flex items-center gap-4 mb-4">
            <Icon name="TrendingUp" className="w-8 h-8" />
            <h3 className="text-xl font-serif font-bold">Rating Progress</h3>
          </div>
          <div className="text-3xl font-bold mb-2">{student.currentRating}</div>
          <div className="text-sm">+{student.ratingGain} this month</div>
        </div>
        <div className="border-2 border-black p-6">
          <div className="flex items-center gap-4 mb-4">
            <Icon name="BookOpen" className="w-8 h-8" />
            <h3 className="text-xl font-serif font-bold">Courses Active</h3>
          </div>
          <div className="text-3xl font-bold mb-2">{student.activeCourses}</div>
          <div className="text-sm">{student.completedCourses} completed</div>
        </div>
        <div className="border-2 border-black p-6">
          <div className="flex items-center gap-4 mb-4">
            <Icon name="Trophy" className="w-8 h-8" />
            <h3 className="text-xl font-serif font-bold">Tournaments</h3>
          </div>
          <div className="text-3xl font-bold mb-2">{student.tournamentsPlayed}</div>
          <div className="text-sm">{student.tournamentWins} wins</div>
        </div>
        <div className="border-2 border-black p-6">
          <div className="flex items-center gap-4 mb-4">
            <Icon name="Clock" className="w-8 h-8" />
            <h3 className="text-xl font-serif font-bold">Study Time</h3>
          </div>
          <div className="text-3xl font-bold mb-2">{student.studyHours}h</div>
          <div className="text-sm">This month</div>
        </div>
      </div>
    </div>
  </section>
);

const CurrentCourses = ({ courses }) => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Current Courses</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
        {courses.map((course) => (
          <div key={course.id} className="border-2 border-black p-6">
            <div className="mb-4">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Course';
                }}
              />
            </div>
            <h3 className="text-xl font-serif font-bold mb-2">{course.title}</h3>
            <p className="mb-4">{course.instructor}</p>
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <span className="text-sm">Progress</span>
                <span className="text-sm">{course.progress}%</span>
              </div>
              <div className="border-2 border-black h-2">
                <div
                  className="bg-black h-full transition-all duration-300"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
            <div className="flex items-center justify-between mb-4 text-sm">
              <span>{course.completedLessons}/{course.totalLessons} lessons</span>
              <span>{course.timeSpent}h spent</span>
            </div>
            <Link
              to={`/courses/${course.id}`}
              className="block border-2 border-black py-2 text-center hover:bg-black hover:text-white transition-colors duration-300"
            >
              Continue Learning
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const UpcomingLessons = ({ lessons }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Upcoming Lessons</h2>
      <div className="space-y-4">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="border-2 border-black p-6">
            <div className="grid md:grid-cols-4 gap-6 items-center">
              <div>
                <h3 className="font-bold">{lesson.title}</h3>
                <p className="text-sm">{lesson.course}</p>
              </div>
              <div>
                <p className="font-bold">{lesson.date}</p>
                <p className="text-sm">{lesson.time}</p>
              </div>
              <div>
                <p className="font-bold">{lesson.instructor}</p>
                <p className="text-sm">{lesson.type}</p>
              </div>
              <div className="flex gap-2">
                <button className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">
                  Join
                </button>
                <button className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">
                  Reschedule
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Achievements = ({ achievements }) => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Recent Achievements</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievements.map((achievement) => (
          <div key={achievement.id} className="border-2 border-black p-6 text-center">
            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name={achievement.icon} className="w-8 h-8" />
            </div>
            <h3 className="font-bold mb-2">{achievement.title}</h3>
            <p className="text-sm mb-2">{achievement.description}</p>
            <p className="text-xs">{new Date(achievement.date).toLocaleDateString()}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Statistics = ({ stats }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Your Statistics</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div className="border-2 border-black p-8">
          <h3 className="text-xl font-serif font-bold mb-6">Rating Progress</h3>
          <div className="space-y-4">
            {stats.ratingHistory.map((point, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-20 text-sm">{point.month}</div>
                <div className="flex-1 border-2 border-black h-4 relative">
                  <div
                    className="bg-black h-full"
                    style={{ width: `${(point.rating / 2500) * 100}%` }}
                  />
                </div>
                <div className="w-16 text-sm font-bold">{point.rating}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="border-2 border-black p-8">
          <h3 className="text-xl font-serif font-bold mb-6">Game Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between">
              <span>Games Played</span>
              <span className="font-bold">{stats.gamesPlayed}</span>
            </div>
            <div className="flex justify-between">
              <span>Win Rate</span>
              <span className="font-bold">{stats.winRate}%</span>
            </div>
            <div className="flex justify-between">
              <span>Average Opponent Rating</span>
              <span className="font-bold">{stats.averageOpponentRating}</span>
            </div>
            <div className="flex justify-between">
              <span>Best Win Streak</span>
              <span className="font-bold">{stats.bestWinStreak}</span>
            </div>
            <div className="flex justify-between">
              <span>Favorite Opening</span>
              <span className="font-bold">{stats.favoriteOpening}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const QuickActions = () => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Quick Actions</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link
          to="/schedule"
          className="border-2 border-black p-6 text-center hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="Calendar" className="w-12 h-12 mx-auto mb-4" />
          <h3 className="font-bold mb-2">Book Lesson</h3>
          <p className="text-sm">Schedule your next session</p>
        </Link>
        <Link
          to="/courses"
          className="border-2 border-black p-6 text-center hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="BookOpen" className="w-12 h-12 mx-auto mb-4" />
          <h3 className="font-bold mb-2">Browse Courses</h3>
          <p className="text-sm">Explore new learning paths</p>
        </Link>
        <Link
          to="/tournaments"
          className="border-2 border-black p-6 text-center hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="Trophy" className="w-12 h-12 mx-auto mb-4" />
          <h3 className="font-bold mb-2">Join Tournament</h3>
          <p className="text-sm">Test your skills</p>
        </Link>
        <Link
          to="/coaches"
          className="border-2 border-black p-6 text-center hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="Users" className="w-12 h-12 mx-auto mb-4" />
          <h3 className="font-bold mb-2">Find Coach</h3>
          <p className="text-sm">Get personalized training</p>
        </Link>
      </div>
    </div>
  </section>
);

const StudentDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [student, setStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [upcomingLessons, setUpcomingLessons] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) setIsAuthenticated(true);
  }, []);

  useEffect(() => {
    // TODO: connect API endpoint /api/user/profile
    const mockStudent = {
      id: 1,
      name: "Alex Johnson",
      email: "alex@example.com",
      currentRating: 1650,
      ratingGain: 45,
      activeCourses: 3,
      completedCourses: 12,
      tournamentsPlayed: 8,
      tournamentWins: 2,
      studyHours: 24
    };
    setStudent(mockStudent);

    // TODO: connect API endpoint /api/user/courses
    const mockCourses = [
      {
        id: 1,
        title: "Opening Principles for Beginners",
        instructor: "IM Sarah Chen",
        progress: 75,
        completedLessons: 6,
        totalLessons: 8,
        timeSpent: 12,
        image: "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=800&h=600&fit=crop&auto=format"
      },
      {
        id: 2,
        title: "Tactical Patterns Mastery",
        instructor: "GM Alex Rodriguez",
        progress: 45,
        completedLessons: 9,
        totalLessons: 20,
        timeSpent: 18,
        image: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?w=800&h=600&fit=crop&auto=format"
      },
      {
        id: 3,
        title: "Endgame Technique",
        instructor: "GM Ivan Sokolov",
        progress: 20,
        completedLessons: 4,
        totalLessons: 20,
        timeSpent: 8,
        image: "https://images.unsplash.com/photo-1605372227917-8fe383983c02?w=800&h=600&fit=crop&auto=format"
      }
    ];
    setCourses(mockCourses);

    // TODO: connect API endpoint for upcoming lessons
    const mockLessons = [
      {
        id: 1,
        title: "Sicilian Defense - Najdorf Variation",
        course: "Opening Principles for Beginners",
        date: "Tomorrow",
        time: "7:00 PM",
        instructor: "IM Sarah Chen",
        type: "Group"
      },
      {
        id: 2,
        title: "Fork Patterns in Middlegame",
        course: "Tactical Patterns Mastery",
        date: "Friday",
        time: "6:30 PM",
        instructor: "GM Alex Rodriguez",
        type: "Private"
      },
      {
        id: 3,
        title: "King and Pawn Endings",
        course: "Endgame Technique",
        date: "Monday",
        time: "8:00 PM",
        instructor: "GM Ivan Sokolov",
        type: "Group"
      }
    ];
    setUpcomingLessons(mockLessons);

    // TODO: connect API endpoint for achievements
    const mockAchievements = [
      {
        id: 1,
        title: "First Tournament Win",
        description: "Won your first tournament",
        icon: "Trophy",
        date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        title: "Tactician",
        description: "Solved 100 tactical puzzles",
        icon: "Target",
        date: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 3,
        title: "Endgame Master",
        description: "Completed endgame course",
        icon: "Award",
        date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 4,
        title: "Consistent Learner",
        description: "30 day study streak",
        icon: "Calendar",
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
    setAchievements(mockAchievements);

    // TODO: connect API endpoint /api/user/progress
    const mockStats = {
      ratingHistory: [
        { month: "Jan", rating: 1600 },
        { month: "Feb", rating: 1620 },
        { month: "Mar", rating: 1635 },
        { month: "Apr", rating: 1650 }
      ],
      gamesPlayed: 156,
      winRate: 58,
      averageOpponentRating: 1620,
      bestWinStreak: 7,
      favoriteOpening: "Sicilian Defense"
    };
    setStats(mockStats);
  }, []);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!student || !stats) {
    return (
      <div className="min-h-screen bg-white text-black font-serif flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif mb-4">Loading Dashboard...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <ProgressOverview student={student} />
        <CurrentCourses courses={courses} />
        <UpcomingLessons lessons={upcomingLessons} />
        <Achievements achievements={achievements} />
        <Statistics stats={stats} />
        <QuickActions />
      </main>
      <Footer />
    </div>
  );
};

export default StudentDashboard;