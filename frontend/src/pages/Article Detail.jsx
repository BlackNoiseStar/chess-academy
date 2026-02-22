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

const ArticleContent = ({ article }) => (
  <section className="py-12 md:py-24">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-96 object-cover border-2 border-black"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1200x800/ffffff/000000?text=Article';
            }}
          />
        </div>
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="border border-black px-3 py-1 text-sm">{article.category}</span>
            <span className="text-sm">{new Date(article.date).toLocaleDateString()}</span>
            <span className="text-sm">{article.readTime} min read</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-6">{article.title}</h1>
          <div className="flex items-center gap-4 mb-6">
            <img
              src={article.authorImage || 'https://placehold.co/100x100/ffffff/000000?text=Author'}
              alt={article.author}
              className="w-16 h-16 rounded-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/100x100/ffffff/000000?text=Author';
              }}
            />
            <div>
              <p className="font-bold">{article.author}</p>
              <p className="text-sm">{article.authorTitle}</p>
            </div>
          </div>
        </div>
        <div className="prose prose-lg max-w-none">
          <p className="text-xl leading-relaxed mb-8">{article.excerpt}</p>
          <div className="space-y-6 text-lg leading-relaxed">
            {article.content.split('\n\n').map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
        {article.tags && (
          <div className="mt-8 pt-8 border-t-2 border-black">
            <h3 className="font-bold mb-4">Tags:</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag, index) => (
                <span key={index} className="border border-black px-3 py-1 text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  </section>
);

const AuthorInfo = ({ author }) => (
  <section className="py-12 md:py-24 bg-white">
    <div className="container mx-auto px-4 md:px-6">
      <div className="max-w-4xl mx-auto border-2 border-black p-8">
        <div className="flex items-start gap-6">
          <img
            src={author.image}
            alt={author.name}
            className="w-24 h-24 rounded-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/100x100/ffffff/000000?text=Author';
            }}
          />
          <div>
            <h3 className="text-2xl font-serif font-bold mb-2">{author.name}</h3>
            <p className="font-bold mb-4">{author.title}</p>
            <p className="mb-4 max-w-prose">{author.bio}</p>
            <div className="flex items-center gap-4">
              {author.social && author.social.twitter && (
                <a href={author.social.twitter} className="hover:underline flex items-center gap-2">
                  <Icon name="Twitter" className="w-5 h-5" />
                  Twitter
                </a>
              )}
              {author.social && author.social.linkedin && (
                <a href={author.social.linkedin} className="hover:underline flex items-center gap-2">
                  <Icon name="Linkedin" className="w-5 h-5" />
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ShareButtons = ({ title, url }) => {
  const shareUrl = encodeURIComponent(url);
  const shareTitle = encodeURIComponent(title);

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-serif font-bold mb-4">Share this article:</h3>
          <div className="flex flex-wrap gap-4">
            <a
              href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              <Icon name="Twitter" className="w-5 h-5" />
              Twitter
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              <Icon name="Facebook" className="w-5 h-5" />
              Facebook
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              <Icon name="Linkedin" className="w-5 h-5" />
              LinkedIn
            </a>
            <button
              onClick={() => navigator.clipboard.writeText(decodeURIComponent(url))}
              className="border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-colors duration-300 flex items-center gap-2"
            >
              <Icon name="Link" className="w-5 h-5" />
              Copy Link
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const RelatedArticles = ({ articles, currentId }) => {
  const related = articles.filter(a => a.id !== currentId).slice(0, 3);

  return (
    <section className="py-12 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-serif mb-12">Related Articles</h2>
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          {related.map((article) => (
            <Link key={article.id} to={`/news/${article.id}`} className="group border-2 border-black p-6 hover:bg-black hover:text-white transition-colors duration-300">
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
                <span className="text-sm border border-current px-2 py-1">{article.category}</span>
                <span className="text-sm">{article.readTime} min read</span>
              </div>
              <h3 className="text-xl font-serif font-bold mb-2">{article.title}</h3>
              <p className="mb-4">{article.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="User" className="w-4 h-4" />
                  <span>{article.author}</span>
                </div>
                <span className="text-sm">Read More →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

const CommentsSection = ({ articleId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState({ name: "", email: "", comment: "" });

  useEffect(() => {
    // TODO: connect API endpoint for comments
    const mockComments = [
      {
        id: 1,
        name: "John Doe",
        comment: "Great article! Really helped me understand the concepts better.",
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
      },
      {
        id: 2,
        name: "Sarah Wilson",
        comment: "I love how detailed this explanation is. Looking forward to more content like this!",
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
      }
    ];
    setComments(mockComments);
  }, [articleId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.name || !newComment.email || !newComment.comment) return;
    
    const comment = {
      id: Date.now(),
      ...newComment,
      date: new Date().toISOString()
    };
    setComments([...comments, comment]);
    setNewComment({ name: "", email: "", comment: "" });
  };

  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif mb-12">Comments ({comments.length})</h2>
          
          <form onSubmit={handleSubmit} className="mb-12 border-2 border-black p-6">
            <h3 className="text-xl font-serif font-bold mb-6">Leave a Comment</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block font-bold mb-2">Name *</label>
                <input
                  type="text"
                  required
                  value={newComment.name}
                  onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
                  className="w-full border-2 border-black p-3 bg-white"
                />
              </div>
              <div>
                <label className="block font-bold mb-2">Email *</label>
                <input
                  type="email"
                  required
                  value={newComment.email}
                  onChange={(e) => setNewComment({ ...newComment, email: e.target.value })}
                  className="w-full border-2 border-black p-3 bg-white"
                />
              </div>
            </div>
            <div className="mb-4">
              <label className="block font-bold mb-2">Comment *</label>
              <textarea
                required
                rows={4}
                value={newComment.comment}
                onChange={(e) => setNewComment({ ...newComment, comment: e.target.value })}
                className="w-full border-2 border-black p-3 bg-white"
                placeholder="Share your thoughts..."
              />
            </div>
            <button
              type="submit"
              className="border-2 border-black px-6 py-3 hover:bg-black hover:text-white transition-colors duration-300"
            >
              Post Comment
            </button>
          </form>

          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="border-2 border-black p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold">
                    {comment.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold">{comment.name}</h4>
                    <p className="text-sm">{new Date(comment.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <p>{comment.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ArticleDetail = () => {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [author, setAuthor] = useState(null);
  const [relatedArticles, setRelatedArticles] = useState([]);
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  useEffect(() => {
    // TODO: connect API endpoint /api/news/:id
    const mockArticle = {
      id: parseInt(id),
      title: "Grandmaster Ivan Sokolov Joins Our Coaching Team",
      excerpt: "We are thrilled to welcome GM Ivan Sokolov to our elite coaching staff. With over 20 years of international competition experience and numerous tournament victories, GM Sokolov brings unparalleled expertise to our academy.",
      content: "We are thrilled to welcome GM Ivan Sokolov to our elite coaching staff. With over 20 years of international competition experience and numerous tournament victories, GM Sokolov brings unparalleled expertise to our academy.\n\nThroughout his career, GM Sokolov has achieved remarkable success in international chess. His peak rating of 2670 and numerous tournament victories make him one of the most respected players in the chess community. He has represented his country in multiple Chess Olympiads and has coached several national teams to success.\n\nGM Sokolov's teaching philosophy emphasizes understanding over memorization. He believes that true chess improvement comes from developing deep positional understanding and learning to think independently at the board. His approach has proven successful with students of all levels, from beginners to aspiring masters.\n\nIn his new role at Chess Academy, GM Sokolov will be conducting master classes, providing one-on-one coaching to advanced students, and leading our elite training programs. He will also be contributing to our curriculum development and mentoring our coaching staff.\n\nWe believe that having GM Sokolov on our team will elevate the quality of instruction we provide and help our students reach new heights in their chess journey. His experience, knowledge, and passion for teaching make him an invaluable addition to our academy.",
      category: "Academy News",
      author: "Chess Academy Team",
      authorTitle: "Academy Management",
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      readTime: 5,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop&auto=format",
      tags: ["Grandmaster", "Coaching", "New Staff", "Elite Training"]
    };
    setArticle(mockArticle);

    const mockAuthor = {
      name: "Chess Academy Team",
      title: "Academy Management",
      bio: "The Chess Academy management team is dedicated to providing the highest quality chess education and fostering a love for the game in students of all ages and skill levels.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop&auto=format",
      social: {
        twitter: "https://twitter.com/chessacademy",
        linkedin: "https://linkedin.com/company/chessacademy"
      }
    };
    setAuthor(mockAuthor);

    // TODO: connect API endpoint for related articles
    const mockRelated = [
      {
        id: 2,
        title: "Student Emma Liu Wins National U18 Championship",
        excerpt: "Congratulations to Emma Liu for her outstanding performance...",
        category: "Student Success",
        author: "Sarah Chen",
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 3,
        image: "https://images.unsplash.com/photo-1522098593008-cf2667b43f97?w=800&h=600&fit=crop&auto=format"
      },
      {
        id: 3,
        title: "Spring Tournament Series Announced",
        excerpt: "Get ready for our biggest tournament series of the year...",
        category: "Chess Events",
        author: "Tournament Director",
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 4,
        image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop&auto=format"
      },
      {
        id: 4,
        title: "New Online Platform Launch",
        excerpt: "We're excited to announce the launch of our new interactive learning platform...",
        category: "Academy News",
        author: "Tech Team",
        date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        readTime: 6,
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format"
      }
    ];
    setRelatedArticles(mockRelated);
  }, [id]);

  if (!article) {
    return (
      <div className="min-h-screen bg-white text-black font-serif flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif mb-4">Article Not Found</h1>
          <Link to="/news" className="border-2 border-black px-6 py-3 hover:bg-black hover:text-white transition-colors duration-300">
            Back to News
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-serif">
      <Header />
      <main>
        <ArticleContent article={article} />
        <AuthorInfo author={author} />
        <ShareButtons title={article.title} url={currentUrl} />
        <RelatedArticles articles={relatedArticles} currentId={article.id} />
        <CommentsSection articleId={article.id} />
      </main>
      <Footer />
    </div>
  );
};

export default ArticleDetail;