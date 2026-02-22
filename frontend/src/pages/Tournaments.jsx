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
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">Tournaments</h1>
      <p className="text-xl md:text-2xl max-w-3xl mx-auto">Compete, challenge yourself, and climb the rankings</p>
    </div>
  </section>
);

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

const TournamentCard = ({ tournament, onRegister }) => {
  const countdown = useCountdown(tournament.registrationDeadline);
  const isRegistrationOpen = new Date(tournament.registrationDeadline) > new Date();

  return (
    <div className="border-2 border-black p-6">
      <div className="mb-4">
        <img
          src={tournament.image}
          alt={tournament.name}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Tournament';
          }}
        />
      </div>
      <div className="flex items-center justify-between mb-4">
        <span className="border border-black px-3 py-1 text-sm">{tournament.format}</span>
        <span className="border border-black px-3 py-1 text-sm">{tournament.timeControl}</span>
      </div>
      <h3 className="text-xl font-serif font-bold mb-2">{tournament.name}</h3>
      <p className="mb-4">{tournament.description}</p>
      <div className="space-y-2 mb-4 text-sm">
        <div className="flex items-center gap-2">
          <Icon name="Calendar" className="w-4 h-4" />
          <span>{new Date(tournament.date).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="MapPin" className="w-4 h-4" />
          <span>{tournament.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Users" className="w-4 h-4" />
          <span>{tournament.participants}/{tournament.maxParticipants} players</span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="Trophy" className="w-4 h-4" />
          <span>Prize: {tournament.prize}</span>
        </div>
      </div>
      {isRegistrationOpen ? (
        <div className="mb-4">
          <p className="text-sm mb-2">Registration closes in:</p>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="border border-black p-2">
              <div className="text-lg font-bold">{countdown.days}</div>
              <div className="text-xs">Days</div>
            </div>
            <div className="border border-black p-2">
              <div className="text-lg font-bold">{countdown.hours}</div>
              <div className="text-xs">Hours</div>
            </div>
            <div className="border border-black p-2">
              <div className="text-lg font-bold">{countdown.minutes}</div>
              <div className="text-xs">Minutes</div>
            </div>
            <div className="border border-black p-2">
              <div className="text-lg font-bold">{countdown.seconds}</div>
              <div className="text-xs">Seconds</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mb-4 text-red-600 font-bold">Registration Closed</div>
      )}
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold">${tournament.entryFee}</span>
        <button
          onClick={() => onRegister(tournament)}
          disabled={!isRegistrationOpen || tournament.participants >= tournament.maxParticipants}
          className={`border-2 border-black px-4 py-2 transition-colors duration-300 ${
            isRegistrationOpen && tournament.participants < tournament.maxParticipants
              ? "hover:bg-black hover:text-white"
              : "opacity-50 cursor-not-allowed"
          }`}
        >
          {tournament.participants >= tournament.maxParticipants ? "Full" : "Register"}
        </button>
      </div>
    </div>
  );
};

