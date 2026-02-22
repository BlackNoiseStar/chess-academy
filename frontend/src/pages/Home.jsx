import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const useCountdown = (targetDate) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
};

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-black">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-20">
        <Link to="/" className="text-2xl font-serif font-bold">Chess Academy</Link>
        <nav className="hidden md:flex items-center gap-8">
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
  <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
    <img
      src="https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=1920&h=1080&fit=crop&auto=format"
      alt="Chess board"
      className="absolute inset-0 w-full h-full object-cover"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/1920x1080/ffffff/000000?text=Chess+Board';
      }}
    />
    <div className="absolute inset-0 bg-white bg-opacity-80"></div>
    <div className="relative container mx-auto px-4 md:px-6 text-center">
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">Chess Academy</h1>
      <p className="text-xl md:text-2xl max-w-2xl mx-auto mb-8">Strategic thinking starts here. Join the elite.</p>
      <Link to="/book-trial" className="inline-block border-2 border-black px-8 py-4 text-lg hover:bg-black hover:text-white transition-colors duration-300">Book Trial Lesson</Link>
    </div>
  </section>
);

const QuickActions = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-3 gap-6 md:gap-12">
        <Link to="/courses" className="group border-2 border-black p-8 hover:bg-black hover:text-white transition-colors duration-300">
          <Icon name="BookOpen" className="w-12 h-12 mb-4" />
          <h3 className="text-2xl font-serif font-bold mb-2">Courses</h3>
          <p>Structured curriculum from beginner to master.</p>
        </Link>
        <Link to="/schedule" className="group border-2 border-black p-8 hover:bg-black hover:text-white transition-colors duration-300">
          <Icon name="Calendar" className="w-12 h-12 mb-4" />
          <h3 className="text-2xl font-serif font-bold mb-2">Schedule</h3>
          <p>Flexible timing to fit your lifestyle.</p>
        </Link>
        <Link to="/tournaments" className="group border-2 border-black p-8 hover:bg-black hover:text-white transition-colors duration-300">
          <Icon name="Trophy" className="w-12 h-12 mb-4" />
          <h3 className="text-2xl font-serif font-bold mb-2">Tournaments</h3>
          <p>Compete and climb the rankings.</p>
        </Link>
      </div>
    </div>
  </section>
);

const FeaturedCourseCard = ({ course }) => (
  <div className="border-2 border-black p-6">
    <img
      src={course.image}
      alt={course.title}
      className="w-full h-48 object-cover mb-4"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Course';
      }}
    />
    <h4 className="text-xl font-serif font-bold mb-2">{course.title}</h4>
    <p className="mb-4">{course.description}</p>
    <div className="flex items-center justify-between mb-4">
      <span className="text-sm border border-black px-2 py-1">{course.level}</span>
      <span className="font-bold">{course.duration}</span>
    </div>
    <Link to={`/courses/${course.id}`} className="inline-block border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">View Course</Link>
  </div>
);

