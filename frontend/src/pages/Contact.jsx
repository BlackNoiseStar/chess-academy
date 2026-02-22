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
          <Link to="/news" className="hover:underline">News</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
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
            <Link to="/news" onClick={() => setOpen(false)} className="hover:underline">News</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="hover:underline">Contact</Link>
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
            <li><Link to="/news" className="hover:underline">News</Link></li>
            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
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
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">Contact Us</h1>
      <p className="text-xl md:text-2xl max-w-3xl mx-auto">Get in touch with our team for inquiries, support, and collaboration</p>
    </div>
  </section>
);

const ContactDetails = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Get in Touch</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="border-2 border-black p-8">
          <Icon name="MapPin" className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-serif font-bold mb-4">Visit Us</h3>
          <p>123 Chess Street</p>
          <p>Mind City, MC 12345</p>
          <p>United States</p>
        </div>
        <div className="border-2 border-black p-8">
          <Icon name="Phone" className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-serif font-bold mb-4">Call Us</h3>
          <p className="font-bold">+1 (555) 123-4567</p>
          <p className="text-sm">Mon-Fri: 9am-6pm</p>
          <p className="text-sm">Sat-Sun: 10am-4pm</p>
        </div>
        <div className="border-2 border-black p-8">
          <Icon name="Mail" className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-serif font-bold mb-4">Email Us</h3>
          <p className="font-bold">info@chessacademy.com</p>
          <p className="text-sm">General inquiries</p>
          <p className="font-bold mt-2">support@chessacademy.com</p>
          <p className="text-sm">Technical support</p>
        </div>
      </div>
    </div>
  </section>
);

