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
      <h1 className="text-5xl md:text-8xl lg:text-9xl font-serif mb-6">News & Updates</h1>
      <p className="text-xl md:text-2xl max-w-3xl mx-auto">Stay informed with the latest from Chess Academy</p>
    </div>
  </section>
);

const CategoryFilters = ({ selected, setSelected }) => {
  const categories = ["All", "Academy News", "Student Success", "Chess Events", "Tournament Reports", "Coach Spotlights"];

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

const SearchFunctionality = ({ searchTerm, setSearchTerm }) => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="relative">
          <Icon name="Search" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border-2 border-black pl-10 pr-4 py-3 bg-white"
          />
        </div>
      </div>
    </div>
  </section>
);

const FeaturedStory = ({ article }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Featured Story</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-96 object-cover border-2 border-black"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Featured';
            }}
          />
        </div>
        <div>
          <div className="flex items-center gap-4 mb-4">
            <span className="border border-black px-3 py-1 text-sm">{article.category}</span>
            <span className="text-sm">{new Date(article.date).toLocaleDateString()}</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">{article.title}</h3>
          <p className="mb-6 text-lg max-w-prose">{article.excerpt}</p>
          <Link
            to={`/news/${article.id}`}
            className="inline-block border-2 border-black px-6 py-3 hover:bg-black hover:text-white transition-colors duration-300"
          >
            Read Full Story
          </Link>
        </div>
      </div>
    </div>
  </section>
);

const ArticleCard = ({ article }) => (
  <div className="border-2 border-black p-6 hover:border-black transition-all duration-300">
    <div className="mb-4">
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = 'https://placehold.co/800x600/ffffff/000000?text=Article';
        }}
      />
    </div>
    <div className="flex items-center gap-4 mb-4">
      <span className="border border-black px-3 py-1 text-sm">{article.category}</span>
      <span className="text-sm">{new Date(article.date).toLocaleDateString()}</span>
      <span className="text-sm">{article.readTime} min read</span>
    </div>
    <h3 className="text-xl font-serif font-bold mb-2">{article.title}</h3>
    <p className="mb-4">{article.excerpt}</p>
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-2 text-sm">
        <Icon name="User" className="w-4 h-4" />
        <span>{article.author}</span>
      </div>
      <Link
        to={`/news/${article.id}`}
        className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300"
      >
        Read More
      </Link>
    </div>
  </div>
);

const LatestArticles = ({ articles }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-5xl font-serif mb-12">Latest Articles</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  </section>
);

const Archive = ({ articles }) => {
  const groupedByMonth = articles.reduce((acc, article) => {
    const month = new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    if (!acc[month]) acc[month] = [];
    acc[month].push(article);
    return acc;
  }, {});

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-12">Archive</h2>
        <div className="space-y-8">
          {Object.entries(groupedByMonth).map(([month, monthArticles]) => (
            <div key={month}>
              <h3 className="text-xl font-serif font-bold mb-4">{month}</h3>
              <div className="space-y-4">
                {monthArticles.map((article) => (
                  <div key={article.id} className="border-l-2 border-black pl-4">
                    <Link to={`/news/${article.id}`} className="hover:underline">
                      <h4 className="font-bold">{article.title}</h4>
                    </Link>
                    <p className="text-sm">{new Date(article.date).toLocaleDateString()} • {article.category}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const News = () => {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [featuredArticle, setFeaturedArticle] = useState(null);

  useEffect(() => {
    // TODO: connect API endpoint /api/news
    const mockArticles = [
      {
        id: 1,
        title: "Grandmaster Ivan Sokolov Joins Our Coaching Team",
        excerpt: "We are thrilled to welcome GM Ivan Sokolov to our elite coaching staff. With over 20 years of international competition experience...",
        content: "Full article content here...",
        category: "Academy News",
        author: "Chess Academy Team",
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 5,
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format",
        featured: true
      },
      {
        id: 2,
        title: "Student Emma Liu Wins National U18 Championship",
        excerpt: "Congratulations to Emma Liu for her outstanding performance at the National U18 Championship, scoring 6.5/7 points...",
        content: "Full article content here...",
        category: "Student Success",
        author: "Sarah Chen",
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 3,
        image: "https://images.unsplash.com/photo-1522098593008-cf2667b43f97?w=800&h=600&fit=crop&auto=format",
        featured: false
      },
      {
        id: 3,
        title: "Spring Tournament Series Announced",
        excerpt: "Get ready for our biggest tournament series of the year! Five tournaments across different formats and skill levels...",
        content: "Full article content here...",
        category: "Chess Events",
        author: "Tournament Director",
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 4,
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop&auto=format",
        featured: false
      },
      {
        id: 4,
        title: "New Online Platform Launch",
        excerpt: "We're excited to announce the launch of our new interactive learning platform, featuring video lessons, puzzles, and live coaching...",
        content: "Full article content here...",
        category: "Academy News",
        author: "Tech Team",
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 6,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format",
        featured: false
      },
      {
        id: 5,
        title: "Coach Spotlight: David Kim's Teaching Philosophy",
        excerpt: "Meet IM David Kim, whose unique approach to tactical training has helped hundreds of students improve their game...",
        content: "Full article content here...",
        category: "Coach Spotlights",
        author: "Marketing Team",
        date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 4,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop&auto=format",
        featured: false
      },
      {
        id: 6,
        title: "Summer Chess Camp Registration Opens",
        excerpt: "Our popular summer chess camp returns with new activities, guest instructors, and tournament opportunities...",
        content: "Full article content here...",
        category: "Chess Events",
        author: "Camp Coordinator",
        date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 5,
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop&auto=format",
        featured: false
      }
    ];
    setArticles(mockArticles);
    const featured = mockArticles.find(a => a.featured);
    setFeaturedArticle(featured);
  }, []);

  useEffect(() => {
    let filtered = articles;
    if (selectedCategory !== "All") {
      filtered = filtered.filter(a => a.category === selectedCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredArticles(filtered);
  }, [selectedCategory, searchTerm, articles]);

  const nonFeaturedArticles = filteredArticles.filter(a => !a.featured);

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <Hero />
        <SearchFunctionality searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <CategoryFilters selected={selectedCategory} setSelected={setSelectedCategory} />
        {featuredArticle && <FeaturedStory article={featuredArticle} />}
        <LatestArticles articles={nonFeaturedArticles} />
        <Archive articles={articles} />
      </main>
      <Footer />
    </div>
  );
};

export default News;