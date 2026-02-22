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
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/about" className="hover:underline">About</Link>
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
            <button
              onClick={() => {
                localStorage.removeItem('authToken');
                window.location.reload();
              }}
              className="hover:underline text-left"
            >
              Logout
            </button>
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

const CalendarView = ({ selectedDate, setSelectedDate, availableSlots }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  const hasAvailableSlots = (day) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return availableSlots.some(slot => new Date(slot.date).toDateString() === date.toDateString());
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-8">Select a Date</h2>
        <div className="border-2 border-black p-6">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
              className="border-2 border-black p-2 hover:bg-black hover:text-white transition-colors duration-300"
            >
              <Icon name="ChevronLeft" className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-serif font-bold">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </h3>
            <button
              onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
              className="border-2 border-black p-2 hover:bg-black hover:text-white transition-colors duration-300"
            >
              <Icon name="ChevronRight" className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-2 mb-4">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
              <div key={day} className="text-center font-bold p-2">{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: firstDay }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
              const isAvailable = hasAvailableSlots(day);
              const isSelected = selectedDate && selectedDate.toDateString() === date.toDateString();
              const isPast = date < new Date().setHours(0, 0, 0, 0);
              
              return (
                <button
                  key={day}
                  onClick={() => !isPast && setSelectedDate(date)}
                  disabled={isPast}
                  className={`border-2 border-black p-3 text-center transition-colors duration-300 ${
                    isSelected
                      ? "bg-black text-white"
                      : isAvailable && !isPast
                      ? "hover:bg-black hover:text-white"
                      : isPast
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  {day}
                  {isAvailable && !isPast && (
                    <div className="w-2 h-2 bg-black rounded-full mx-auto mt-1" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const AvailableSlots = ({ selectedDate, availableSlots, onSelectSlot }) => {
  const daySlots = availableSlots.filter(
    (slot) => new Date(slot.date).toDateString() === selectedDate?.toDateString()
  );

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-8">
          Available Slots {selectedDate && `- ${selectedDate.toLocaleDateString()}`}
        </h2>
        {daySlots.length === 0 ? (
          <p className="text-lg">No available slots for this date. Please select another date.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {daySlots.map((slot) => (
              <button
                key={slot.id}
                onClick={() => onSelectSlot(slot)}
                className="border-2 border-black p-4 text-left hover:bg-black hover:text-white transition-colors duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold">{slot.time}</span>
                  <span className="text-sm border border-current px-2 py-1">{slot.type}</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <Icon name="User" className="w-4 h-4" />
                  <span>{slot.coach}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Icon name="Users" className="w-4 h-4" />
                  <span>{slot.capacity - slot.booked} spots left</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const CoachSelection = ({ selectedCoach, setSelectedCoach, coaches }) => (
  <section className="py-12">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-8">Select Coach</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={() => setSelectedCoach("all")}
          className={`border-2 border-black p-4 text-left transition-colors duration-300 ${
            selectedCoach === "all" ? "bg-black text-white" : "hover:bg-black hover:text-white"
          }`}
        >
          <div className="font-bold mb-2">All Coaches</div>
          <div className="text-sm">View all available slots</div>
        </button>
        {coaches.map((coach) => (
          <button
            key={coach.id}
            onClick={() => setSelectedCoach(coach.id)}
            className={`border-2 border-black p-4 text-left transition-colors duration-300 ${
              selectedCoach === coach.id ? "bg-black text-white" : "hover:bg-black hover:text-white"
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <img
                src={coach.image}
                alt={coach.name}
                className="w-12 h-12 rounded-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/100x100/ffffff/000000?text=Coach';
                }}
              />
              <div>
                <div className="font-bold">{coach.name}</div>
                <div className="text-sm">{coach.title}</div>
              </div>
            </div>
            <div className="text-sm">{coach.specialty}</div>
          </button>
        ))}
      </div>
    </div>
  </section>
);

const LessonTypeFilter = ({ selectedType, setSelectedType }) => {
  const types = ["all", "individual", "group"];

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-8">Lesson Type</h2>
        <div className="flex flex-wrap gap-4">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`border-2 border-black px-6 py-3 capitalize transition-colors duration-300 ${
                selectedType === type ? "bg-black text-white" : "hover:bg-black hover:text-white"
              }`}
            >
              {type === "all" ? "All Types" : type}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingForm = ({ selectedSlot, onBook, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    level: "beginner",
    notes: ""
  });

  if (!selectedSlot) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onBook({ ...selectedSlot, ...formData });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white border-2 border-black w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b-2 border-black">
          <h2 className="text-2xl font-serif font-bold">Book Lesson</h2>
          <button onClick={onClose} className="hover:bg-black hover:text-white p-2 transition-colors duration-300">
            <Icon name="X" className="w-6 h-6" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6">
            <h3 className="font-bold mb-2">Selected Slot:</h3>
            <p>{selectedSlot.date} at {selectedSlot.time}</p>
            <p>{selectedSlot.coach} - {selectedSlot.type}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block font-bold mb-2">Name *</label>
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
              <label className="block font-bold mb-2">Chess Level</label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>
          <div className="mb-6">
            <label className="block font-bold mb-2">Additional Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={4}
              className="w-full border-2 border-black p-3 bg-white"
              placeholder="Any specific topics you'd like to focus on..."
            />
          </div>
          <div className="flex gap-4">
            <button
              type="submit"
              className="flex-1 border-2 border-black py-3 hover:bg-black hover:text-white transition-colors duration-300"
            >
              Confirm Booking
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

