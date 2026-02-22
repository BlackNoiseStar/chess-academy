import React, { useState } from 'react';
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
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">About the Academy</h1>
      <p className="text-xl md:text-2xl max-w-3xl mx-auto">Where strategy meets excellence. Discover our legacy of chess mastery.</p>
    </div>
  </section>
);

const AcademyHistory = () => {
  const [milestones] = useState([
    { year: "2010", event: "Academy Founded" },
    { year: "2013", event: "First National Champion" },
    { year: "2016", event: "Expanded to 3 Locations" },
    { year: "2019", event: "Online Platform Launch" },
    { year: "2022", event: "1000th Student Graduated" },
    { year: "2024", event: "Grandmaster Faculty Added" }
  ]);

  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Academy History</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {milestones.map((m, i) => (
            <div key={i} className="border-2 border-black p-6">
              <div className="text-3xl font-bold mb-2">{m.year}</div>
              <p>{m.event}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MissionVision = () => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-12">
        <div className="border-2 border-black p-8">
          <Icon name="Target" className="w-12 h-12 mb-4" />
          <h3 className="text-3xl font-serif font-bold mb-4">Our Mission</h3>
          <p className="max-w-prose">To cultivate strategic thinking and intellectual growth through the timeless game of chess, empowering students of all ages to achieve their full potential.</p>
        </div>
        <div className="border-2 border-black p-8">
          <Icon name="Eye" className="w-12 h-12 mb-4" />
          <h3 className="text-3xl font-serif font-bold mb-4">Our Vision</h3>
          <p className="max-w-prose">To be the premier chess education institution, recognized globally for developing world-class players and fostering a lifelong love for the game.</p>
        </div>
      </div>
    </div>
  </section>
);

const TeachingMethodology = () => {
  const [methods] = useState([
    {
      title: "Personalized Coaching",
      description: "One-on-one instruction tailored to each student's learning style and skill level.",
      icon: "User"
    },
    {
      title: "Interactive Learning",
      description: "Digital boards, puzzles, and real-time analysis for engaging lessons.",
      icon: "Zap"
    },
    {
      title: "Tournament Practice",
      description: "Regular rated events to apply skills under competitive conditions.",
      icon: "Trophy"
    },
    {
      title: "Progress Tracking",
      description: "Detailed analytics and performance metrics to monitor improvement.",
      icon: "TrendingUp"
    }
  ]);

  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Teaching Methodology</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {methods.map((m, i) => (
            <div key={i} className="border-2 border-black p-6 text-center">
              <Icon name={m.icon} className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-serif font-bold mb-2">{m.title}</h3>
              <p className="text-sm">{m.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FacilitiesShowcase = () => {
  const [facilities] = useState([
    {
      title: "Grandmaster Hall",
      description: "State-of-the-art lecture theater with digital demonstration boards.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format"
    },
    {
      title: "Training Rooms",
      description: "Private spaces equipped with professional chess sets and clocks.",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop&auto=format"
    },
    {
      title: "Library",
      description: "Extensive collection of chess literature and digital resources.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&auto=format"
    },
    {
      title: "Tournament Arena",
      description: "Dedicated space for rated competitions and championships.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&auto=format"
    }
  ]);

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Facilities</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((f, i) => (
            <div key={i} className="border-2 border-black">
              <img
                src={f.image}
                alt={f.title}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Facility';
                }}
              />
              <div className="p-4">
                <h3 className="text-xl font-serif font-bold mb-2">{f.title}</h3>
                <p className="text-sm">{f.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SuccessStories = () => {
  const [stories] = useState([
    {
      name: "Daniel Kim",
      achievement: "National Master at 16",
      rating: "2200 ELO",
      quote: "The academy gave me the foundation to compete at the highest level.",
      image: "https://images.unsplash.com/photo-1522098593008-cf2667b43f97?w=200&h=200&fit=crop&auto=format"
    },
    {
      name: "Sophia Martinez",
      achievement: "State Champion",
      rating: "1950 ELO",
      quote: "From beginner to champion in just three years. Dreams do come true.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=200&h=200&fit=crop&auto=format"
    },
    {
      name: "James Wilson",
      achievement: "Scholarship Recipient",
      rating: "2100 ELO",
      quote: "Chess opened doors to academic opportunities I never imagined.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&auto=format"
    }
  ]);

  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Success Stories</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((s, i) => (
            <div key={i} className="border-2 border-black p-6">
              <img
                src={s.image}
                alt={s.name}
                className="w-20 h-20 rounded-full object-cover mb-4"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/100x100/ffffff/000000?text=Photo';
                }}
              />
              <h3 className="text-xl font-serif font-bold mb-1">{s.name}</h3>
              <p className="font-bold mb-1">{s.achievement}</p>
              <p className="mb-4">{s.rating}</p>
              <blockquote className="italic">"{s.quote}"</blockquote>
            </div>
          ))}
        </div>
        <div className="mt-12 grid md:grid-cols-3 gap-8 text-center">
          <div className="border-2 border-black p-6">
            <div className="text-4xl font-bold mb-2">1,250+</div>
            <p>Students Trained</p>
          </div>
          <div className="border-2 border-black p-6">
            <div className="text-4xl font-bold mb-2">45</div>
            <p>National Titles</p>
          </div>
          <div className="border-2 border-black p-6">
            <div className="text-4xl font-bold mb-2">4.9/5</div>
            <p>Student Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInformation = () => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl lg:text-7xl font-serif mb-12">Contact Us</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-serif font-bold mb-4">Get in Touch</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Icon name="MapPin" className="w-6 h-6" />
              <div>
                <p className="font-bold">Main Campus</p>
                <p>123 Chess Street, Mind City, MC 12345</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Icon name="Phone" className="w-6 h-6" />
              <div>
                <p className="font-bold">Phone</p>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Icon name="Mail" className="w-6 h-6" />
              <div>
                <p className="font-bold">Email</p>
                <p>info@chessacademy.com</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-serif font-bold mb-4">Office Hours</h3>
          <div className="space-y-2">
            <div className="flex justify-between border-b-2 border-black pb-2">
              <span>Monday - Friday</span>
              <span>8:00 AM - 8:00 PM</span>
            </div>
            <div className="flex justify-between border-b-2 border-black pb-2">
              <span>Saturday</span>
              <span>9:00 AM - 6:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Sunday</span>
              <span>10:00 AM - 4:00 PM</span>
            </div>
          </div>
          <Link to="/book-trial" className="inline-block mt-6 border-2 border-black px-6 py-3 hover:bg-black hover:text-white transition-colors duration-300">Book a Visit</Link>
        </div>
      </div>
    </div>
  </section>
);

const AboutAcademy = () => {
  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <Hero />
        <AcademyHistory />
        <MissionVision />
        <TeachingMethodology />
        <FacilitiesShowcase />
        <SuccessStories />
        <ContactInformation />
      </main>
      <Footer />
    </div>
  );
};

export default AboutAcademy;