const FeaturedCourses = () => {
  const [courses] = useState([
    {
      id: 1,
      title: "Grandmaster Strategies",
      description: "Advanced tactical patterns and endgame mastery.",
      level: "Advanced",
      duration: "8 weeks",
      image: "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?w=800&h=600&fit=crop&auto=format"
    },
    {
      id: 2,
      title: "Opening Principles",
      description: "Build a solid foundation from move one.",
      level: "Beginner",
      duration: "4 weeks",
      image: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?w=800&h=600&fit=crop&auto=format"
    },
    {
      id: 3,
      title: "Middle Game Tactics",
      description: "Calculate combinations and seize initiative.",
      level: "Intermediate",
      duration: "6 weeks",
      image: "https://images.unsplash.com/photo-1605372227917-8fe383983c02?w=800&h=600&fit=crop&auto=format"
    }
  ]);

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Featured Courses</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          {courses.map((course) => (
            <FeaturedCourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TournamentCard = ({ tournament }) => {
  const countdown = useCountdown(tournament.date);

  return (
    <div className="border-2 border-black p-6">
      <h4 className="text-xl font-serif font-bold mb-2">{tournament.name}</h4>
      <p className="mb-4">{tournament.format} &bull; {tournament.prize}</p>
      <div className="grid grid-cols-4 gap-2 mb-4 text-center">
        <div>
          <div className="text-2xl font-bold">{countdown.days}</div>
          <div className="text-xs">Days</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{countdown.hours}</div>
          <div className="text-xs">Hours</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{countdown.minutes}</div>
          <div className="text-xs">Minutes</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{countdown.seconds}</div>
          <div className="text-xs">Seconds</div>
        </div>
      </div>
      <Link to={`/tournaments/${tournament.id}`} className="inline-block border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">Join Tournament</Link>
    </div>
  );
};

const UpcomingTournaments = () => {
  const [tournaments] = useState([
    {
      id: 1,
      name: "Winter Championship",
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      format: "Swiss",
      prize: "$5,000"
    },
    {
      id: 2,
      name: "Rapid Fire Cup",
      date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      format: "Rapid",
      prize: "$2,000"
    }
  ]);

  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Upcoming Tournaments</h2>
        <div className="grid md:grid-cols-2 gap-6 md:gap-12">
          {tournaments.map((tournament) => (
            <TournamentCard key={tournament.id} tournament={tournament} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ testimonial }) => (
  <div className="border-2 border-black p-6">
    <img
      src={testimonial.image}
      alt={testimonial.name}
      className="w-16 h-16 rounded-full object-cover mb-4"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/100x100/ffffff/000000?text=Photo';
      }}
    />
    <blockquote className="mb-4 italic">"{testimonial.quote}"</blockquote>
    <div className="font-bold">{testimonial.name}</div>
    <div className="text-sm">{testimonial.role}</div>
  </div>
);

const StudentTestimonials = () => {
  const [testimonials] = useState([
    {
      id: 1,
      name: "Alex Johnson",
      role: "Student, 12 years old",
      quote: "The coaches here transformed my game. I went from 800 to 1600 ELO in one year!",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop&auto=format"
    },
    {
      id: 2,
      name: "Sarah Chen",
      role: "Parent",
      quote: "My daughter loves the classes. The instructors are patient and make learning fun.",
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=200&fit=crop&auto=format"
    },
    {
      id: 3,
      name: "Michael Rodriguez",
      role: "Adult Student",
      quote: "Finally understanding the strategic depth of chess. Worth every penny.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format"
    }
  ]);

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Student Testimonials</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

const NewsCard = ({ news }) => (
  <div className="border-2 border-black p-6">
    <img
      src={news.image}
      alt={news.title}
      className="w-full h-48 object-cover mb-4"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=News';
      }}
    />
    <h4 className="text-xl font-serif font-bold mb-2">{news.title}</h4>
    <p className="mb-4">{news.excerpt}</p>
    <Link to={`/news/${news.id}`} className="inline-block border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">Read More</Link>
  </div>
);

const LatestNews = () => {
  const [news] = useState([
    {
      id: 1,
      title: "New Grandmaster Joins Faculty",
      excerpt: "We're thrilled to welcome GM Ivan Sokolov to our coaching team.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&auto=format"
    },
    {
      id: 2,
      title: "Student Wins National Title",
      excerpt: "Congratulations to Emma Liu for winning the U18 National Championship.",
      image: "https://images.unsplash.com/photo-1522098593008-cf2667b43f97?w=800&h=600&fit=crop&auto=format"
    },
    {
      id: 3,
      title: "Online Platform Launch",
      excerpt: "Now offering interactive lessons and puzzles on our new digital platform.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop&auto=format"
    }
  ]);

  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Latest News</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          {news.map((item) => (
            <NewsCard key={item.id} news={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <Hero />
        <QuickActions />
        <FeaturedCourses />
        <UpcomingTournaments />
        <StudentTestimonials />
        <LatestNews />
      </main>
      <Footer />
    </div>
  );
};

export default Home;