const MyBookings = ({ bookings, onCancel }) => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">My Bookings</h2>
      {bookings.length === 0 ? (
        <p className="text-lg">You have no upcoming lessons booked.</p>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="border-2 border-black p-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-bold mb-2">Lesson Details</h3>
                  <p>{booking.date} at {booking.time}</p>
                  <p>{booking.coach}</p>
                  <p className="capitalize">{booking.type} Lesson</p>
                </div>
                <div>
                  <h3 className="font-bold mb-2">Student Info</h3>
                  <p>{booking.name}</p>
                  <p>{booking.email}</p>
                  <p className="capitalize">Level: {booking.level}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => onCancel(booking.id)}
                    className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300"
                  >
                    Cancel Booking
                  </button>
                  <button className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300">
                    Reschedule
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </section>
);

const Schedule = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedCoach, setSelectedCoach] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [coaches, setCoaches] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [myBookings, setMyBookings] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) setIsAuthenticated(true);
  }, []);

  useEffect(() => {
    // TODO: connect API endpoint /api/coaches
    const mockCoaches = [
      {
        id: 1,
        name: "Sarah Chen",
        title: "International Master",
        specialty: "Opening Theory",
        image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bc?w=400&h=400&fit=crop&auto=format"
      },
      {
        id: 2,
        name: "Alex Rodriguez",
        title: "Grandmaster",
        specialty: "Tactical Training",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&auto=format"
      },
      {
        id: 3,
        name: "Lisa Wang",
        title: "FIDE Master",
        specialty: "Strategic Planning",
        image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop&auto=format"
      },
      {
        id: 4,
        name: "David Kim",
        title: "International Master",
        specialty: "Endgame Technique",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&auto=format"
      }
    ];
    setCoaches(mockCoaches);

    // TODO: connect API endpoint /api/schedule/available
    const generateSlots = () => {
      const slots = [];
      const today = new Date();
      for (let d = 0; d < 30; d++) {
        const date = new Date(today);
        date.setDate(today.getDate() + d);
        const daySlots = ["09:00", "10:30", "14:00", "15:30", "17:00", "18:30"];
        daySlots.forEach((time, i) => {
          slots.push({
            id: `${d}-${i}`,
            date: date.toISOString().split('T')[0],
            time,
            coach: mockCoaches[i % mockCoaches.length].name,
            coachId: mockCoaches[i % mockCoaches.length].id,
            type: Math.random() > 0.6 ? "group" : "individual",
            capacity: Math.random() > 0.6 ? 6 : 1,
            booked: Math.floor(Math.random() * (Math.random() > 0.6 ? 6 : 1))
          });
        });
      }
      return slots;
    };
    setAvailableSlots(generateSlots());

    // TODO: connect API endpoint /api/bookings/user
    const mockBookings = [
      {
        id: 1,
        date: "2024-02-15",
        time: "14:00",
        coach: "Sarah Chen",
        type: "individual",
        name: "John Doe",
        email: "john@example.com",
        level: "intermediate"
      },
      {
        id: 2,
        date: "2024-02-18",
        time: "10:30",
        coach: "Alex Rodriguez",
        type: "group",
        name: "John Doe",
        email: "john@example.com",
        level: "intermediate"
      }
    ];
    setMyBookings(mockBookings);
  }, []);

  const filteredSlots = availableSlots.filter(slot => {
    if (selectedCoach !== "all" && slot.coachId !== parseInt(selectedCoach)) return false;
    if (selectedType !== "all" && slot.type !== selectedType) return false;
    return true;
  });

  const handleBooking = (bookingData) => {
    // TODO: connect API endpoint /api/bookings/create
    const newBooking = {
      id: Date.now(),
      ...bookingData
    };
    setMyBookings([...myBookings, newBooking]);
    setSelectedSlot(null);
    alert("Lesson booked successfully!");
  };

  const handleCancelBooking = (bookingId) => {
    setMyBookings(myBookings.filter(b => b.id !== bookingId));
    alert("Booking cancelled successfully!");
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <section className="py-12 md:py-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">Schedule</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">Book your next lesson with our expert coaches</p>
          </div>
        </section>
        <CoachSelection
          selectedCoach={selectedCoach}
          setSelectedCoach={setSelectedCoach}
          coaches={coaches}
        />
        <LessonTypeFilter
          selectedType={selectedType}
          setSelectedType={setSelectedType}
        />
        <CalendarView
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          availableSlots={filteredSlots}
        />
        <AvailableSlots
          selectedDate={selectedDate}
          availableSlots={filteredSlots}
          onSelectSlot={setSelectedSlot}
        />
        <MyBookings
          bookings={myBookings}
          onCancel={handleCancelBooking}
        />
      </main>
      <Footer />
      <BookingForm
        selectedSlot={selectedSlot}
        onBook={handleBooking}
        onClose={() => setSelectedSlot(null)}
      />
    </div>
  );
};

export default Schedule;