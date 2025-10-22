import React from 'react';
import { MessageCircle, Heart, Share2, Bookmark, Instagram, Facebook, Twitter } from 'lucide-react';

const EmbassySocialMedia = () => {
  const posts = [
    { id: 1, account: "@Embassy of India", text: "Una visita memorable a la Cámara de Diputados del Parlamento mexicano: Cámara de Diputados - H. Congreso de la Unión, Comisión de Relaciones Exteriores, Parlamento de...", image: "https://picsum.photos/seed/embassy1/600/400", comments: 32, likes: 180, shares: 96 },
    { id: 2, account: "@Embassy of India", text: "Congratulations! behind the recipient of the Torrent Young Scholar Award (TYSA) in Mexico — a remarkable initiative by Torrent Pharmaceuticals to foster education", image: "https://picsum.photos/seed/embassy2/600/400", comments: 32, likes: 116, shares: 96 },
    { id: 3, account: "@Embassy of India", text: "Had a productive meeting with Dr. Marco Polo, Director of the Faculty of Research and Postgraduate Studies in Social Sciences, UNAM & Prof María Luisa María Cerdá", image: "https://picsum.photos/seed/embassy3/600/400", comments: 32, likes: 150, shares: 96 }
  ];

  const socialLinks = [
    { platform: 'instagram', url: 'https://www.instagram.com/embassyofindia_dummy', label: 'Follow Embassy of India on Instagram', icon: Instagram, gradient: 'from-orange-600 to-pink-600' },
    { platform: 'facebook', url: 'https://www.facebook.com/embassyofindia_dummy', label: 'Follow Embassy of India on Facebook', icon: Facebook, gradient: 'bg-blue-600' },
    { platform: 'twitter', url: 'https://www.twitter.com/embassyofindia_dummy', label: 'Follow Embassy of India on Twitter', icon: Twitter, gradient: 'bg-sky-500' }
  ];

  const handleSocialClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handlePostInteraction = (postId, action) => {
    console.log(`Post ${postId}: ${action}`);
  };

  return (
    <div className="min-h-screen bg-[var(--bgcolor)] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12">
          <p className="text-blue-600 font-semibold mb-2 tracking-wide">Social Engagement</p>
          <h1 className="text-4xl font-bold text-[var(--mainheadingtext)] mb-4">Embassy Social Media</h1>
        </header>

        <section aria-label="Embassy social media posts" className="grid md:grid-cols-3 gap-6 mb-12">
          {posts.map((post) => (
            <article key={post.id} className="bg-[var(--news-card-bg)] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <div className="p-4 flex items-center gap-3 border-b">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 via-white to-green-500 rounded-full flex items-center justify-center" role="img" aria-label="Embassy of India logo">
                  <span className="text-blue-900 font-bold text-sm" aria-hidden="true">IN</span>
                </div>
                <div>
                  <p className="font-semibold text-[var(--mainheadingtext)] text-sm">India in Mexico</p>
                  <p className="text-gray-500 text-xs">{post.account}</p>
                </div>
              </div>

              <div className="p-4">
                <p className="text-[var(--descriptiontext)] text-sm leading-relaxed mb-3">{post.text.length > 120 ? `${post.text.substring(0, 120)}...` : post.text}</p>
                <a href="#" className="text-blue-600 text-xs font-medium hover:underline" onClick={(e) => e.preventDefault()} aria-label={`Read full post: ${post.text.substring(0, 50)}...`}>See more</a>
              </div>

              <div className="relative">
                <img src={post.image} alt="Embassy event photo" className="w-full h-64 object-cover" />
              </div>

              <nav aria-label="Post actions" className="p-4 flex items-center justify-between border-t text-[]var(--greytext)]">
                <button onClick={() => handlePostInteraction(post.id, 'comment')} className="flex items-center gap-2 hover:text-blue-600 transition-colors" aria-label={`${post.comments} comments`}>
                  <MessageCircle size={18} aria-hidden="true" />
                  <span className="text-sm">{post.comments}</span>
                </button>
                <button onClick={() => handlePostInteraction(post.id, 'like')} className="flex items-center gap-2 hover:text-red-600 transition-colors" aria-label={`${post.likes} likes`}>
                  <Heart size={18} aria-hidden="true" />
                  <span className="text-sm">{post.likes}</span>
                </button>
                <button onClick={() => handlePostInteraction(post.id, 'share')} className="flex items-center gap-2 hover:text-green-600 transition-colors" aria-label={`${post.shares} shares`}>
                  <Share2 size={18} aria-hidden="true" />
                  <span className="text-sm">{post.shares}</span>
                </button>
                <button onClick={() => handlePostInteraction(post.id, 'bookmark')} className="hover:text-blue-600 transition-colors" aria-label="Bookmark post">
                  <Bookmark size={18} aria-hidden="true" />
                </button>
              </nav>
            </article>
          ))}
        </section>

        <p className="text-center text-[var(--greytext)] mb-8 text-sm ">Stay connected! Follow the Embassy of India in Mexico on social media to get the latest updates, news, events, and cultural highlights.</p>

        <nav aria-label="Social media links" className="flex flex-wrap justify-center gap-4">
          {socialLinks.map(({ platform, url, label, icon: Icon, gradient }) => (
            <button key={platform} onClick={() => handleSocialClick(url)} className={`flex items-center gap-3 px-8 py-3 bg-gradient-to-r ${gradient} text-white rounded-full font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300`} aria-label={label}>
              <Icon size={24} aria-hidden="true" />
              <span>Follow on {platform.charAt(0).toUpperCase() + platform.slice(1)}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default EmbassySocialMedia;