const LocationMap = () => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Find Us</h2>
      <div className="border-2 border-black">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=600&fit=crop&auto=format"
          alt="Academy Location"
          className="w-full h-96 object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/1200x600/ffffff/000000?text=Map+Location';
          }}
        />
        <div className="p-6">
          <h3 className="text-xl font-serif font-bold mb-2">Chess Academy Main Campus</h3>
          <p className="mb-2">123 Chess Street, Mind City, MC 12345</p>
          <p className="mb-4">Located in the heart of downtown, easily accessible by public transport</p>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-bold mb-2">Public Transport:</h4>
              <p>• Metro: Blue Line - Chess Station (2 min walk)</p>
              <p>• Bus: Routes 15, 23, 45 stop nearby</p>
            </div>
            <div>
              <h4 className="font-bold mb-2">Parking:</h4>
              <p>• Street parking available</p>
              <p>• Public parking garage 1 block away</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const InquiryForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "general",
    courseInterest: "",
    level: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: connect API endpoint /api/contact/submit
    alert(`Thank you for your inquiry, ${formData.name}! We'll get back to you within 24 hours.`);
    setFormData({
      name: "",
      email: "",
      phone: "",
      inquiryType: "general",
      courseInterest: "",
      level: "",
      message: ""
    });
  };

  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-12">Send Us a Message</h2>
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="border-2 border-black p-8">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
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
            <div className="grid md:grid-cols-2 gap-6 mb-6">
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
                <label className="block font-bold mb-2">Inquiry Type *</label>
                <select
                  required
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  className="w-full border-2 border-black p-3 bg-white"
                >
                  <option value="general">General Inquiry</option>
                  <option value="course">Course Information</option>
                  <option value="tournament">Tournament Registration</option>
                  <option value="coaching">Private Coaching</option>
                  <option value="feedback">Feedback</option>
                </select>
              </div>
            </div>
            
            {formData.inquiryType === "course" && (
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block font-bold mb-2">Course Interest</label>
                  <select
                    value={formData.courseInterest}
                    onChange={(e) => setFormData({ ...formData, courseInterest: e.target.value })}
                    className="w-full border-2 border-black p-3 bg-white"
                  >
                    <option value="">Select a course</option>
                    <option value="beginner">Beginner Course</option>
                    <option value="intermediate">Intermediate Course</option>
                    <option value="advanced">Advanced Course</option>
                    <option value="tactics">Tactics Training</option>
                    <option value="opening">Opening Theory</option>
                    <option value="endgame">Endgame Technique</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-2">Current Level</label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className="w-full border-2 border-black p-3 bg-white"
                  >
                    <option value="">Select your level</option>
                    <option value="beginner">Beginner (0-1000)</option>
                    <option value="intermediate">Intermediate (1000-1800)</option>
                    <option value="advanced">Advanced (1800+)</option>
                  </select>
                </div>
              </div>
            )}

            <div className="mb-6">
              <label className="block font-bold mb-2">Message *</label>
              <textarea
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
                placeholder="Tell us more about your inquiry..."
              />
            </div>
            <button
              type="submit"
              className="border-2 border-black px-8 py-4 hover:bg-black hover:text-white transition-colors duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What age groups do you teach?",
      answer: "We welcome students of all ages, from young children (5+) to adults. Our programs are tailored to different age groups and skill levels to ensure optimal learning for everyone."
    },
    {
      question: "Do I need to know how to play chess before joining?",
      answer: "No prior experience is necessary! We offer beginner courses that start with the basics and gradually build up your skills. Our experienced coaches will guide you every step of the way."
    },
    {
      question: "How long does it take to improve at chess?",
      answer: "Improvement varies by individual, but with consistent practice and quality instruction, most students see significant progress within 3-6 months. Regular play and study are key to advancement."
    },
    {
      question: "Do you offer online lessons?",
      answer: "Yes, we offer both in-person and online lessons. Our online platform includes interactive features, digital boards, and recorded sessions for review."
    },
    {
      question: "What's the difference between group and private lessons?",
      answer: "Group lessons offer social learning and are more affordable, while private lessons provide personalized attention and customized curriculum. Many students benefit from a combination of both."
    },
    {
      question: "Do you host tournaments?",
      answer: "Yes, we regularly host tournaments for different skill levels, from beginner-friendly events to competitive championships. Participation helps students apply their skills in real game situations."
    }
  ];

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-12">Frequently Asked Questions</h2>
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border-2 border-black">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
              >
                <h3 className="font-bold">{faq.question}</h3>
                <Icon name={openIndex === index ? "ChevronUp" : "ChevronDown"} className="w-5 h-5" />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SocialLinks = () => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12 text-center">Connect With Us</h2>
      <div className="flex justify-center gap-6">
        <a
          href="https://facebook.com/chessacademy"
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-black p-4 hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="Facebook" className="w-8 h-8" />
        </a>
        <a
          href="https://twitter.com/chessacademy"
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-black p-4 hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="Twitter" className="w-8 h-8" />
        </a>
        <a
          href="https://instagram.com/chessacademy"
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-black p-4 hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="Instagram" className="w-8 h-8" />
        </a>
        <a
          href="https://linkedin.com/company/chessacademy"
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-black p-4 hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="Linkedin" className="w-8 h-8" />
        </a>
        <a
          href="https://youtube.com/chessacademy"
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-black p-4 hover:bg-black hover:text-white transition-colors duration-300"
        >
          <Icon name="Youtube" className="w-8 h-8" />
        </a>
      </div>
    </div>
  </section>
);

const OfficeHours = () => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Office Hours</h2>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="border-2 border-black p-8">
          <h3 className="text-xl font-serif font-bold mb-6">Weekdays</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Monday</span>
              <span>9:00 AM - 8:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Tuesday</span>
              <span>9:00 AM - 8:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Wednesday</span>
              <span>9:00 AM - 8:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Thursday</span>
              <span>9:00 AM - 8:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Friday</span>
              <span>9:00 AM - 8:00 PM</span>
            </div>
          </div>
        </div>
        <div className="border-2 border-black p-8">
          <h3 className="text-xl font-serif font-bold mb-6">Weekends</h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Saturday</span>
              <span>10:00 AM - 6:00 PM</span>
            </div>
            <div className="flex justify-between">
              <span>Sunday</span>
              <span>12:00 PM - 4:00 PM</span>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t-2 border-black">
            <p className="text-sm">Holiday hours may vary. Please call ahead.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <Hero />
        <ContactDetails />
        <LocationMap />
        <InquiryForm />
        <FAQSection />
        <SocialLinks />
        <OfficeHours />
      </main>
      <Footer />
    </div>
  );
};

export default Contact;