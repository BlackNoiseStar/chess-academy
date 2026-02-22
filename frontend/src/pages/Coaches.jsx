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
          <Link to="/coaches" className="hover:underline">Coaches</Link>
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
            <Link to="/coaches" onClick={() => setOpen(false)} className="hover:underline">Coaches</Link>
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
            <li><Link to="/coaches" className="hover:underline">Coaches</Link></li>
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
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">Our Coaches</h1>
      <p className="text-xl md:text-2xl max-w-3xl mx-auto">Learn from world-class instructors and grandmasters</p>
    </div>
  </section>
);

const SpecializationFilters = ({ selected, setSelected }) => {
  const specializations = [
    "All",
    "Opening Theory",
    "Endgame Technique",
    "Tactical Training",
    "Strategic Planning",
    "Beginner Instruction",
    "Competitive Play"
  ];

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-8">Specializations</h2>
        <div className="flex flex-wrap gap-4">
          {specializations.map((spec) => (
            <button
              key={spec}
              onClick={() => setSelected(spec)}
              className={`border-2 border-black px-4 py-2 transition-colors duration-300 ${
                selected === spec ? "bg-black text-white" : "hover:bg-black hover:text-white"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const CoachCard = ({ coach }) => (
  <div className="group border-2 border-black p-6 hover:border-black transition-all duration-300">
    <div className="mb-6">
      <img
        src={coach.image}
        alt={coach.name}
        className="w-full h-64 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://placehold.co/600x400/ffffff/000000?text=Coach';
        }}
      />
    </div>
    <div className="mb-4">
      <h3 className="text-xl font-serif font-bold mb-1">{coach.name}</h3>
      <p className="font-bold">{coach.title}</p>
      <div className="flex items-center gap-1 mt-2">
        {[...Array(5)].map((_, i) => (
          <Icon
            key={i}
            name={i < Math.floor(coach.rating) ? "Star" : "Star"}
            className={`w-4 h-4 ${i < Math.floor(coach.rating) ? "fill-black" : ""}`}
          />
        ))}
        <span className="ml-2 text-sm">({coach.reviewCount})</span>
      </div>
    </div>
    <div className="mb-4">
      <h4 className="font-bold mb-2">Specialties:</h4>
      <div className="flex flex-wrap gap-2">
        {coach.specialties.map((specialty, index) => (
          <span key={index} className="border border-black px-2 py-1 text-xs">
            {specialty}
          </span>
        ))}
      </div>
    </div>
    <div className="mb-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon name="Award" className="w-4 h-4" />
        <span className="text-sm">Peak Rating: {coach.peakRating}</span>
      </div>
      <div className="flex items-center gap-2 mb-2">
        <Icon name="Clock" className="w-4 h-4" />
        <span className="text-sm">{coach.experience} experience</span>
      </div>
      <div className="flex items-center gap-2">
        <Icon name="DollarSign" className="w-4 h-4" />
        <span className="text-sm">From ${coach.hourlyRate}/hour</span>
      </div>
    </div>
    <div className="mb-6">
      <div className={`inline-flex items-center gap-2 px-3 py-1 text-sm ${
        coach.availability === "available" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
      }`}>
        <div className={`w-2 h-2 rounded-full ${
          coach.availability === "available" ? "bg-green-500" : "bg-red-500"
        }`} />
        {coach.availability === "available" ? "Available" : "Fully Booked"}
      </div>
    </div>
    <div className="space-y-3">
      <Link
        to={`/schedule?coach=${coach.id}`}
        className={`w-full border-2 border-black py-3 text-center block transition-colors duration-300 ${
          coach.availability === "available"
            ? "hover:bg-black hover:text-white"
            : "opacity-50 cursor-not-allowed"
        }`}
        onClick={(e) => coach.availability !== "available" && e.preventDefault()}
      >
        Book Lesson
      </Link>
      <button className="w-full border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300">
        View Profile
      </button>
    </div>
  </div>
);

const AchievementsShowcase = ({ coaches }) => {
  const stats = {
    grandmasters: coaches.filter(c => c.title.includes("Grandmaster")).length,
    internationalMasters: coaches.filter(c => c.title.includes("International Master")).length,
    averageRating: Math.round(coaches.reduce((acc, c) => acc + parseInt(c.peakRating), 0) / coaches.length),
    totalReviews: coaches.reduce((acc, c) => acc + c.reviewCount, 0)
  };

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-12 text-center">Our Achievements</h2>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="border-2 border-black p-6 text-center">
            <div className="text-4xl font-bold mb-2">{stats.grandmasters}</div>
            <p>Grandmasters</p>
          </div>
          <div className="border-2 border-black p-6 text-center">
            <div className="text-4xl font-bold mb-2">{stats.internationalMasters}</div>
            <p>International Masters</p>
          </div>
          <div className="border-2 border-black p-6 text-center">
            <div className="text-4xl font-bold mb-2">{stats.averageRating}+</div>
            <p>Average Peak Rating</p>
          </div>
          <div className="border-2 border-black p-6 text-center">
            <div className="text-4xl font-bold mb-2">{stats.totalReviews}+</div>
            <p>Student Reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactOptions = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12 text-center">Get in Touch</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="border-2 border-black p-8 text-center">
          <Icon name="Phone" className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-xl font-serif font-bold mb-2">Phone</h3>
          <p>Call us to discuss your coaching needs</p>
          <p className="font-bold mt-2">+1 (555) 123-4567</p>
        </div>
        <div className="border-2 border-black p-8 text-center">
          <Icon name="Mail" className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-xl font-serif font-bold mb-2">Email</h3>
          <p>Send us your questions anytime</p>
          <p className="font-bold mt-2">coaches@chessacademy.com</p>
        </div>
        <div className="border-2 border-black p-8 text-center">
          <Icon name="Calendar" className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-xl font-serif font-bold mb-2">Schedule</h3>
          <p>Book a consultation call</p>
          <Link to="/schedule" className="inline-block mt-2 border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  </section>
);

const Coaches = () => {
  const [coaches, setCoaches] = useState([]);
  const [filteredCoaches, setFilteredCoaches] = useState([]);
  const [selectedSpecialization, setSelectedSpecialization] = useState("All");

  useEffect(() => {
    // TODO: connect API endpoint /api/coaches
    const mockCoaches = [
      {
        id: 1,
        name: "Sarah Chen",
        title: "International Master",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=600&h=600&fit=crop&auto=format",
        rating: 4.9,
        reviewCount: 127,
        specialties: ["Opening Theory", "Beginner Instruction", "Strategic Planning"],
        peakRating: "2450",
        experience: "12+ years",
        hourlyRate: 120,
        availability: "available",
        bio: "Sarah is an experienced chess instructor specializing in opening theory and strategic planning. She has coached numerous national champions and is passionate about helping beginners build strong foundations."
      },
      {
        id: 2,
        name: "Alex Rodriguez",
        title: "Grandmaster",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&auto=format",
        rating: 4.8,
        reviewCount: 89,
        specialties: ["Tactical Training", "Competitive Play", "Advanced Strategy"],
        peakRating: "2650",
        experience: "18+ years",
        hourlyRate: 200,
        availability: "available",
        bio: "GM Rodriguez is renowned for his tactical brilliance and competitive experience. He has won numerous international tournaments and specializes in training advanced players for competition."
      },
      {
        id: 3,
        name: "Lisa Wang",
        title: "FIDE Master",
        image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=600&fit=crop&auto=format",
        rating: 4.7,
        reviewCount: 93,
        specialties: ["Endgame Technique", "Strategic Planning", "Positional Play"],
        peakRating: "2350",
        experience: "10+ years",
        hourlyRate: 90,
        availability: "available",
        bio: "Lisa excels in teaching endgame technique and positional understanding. Her patient approach helps students develop deep strategic thinking and master complex positional concepts."
      },
      {
        id: 4,
        name: "David Kim",
        title: "International Master",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=600&fit=crop&auto=format",
        rating: 4.8,
        reviewCount: 156,
        specialties: ["Tactical Training", "Calculation Methods", "Intermediate Coaching"],
        peakRating: "2500",
        experience: "15+ years",
        hourlyRate: 150,
        availability: "limited",
        bio: "David specializes in tactical training and calculation methods. His systematic approach helps intermediate players improve their tactical vision and calculation accuracy."
      },
      {
        id: 5,
        name: "Maria Petrova",
        title: "Woman Grandmaster",
        image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=600&fit=crop&auto=format",
        rating: 4.9,
        reviewCount: 78,
        specialties: ["Opening Theory", "Competitive Play", "Women's Chess"],
        peakRating: "2400",
        experience: "14+ years",
        hourlyRate: 110,
        availability: "available",
        bio: "Maria is a passionate advocate for women's chess and has coached numerous female champions. She specializes in opening preparation and tournament strategy."
      },
      {
        id: 6,
        name: "James Wilson",
        title: "Grandmaster",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&h=600&fit=crop&auto=format",
        rating: 4.6,
        reviewCount: 67,
        specialties: ["Endgame Technique", "Advanced Strategy", "Master Level"],
        peakRating: "2600",
        experience: "20+ years",
        hourlyRate: 180,
        availability: "available",
        bio: "James is an endgame specialist with decades of experience at the master level. His deep understanding of endgame theory helps advanced players refine their technique."
      }
    ];
    setCoaches(mockCoaches);
    setFilteredCoaches(mockCoaches);
  }, []);

  useEffect(() => {
    if (selectedSpecialization === "All") {
      setFilteredCoaches(coaches);
    } else {
      setFilteredCoaches(
        coaches.filter(coach => 
          coach.specialties.some(specialty => specialty === selectedSpecialization)
        )
      );
    }
  }, [selectedSpecialization, coaches]);

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <Hero />
        <SpecializationFilters
          selected={selectedSpecialization}
          setSelected={setSelectedSpecialization}
        />
        <AchievementsShowcase coaches={coaches} />
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-5xl font-serif mb-12">
              Our Coaches ({filteredCoaches.length})
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {filteredCoaches.map((coach) => (
                <CoachCard key={coach.id} coach={coach} />
              ))}
            </div>
          </div>
        </section>
        <ContactOptions />
      </main>
      <Footer />
    </div>
  );
};

export default Coaches;