const RegistrationForm = ({ tournament, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    fideId: "",
    rating: "",
    section: "open",
    paymentMethod: "card"
  });

  if (!tournament) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, tournamentId: tournament.id, amount: tournament.entryFee });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white border-2 border-black w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b-2 border-black">
          <h2 className="text-2xl font-serif font-bold">Register for {tournament.name}</h2>
          <button onClick={onClose} className="hover:bg-black hover:text-white p-2 transition-colors duration-300">
            <Icon name="X" className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <h3 className="font-bold mb-2">Tournament Details:</h3>
            <p>{tournament.name}</p>
            <p>{new Date(tournament.date).toLocaleDateString()} - {tournament.location}</p>
            <p>Entry Fee: ${tournament.entryFee}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block font-bold mb-2">Full Name *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
              />
            </div>
            <div>
              <label className="block font-bold mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block font-bold mb-2">Phone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
              />
            </div>
            <div>
              <label className="block font-bold mb-2">FIDE ID (Optional)</label>
              <input
                type="text"
                value={formData.fideId}
                onChange={(e) => setFormData({ ...formData, fideId: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block font-bold mb-2">Current Rating</label>
              <input
                type="text"
                placeholder="e.g., 1800 or Unrated"
                value={formData.rating}
                onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
              />
            </div>
            <div>
              <label className="block font-bold mb-2">Section</label>
              <select
                value={formData.section}
                onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
              >
                <option value="open">Open</option>
                <option value="u1800">Under 1800</option>
                <option value="u1600">Under 1600</option>
                <option value="u1400">Under 1400</option>
                <option value="womens">Women's</option>
              </select>
            </div>
          </div>
          <div className="mb-6">
            <label className="block font-bold mb-2">Payment Method</label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={formData.paymentMethod === "card"}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                />
                Credit/Debit Card
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="paypal"
                  checked={formData.paymentMethod === "paypal"}
                  onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                />
                PayPal
              </label>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300"
            >
              Pay & Register
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const PastResults = ({ results }) => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Past Tournament Results</h2>
      <div className="space-y-6">
        {results.map((result, index) => (
          <div key={index} className="border-2 border-black p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-xl font-serif font-bold mb-2">{result.name}</h3>
                <p>{new Date(result.date).toLocaleDateString()}</p>
                <p>{result.format}</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Winner</h4>
                <p>{result.winner}</p>
                <p>Rating: {result.winnerRating}</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Prize Fund</h4>
                <p>{result.prizeFund}</p>
                <p>{result.participants} participants</p>
              </div>
            </div>
            <div className="mt-4">
              <h4 className="font-bold mb-2">Top Finishers:</h4>
              <div className="grid md:grid-cols-3 gap-4">
                {result.topFinishers.map((finisher, i) => (
                  <div key={i} className="border border-black p-3">
                    <div className="font-bold">{i + 1}. {finisher.name}</div>
                    <div>Rating: {finisher.rating}</div>
                    <div>Points: {finisher.points}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Leaderboard = ({ rankings }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Current Rankings</h2>
      <div className="border-2 border-black">
        <div className="grid grid-cols-4 gap-4 p-4 font-bold border-b-2 border-black">
          <div>Rank</div>
          <div>Player</div>
          <div>Rating</div>
          <div>Points</div>
        </div>
        {rankings.map((player, index) => (
          <div key={index} className={`grid grid-cols-4 gap-4 p-4 ${
            index < 3 ? "bg-yellow-100" : ""
          }`}>
            <div className="font-bold">{index + 1}</div>
            <div>{player.name}</div>
            <div>{player.rating}</div>
            <div>{player.points}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Tournaments = () => {
  const [tournaments, setTournaments] = useState([]);
  const [selectedTournament, setSelectedTournament] = useState(null);
  const [pastResults, setPastResults] = useState([]);
  const [rankings, setRankings] = useState([]);

  useEffect(() => {
    // TODO: connect API endpoint /api/tournaments
    const mockTournaments = [
      {
        id: 1,
        name: "Winter Championship 2024",
        description: "Annual winter tournament open to all skill levels",
        date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
        location: "Chess Academy Main Hall",
        format: "Swiss",
        timeControl: "90+30",
        prize: "$5,000",
        entryFee: 75,
        maxParticipants: 64,
        participants: 42,
        registrationDeadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
        image: "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?w=800&h=600&fit=crop&auto=format",
        sections: ["Open", "U1800", "U1600"],
        schedule: [
          { round: 1, date: "2024-02-15", time: "19:00" },
          { round: 2, date: "2024-02-16", time: "19:00" },
          { round: 3, date: "2024-02-17", time: "14:00" },
          { round: 4, date: "2024-02-17", time: "19:00" },
          { round: 5, date: "2024-02-18", time: "14:00" }
        ]
      },
      {
        id: 2,
        name: "Rapid Fire Cup",
        description: "Fast-paced rapid tournament with cash prizes",
        date: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000).toISOString(),
        location: "Online",
        format: "Swiss",
        timeControl: "15+10",
        prize: "$2,000",
        entryFee: 35,
        maxParticipants: 100,
        participants: 67,
        registrationDeadline: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000).toISOString(),
        image: "https://images.unsplash.com/photo-1560174038-da43ac74f01b?w=800&h=600&fit=crop&auto=format",
        sections: ["Open"],
        schedule: [
          { round: 1, date: "2024-02-22", time: "19:00" },
          { round: 2, date: "2024-02-22", time: "19:30" },
          { round: 3, date: "2024-02-22", time: "20:00" },
          { round: 4, date: "2024-02-22", time: "20:30" },
          { round: 5, date: "2024-02-22", time: "21:00" },
          { round: 6, date: "2024-02-22", time: "21:30" },
          { round: 7, date: "2024-02-22", time: "22:00" },
          { round: 8, date: "2024-02-22", time: "22:30" }
        ]
      },
      {
        id: 3,
        name: "Spring Open",
        description: "Traditional open tournament for all ratings",
        date: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000).toISOString(),
        location: "Convention Center",
        format: "Swiss",
        timeControl: "120+30",
        prize: "$8,000",
        entryFee: 100,
        maxParticipants: 120,
        participants: 23,
        registrationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop&auto=format",
        sections: ["Open", "U2000", "U1800", "U1600"],
        schedule: [
          { round: 1, date: "2024-03-08", time: "19:00" },
          { round: 2, date: "2024-03-09", time: "10:00" },
          { round: 3, date: "2024-03-09", time: "15:00" },
          { round: 4, date: "2024-03-10", time: "10:00" },
          { round: 5, date: "2024-03-10", time: "15:00" }
        ]
      },
      {
        id: 4,
        name: "Blitz Championship",
        description: "Lightning-fast blitz tournament",
        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        location: "Chess Academy",
        format: "Round Robin",
        timeControl: "3+2",
        prize: "$1,000",
        entryFee: 25,
        maxParticipants: 24,
        participants: 18,
        registrationDeadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
        image: "https://images.unsplash.com/photo-1605372227917-8fe383983c02?w=800&h=600&fit=crop&auto=format",
        sections: ["Open"],
        schedule: [
          { round: 1, date: "2024-02-08", time: "19:00" },
          { round: 2, date: "2024-02-08", time: "19:15" },
          { round: 3, date: "2024-02-08", time: "19:30" },
          { round: 4, date: "2024-02-08", time: "19:45" },
          { round: 5, date: "2024-02-08", time: "20:00" }
        ]
      }
    ];
    setTournaments(mockTournaments);

    // TODO: connect API endpoint for past results
    const mockResults = [
      {
        id: 1,
        name: "Autumn Classic 2023",
        date: "2023-11-15",
        format: "Swiss",
        winner: "Alex Johnson",
        winnerRating: "2250",
        prizeFund: "$3,000",
        participants: 48,
        topFinishers: [
          { name: "Alex Johnson", rating: "2250", points: "4.5" },
          { name: "Sarah Chen", rating: "2180", points: "4.0" },
          { name: "Mike Rodriguez", rating: "2100", points: "4.0" }
        ]
      },
      {
        id: 2,
        name: "Summer Rapid 2023",
        date: "2023-08-20",
        format: "Swiss",
        winner: "Lisa Wang",
        winnerRating: "2350",
        prizeFund: "$1,500",
        participants: 32,
        topFinishers: [
          { name: "Lisa Wang", rating: "2350", points: "6.0" },
          { name: "David Kim", rating: "2280", points: "5.5" },
          { name: "Emma Wilson", rating: "2150", points: "5.0" }
        ]
      }
    ];
    setPastResults(mockResults);

    // TODO: connect API endpoint for leaderboard
    const mockRankings = [
      { name: "Alex Rodriguez", rating: "2650", points: "245" },
      { name: "Sarah Chen", rating: "2450", points: "238" },
      { name: "David Kim", rating: "2500", points: "225" },
      { name: "Lisa Wang", rating: "2350", points: "215" },
      { name: "Mike Johnson", rating: "2280", points: "208" },
      { name: "Emma Wilson", rating: "2150", points: "198" },
      { name: "James Brown", rating: "2100", points: "190" },
      { name: "Maria Garcia", rating: "2080", points: "185" }
    ];
    setRankings(mockRankings);
  }, []);

  const handleRegistration = (registrationData) => {
    // TODO: connect API endpoint /api/tournaments/:id/register
    alert(`Registration submitted for ${registrationData.name}! Payment of $${registrationData.amount} will be processed.`);
    setSelectedTournament(null);
  };

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <Hero />
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-5xl font-serif mb-12">Upcoming Tournaments</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
              {tournaments.map((tournament) => (
                <TournamentCard
                  key={tournament.id}
                  tournament={tournament}
                  onRegister={setSelectedTournament}
                />
              ))}
            </div>
          </div>
        </section>
        <Leaderboard rankings={rankings} />
        <PastResults results={pastResults} />
      </main>
      <Footer />
      <RegistrationForm
        tournament={selectedTournament}
        onClose={() => setSelectedTournament(null)}
        onSubmit={handleRegistration}
      />
    </div>
  );
};

export default Tournaments;