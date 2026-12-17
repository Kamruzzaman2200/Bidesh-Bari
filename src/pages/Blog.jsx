import { useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { Clock, Share2, Tag, X, Check, MessageCircle, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";
import PageMeta from "../components/PageMeta";
import { StaggerGrid, StaggerItem } from "../components/MotionPrimitives";
import { useConsultancy } from "../hooks/useConsultancy";

const CATEGORIES = [
  "All",
  "Study Abroad Guides & University Life",
  "International Employment & Relocation News",
  "Global Visa Policy Updates & Embassy Bulletins",
  "Scholarship Alerts & Deadlines",
];

const Blog = () => {
  const { blogs } = useConsultancy();
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const initialSlug = slug || searchParams.get("post");
  const [category, setCategory] = useState("All");
  const [activePost, setActivePost] = useState(
    () => (initialSlug ? blogs.find((b) => b.slug === initialSlug) || null : null)
  );
  const [copiedId, setCopiedId] = useState(null);

  const filtered =
    category === "All" ? blogs : blogs.filter((b) => b.category === category);

  const handleShare = (post) => {
    const shareUrl = `${window.location.origin}/blog?post=${post.slug}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopiedId(post.id);
    toast.success("Article link copied to clipboard!");
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-[#F7F9FC] min-h-screen pb-20">
      <PageMeta
        title="Blog, Visa Policy Updates & Scholarship Alerts"
        description="Official embassy bulletins, study abroad student life guides, international employment relocation news, and scholarship alerts."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Blog & Bulletins", path: "/blog" },
        ]}
      />

      <section className="bg-[#071F59] text-white py-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E5B45B] mb-2">
            Advisory Knowledge Hub
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Blog, News &amp; Immigration Alerts
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Policy updates, embassy threshold changes, scholarship essays, and skilled relocation
            intelligence written by our legal and academic leads.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* 4 Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                category === cat
                  ? "bg-[#071F59] text-white shadow"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-[#071F59]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((post) => (
            <StaggerItem key={post.id}>
              <article className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-card bbc-card-hover h-full flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#EEF2FB] text-[#071F59] text-[11px] font-bold">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
                      <Clock className="w-3.5 h-3.5 text-[#C9922A]" />
                      {post.readingTime}
                    </span>
                  </div>

                  <h2
                    onClick={() => setActivePost(post)}
                    className="text-xl font-extrabold text-[#071F59] hover:text-[#C9922A] cursor-pointer transition-colors mb-2"
                  >
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-slate-100 text-[11px] font-semibold text-slate-600"
                      >
                        <Tag className="w-3 h-3" /> {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Author Profile & Share */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs font-bold text-[#071F59]">{post.author.name}</p>
                      <p className="text-[10px] text-slate-500">
                        {post.author.role} • {post.publishedAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleShare(post)}
                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:border-[#071F59]"
                      aria-label="Share Article"
                    >
                      {copiedId === post.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Share2 className="w-4 h-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="px-4 py-2 rounded-xl bg-[#071F59] text-white text-xs font-bold"
                    >
                      Read Article
                    </button>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-10 relative space-y-5"
          >
            <button
              type="button"
              onClick={() => setActivePost(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-block px-3 py-1 rounded-full bg-[#EEF2FB] text-[#071F59] text-xs font-bold">
              {activePost.category}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071F59]">
              {activePost.title}
            </h2>

            <div className="flex items-center gap-3 pb-4 border-b border-slate-200">
              <img
                src={activePost.author.avatar}
                alt={activePost.author.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-xs font-bold text-[#071F59]">{activePost.author.name}</p>
                <p className="text-[11px] text-slate-500">
                  {activePost.author.role} • {activePost.publishedAt} • {activePost.readingTime}
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
              {activePost.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold text-slate-500">Share this bulletin:</span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleShare(activePost)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-[#071F59] hover:bg-slate-50 inline-flex items-center gap-1.5"
                >
                  {copiedId === activePost.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                  Copy Link
                </button>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${activePost.title} — ${window.location.origin}/blog/${activePost.slug}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-[#128C7E] text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${window.location.origin}/blog/${activePost.slug}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-[#0A66C2] text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
