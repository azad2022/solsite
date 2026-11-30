import React, { useEffect, useMemo, useState } from 'react';
import { Article } from '../types';
import { sanitizeText, safeSetLocalStorage } from '../utils/security';
import { renderMarkdownToHtml } from '../utils/markdownRenderer';
import { AuthorAvatar } from './AuthorAvatar';
import { RelatedArticlesCarousel } from './RelatedArticlesCarousel';
import { Search, BookOpen, Clock, Send, Copy, Check, Tag, User, X, ArrowLeft, Video, Lock, UserPlus, Sparkles } from 'lucide-react';
import { formatArticleDisplayDate, getArticleDateTime } from '../utils/articleDate';
import { buildTaxonomyUrl, getArticleCategoryTaxonomy, getArticleTagTaxonomy } from '../utils/articleTaxonomy';

interface BlogHubProps { articles: Article[]; setArticles: React.Dispatch<React.SetStateAction<Article[]>>; initialArticleSlug?: string; onNavigate?: (path: string) => void; }

export const BlogHub: React.FC<BlogHubProps> = ({ articles, setArticles, initialArticleSlug, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('همه');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [articleLoading, setArticleLoading] = useState(false);
  const [extraArticles, setExtraArticles] = useState<Article[]>([]);
  const [listPage, setListPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);

  const allArticles = useMemo(() => {
    const seen = new Set(articles.map(article => article.slug));
    return [...articles, ...extraArticles.filter(article => !seen.has(article.slug) && Boolean(seen.add(article.slug)))];
  }, [articles, extraArticles]);

  useEffect(() => {
    let cancelled = false;
    if (!initialArticleSlug) { setReadingArticle(null); setArticleLoading(false); return; }
    const matched = articles.find(a => a.slug === initialArticleSlug) || null;
    setReadingArticle(matched);
    setArticleLoading(true);
    fetch(`/api/v1/articles/${encodeURIComponent(initialArticleSlug)}`, { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } })
      .then(async response => {
        if (!response.ok) throw new Error(`Article detail request failed: ${response.status}`);
        return response.json();
      })
      .then(payload => {
        if (cancelled || !payload?.success || !payload?.data) return;
        const data = payload.data;
        const detailedArticle = {
          ...(matched || {}),
          ...data,
          id: String(data.id || matched?.id || ''),
          title: String(data.title || matched?.title || ''),
          slug: String(data.slug || initialArticleSlug),
          category: String(data.category || matched?.category || 'آموزش سولانا'),
          tags: Array.isArray(data.tags) ? data.tags : (matched?.tags || []),
          summary: String(data.summary || matched?.summary || ''),
          content: String(data.content || ''),
          coverImage: String(data.coverImage || matched?.coverImage || ''),
          author: data.author || matched?.author || { name: 'تیم سولمینت', role: 'تیم محتوا' },
          publishedAt: data.publishedAt || matched?.publishedAt || '',
          readTimeMinutes: Number(data.readTimeMinutes || matched?.readTimeMinutes || 5),
          viewsCount: Number(data.viewsCount ?? matched?.viewsCount ?? 0),
        } as Article;
        setReadingArticle(detailedArticle);
      })
      .catch(error => { if (!cancelled) console.error('Unable to load full article content:', error); })
      .finally(() => { if (!cancelled) setArticleLoading(false); });
    return () => { cancelled = true; };
  }, [initialArticleSlug]);

  useEffect(() => {
    if (!readingArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') handleCloseArticle(); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [readingArticle]);

  const categories = ['همه', ...Array.from(new Set(allArticles.map(article => String(article.category || '').trim()).filter(Boolean)))];
  const allTags = useMemo(() => {
    const counts = new Map<string, number>();
    allArticles.forEach(article => article.tags.forEach(tag => {
      const normalized = String(tag || '').trim();
      if (normalized) counts.set(normalized, (counts.get(normalized) || 0) + 1);
    }));
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'fa'))
      .map(([tag]) => tag);
  }, [allArticles]);
  const visibleTags = showAllTags ? allTags : allTags.slice(0, 12);
  const filteredArticles = allArticles.filter(art => {
    const query = searchQuery.toLowerCase();
    return (art.title.toLowerCase().includes(query) || art.summary.toLowerCase().includes(query) || art.tags.some(t => t.toLowerCase().includes(query))) && (selectedCategory === 'همه' || art.category === selectedCategory) && (!selectedTag || art.tags.includes(selectedTag));
  });
  const featuredArticle = filteredArticles[0] || allArticles[0];
  const showFeaturedArticle = Boolean(featuredArticle && !searchQuery && selectedCategory === 'همه' && !selectedTag);
  const gridArticles = showFeaturedArticle ? filteredArticles.slice(1) : filteredArticles;

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const nextPage = listPage + 1;
      const response = await fetch(`/api/v1/articles?page=${nextPage}&limit=50`, { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error(`Article list request failed: ${response.status}`);
      const payload = await response.json();
      if (!payload?.success || !Array.isArray(payload.data)) throw new Error('Invalid article list response');
      const mapped = payload.data.map((raw: any) => ({
        id: String(raw?.id || ''), title: String(raw?.title || ''), slug: String(raw?.slug || ''),
        category: String(raw?.category || 'آموزش سولانا') as Article['category'],
        tags: Array.isArray(raw?.tags) ? raw.tags.map((tag: unknown) => String(tag)) : [],
        summary: String(raw?.summary || ''), content: '',
        coverImage: String(raw?.coverImage || ''),
        ...(raw?.coverImageAssetId ? { coverImageAssetId: String(raw.coverImageAssetId) } : {}),
        ...(raw?.videoUrl ? { videoUrl: String(raw.videoUrl) } : {}),
        author: raw?.author || { name: 'تیم سولمینت', role: 'تیم محتوا', avatar: '' },
        publishedAt: String(raw?.publishedAt || ''),
        ...(raw?.publishedAtJalali ? { publishedAtJalali: String(raw.publishedAtJalali) } : {}),
        ...(raw?.publishedAtGregorian ? { publishedAtGregorian: String(raw.publishedAtGregorian) } : {}),
        readTimeMinutes: Number(raw?.readTimeMinutes || 5), viewsCount: Number(raw?.viewsCount || 0),
        comments: [], isDraft: false
      } as Article));
      setExtraArticles(previous => {
        const seen = new Set([...articles, ...previous].map(article => article.slug));
        return [...previous, ...mapped.filter((article: Article) => article.slug && !seen.has(article.slug) && Boolean(seen.add(article.slug)))];
      });
      setListPage(nextPage);
      setHasMore(Boolean(payload.pagination?.hasNext));
    } catch (error) {
      console.error('Unable to load more articles:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleOpenArticle = (art: Article) => {
    const targetPath = `/article/${art.slug}`;
    setReadingArticle(art);
    onNavigate?.(targetPath);
    setArticles(prev => {
      const updated = prev.map(a => a.id === art.id ? { ...a, viewsCount: a.viewsCount + 1 } : a);
      localStorage.setItem('solmint_articles', JSON.stringify(updated));
      return updated;
    });
  };
  const handleCloseArticle = () => { setReadingArticle(null); onNavigate?.('/blog'); };
  const handleCopyArticleLink = async (slug: string) => {
    const url = `https://solmint.ir/article/${slug}`;
    try { await navigator.clipboard.writeText(url); setCopiedLink(true); setTimeout(() => setCopiedLink(false), 2000); } catch { setCopiedLink(false); }
  };
  const navigateTaxonomy = (event: React.MouseEvent, type: 'category' | 'tag', value: string) => {
    event.preventDefault();
    const item = type === 'category' ? getArticleCategoryTaxonomy(value) : getArticleTagTaxonomy([value])[0];
    if (item) onNavigate?.(buildTaxonomyUrl(item));
  };

  return (
    <section className="py-16 bg-[#0f1117] border-b border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3"><div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold"><BookOpen className="w-4 h-4 text-sky-400" /><span>رسانه و وبلاگ تخصصی سولمینت — solmint.ir</span></div><h2 className="text-3xl sm:text-5xl font-black text-white">مرکز آموزش و آکادمی <span className="text-gradient">وب۳ سولانا</span></h2><p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto">تحلیل‌های تخصصی، آموزش توسعه قرارداد هوشمند، راه‌کارهای امنیت غیرامانی و تازه‌ترین اخبار اکوسیستم سولانا.</p></div>
        <div className="max-w-4xl mx-auto space-y-4"><div className="relative"><Search className="w-5 h-5 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" aria-hidden="true" /><input type="search" aria-label="جستجوی مقالات" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="جستجوی مقاله، عنوان، برچسب یا موضوع مورد نظر در solmint.ir..." className="w-full bg-slate-900/90 border border-slate-800 rounded-2xl pr-12 pl-4 py-3.5 text-sm text-slate-200 placeholder:text-slate-500 focus:border-sky-500/50 focus:outline-none transition-all shadow-lg" /></div><div className="flex flex-wrap items-center justify-center gap-2" aria-label="دسته‌بندی مقالات">{categories.map(cat => <button key={cat} type="button" onClick={() => setSelectedCategory(cat)} aria-pressed={selectedCategory === cat} className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${selectedCategory === cat ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20' : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800'}`}>{cat}</button>)}</div>{allTags.length > 0 && <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1"><span className="text-[11px] text-slate-500 flex items-center gap-1 ml-2 font-medium"><Tag className="w-3 h-3" /> برچسب‌ها:</span>{visibleTags.map(tag => <button key={tag} type="button" onClick={() => setSelectedTag(selectedTag === tag ? null : tag)} aria-pressed={selectedTag === tag} className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors cursor-pointer ${selectedTag === tag ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/80'}`}>#{tag}</button>)}{allTags.length > 12 && <button type="button" onClick={() => setShowAllTags(value => !value)} aria-expanded={showAllTags} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-sky-300 border border-sky-500/30 hover:bg-sky-500/10">{showAllTags ? 'نمایش کمتر' : `نمایش همه ${allTags.length} برچسب`}</button>}{selectedTag && <button type="button" onClick={() => setSelectedTag(null)} className="text-[11px] text-rose-400 hover:underline px-2">حذف فیلتر برچسب</button>}</div>}</div>
        {showFeaturedArticle && featuredArticle && <a href={`/article/${featuredArticle.slug}`} onClick={e => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); handleOpenArticle(featuredArticle); } }} className="glass-card rounded-3xl overflow-hidden border border-slate-700/80 hover:border-sky-500/50 transition-all cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-0 group glow-sky block text-right decoration-none"><div className="lg:col-span-7 relative h-64 lg:h-auto overflow-hidden bg-slate-900">{featuredArticle.coverImage ? <img src={featuredArticle.coverImage} alt={featuredArticle.title} fetchPriority="high" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : <div className="w-full h-full min-h-[220px] bg-gradient-to-br from-slate-950 via-cyan-950/80 to-blue-950/80 p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-l border-slate-800"><div className="flex items-center justify-between"><span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/30">SOLMINT FEATURED</span><Sparkles className="w-5 h-5 text-cyan-400" /></div><div className="space-y-2"><span className="text-xs text-slate-400 font-bold block">{featuredArticle.category}</span><h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">{featuredArticle.title}</h3></div></div>}<div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-sky-500 text-white text-xs font-bold shadow-md">مقاله ویژه پلتفرم</div>{featuredArticle.videoUrl && <div className="absolute bottom-4 right-4 px-2.5 py-1 rounded-lg bg-black/80 text-emerald-400 text-[11px] font-semibold flex items-center gap-1.5 backdrop-blur-md"><Video className="w-3.5 h-3.5" /><span>شامل ویدیو آموزشی</span></div>}</div><div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-4"><div className="space-y-3"><div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-medium"><span className="text-sky-400 font-bold">{featuredArticle.category}</span><span>•</span><time dateTime={getArticleDateTime(featuredArticle) || undefined} className="font-mono text-slate-200">{formatArticleDisplayDate(featuredArticle)}</time><span>•</span><span className="flex items-center gap-1" aria-label={`زمان مطالعه ${featuredArticle.readTimeMinutes} دقیقه`}><Clock className="w-3 h-3 text-slate-400" aria-hidden="true" />{featuredArticle.readTimeMinutes} دقیقه مطالعه</span></div><h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-sky-300 transition-colors leading-snug">{featuredArticle.title}</h3><p className="text-slate-300 text-xs sm:text-sm line-clamp-3 leading-relaxed">{featuredArticle.summary}</p></div><div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-4"><div className="flex items-center gap-2.5 min-w-0"><AuthorAvatar author={featuredArticle.author} size="sm" /><div className="min-w-0"><span className="text-xs font-bold text-slate-200 block truncate">{featuredArticle.author.name}</span><span className="text-[10px] text-slate-400 truncate block">{featuredArticle.author.role}</span></div></div><span className="text-xs font-bold text-sky-400 flex items-center gap-1 shrink-0">مطالعه کامل مقاله <ArrowLeft className="w-4 h-4" /></span></div></div></a>}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{gridArticles.map(art => <a key={art.id} href={`/article/${art.slug}`} onClick={e => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); handleOpenArticle(art); } }} className="glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700 glass-card-hover cursor-pointer flex flex-col justify-between block text-right decoration-none group"><div>{art.coverImage ? <div className="relative h-48 overflow-hidden bg-slate-900"><img src={art.coverImage} alt={art.title} loading="lazy" decoding="async" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" /><span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-slate-900/90 text-sky-400 text-[11px] font-bold backdrop-blur-md border border-slate-800">{art.category}</span>{art.videoUrl && <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 text-[10px] font-bold flex items-center gap-1 border border-emerald-500/30"><Video className="w-3 h-3" />ویدیو</span>}</div> : <div className="pt-5 px-5 flex items-center justify-between"><span className="px-2.5 py-1 rounded-lg bg-sky-500/10 text-sky-400 text-[11px] font-bold border border-sky-500/30">{art.category}</span>{art.videoUrl && <span className="px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-400 text-[10px] font-bold flex items-center gap-1 border border-emerald-500/30"><Video className="w-3 h-3" />ویدیو</span>}</div>}<div className="p-5 space-y-3"><div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-medium"><time dateTime={getArticleDateTime(art) || undefined} className="font-mono text-slate-300">{formatArticleDisplayDate(art)}</time><span>•</span><span className="flex items-center gap-1" aria-label={`زمان مطالعه ${art.readTimeMinutes} دقیقه`}><Clock className="w-3 h-3" aria-hidden="true" />{art.readTimeMinutes} دقیقه مطالعه</span></div><h3 className="font-bold text-base text-white hover:text-sky-300 transition-colors line-clamp-2 leading-snug">{art.title}</h3><p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">{art.summary}</p><div className="flex flex-wrap gap-1 pt-1">{art.tags.map(tag => <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">#{tag}</span>)}</div></div></div><div className="px-5 py-3 bg-slate-900/50 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs text-slate-400"><div className="flex items-center gap-2 min-w-0"><AuthorAvatar author={art.author} size="sm" /><span className="font-semibold text-slate-300 truncate">{art.author.name}</span></div></div></a>)}</div>
        {hasMore && <div className="flex justify-center pt-2"><button type="button" onClick={handleLoadMore} disabled={loadingMore} className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-bold text-slate-200 transition hover:border-sky-500/50 hover:text-sky-300 disabled:cursor-wait disabled:opacity-60">{loadingMore ? 'در حال بارگذاری…' : 'نمایش مقالات بیشتر'}</button></div>}
      </div>

      {articleLoading && !readingArticle && <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/85 p-6 text-sm text-slate-300" role="status">در حال بارگذاری مقاله…</div>}
      {readingArticle && <div className="fixed inset-0 z-30 flex items-start sm:items-center justify-center bg-black/85 backdrop-blur-md p-0 sm:p-4 overflow-y-auto overscroll-auto" role="dialog" aria-modal="true" aria-labelledby="article-reader-title" onMouseDown={e => { if (e.target === e.currentTarget) handleCloseArticle(); }}><article className="glass-card w-full max-w-5xl min-h-full sm:min-h-0 sm:max-h-[92vh] overflow-y-auto overscroll-auto rounded-none sm:rounded-3xl border-0 sm:border border-slate-700 p-4 sm:p-7 lg:p-10 space-y-5 sm:space-y-7 my-0 sm:my-auto text-slate-200 shadow-2xl" itemScope itemType="https://schema.org/Article">
        <header className="flex items-start justify-between gap-3 pb-4 sm:pb-5 border-b border-slate-800"><div className="flex flex-wrap items-center gap-x-3 gap-y-2 min-w-0 pr-2"><a href={buildTaxonomyUrl(getArticleCategoryTaxonomy(readingArticle.category)!)} onClick={e => navigateTaxonomy(e, 'category', readingArticle.category)} className="px-2.5 sm:px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 text-[11px] sm:text-xs font-bold border border-sky-500/20 hover:bg-sky-500/20">{readingArticle.category}</a></div><button type="button" onClick={handleCloseArticle} aria-label="بستن مقاله و بازگشت به وبلاگ" className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer flex items-center justify-center"><X className="w-5 h-5" /></button></header>
        <h1 id="article-reader-title" itemProp="headline" className="text-[1.65rem] sm:text-4xl lg:text-[2.7rem] font-extrabold text-white leading-[1.45] sm:leading-tight break-words">{readingArticle.title}</h1>
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-slate-900/80 border border-slate-800"><div className="flex items-center gap-3 min-w-0"><AuthorAvatar author={readingArticle.author} size="lg" /><div className="min-w-0"><span className="text-xs font-bold text-white block truncate" itemProp="author">{readingArticle.author.name}</span><span className="text-[11px] text-slate-400 block truncate">{readingArticle.author.role}</span></div></div><div className="grid grid-cols-2 sm:flex items-stretch gap-2 w-full sm:w-auto"><a href={`https://t.me/share/url?url=https://solmint.ir/article/${readingArticle.slug}&text=${encodeURIComponent(readingArticle.title)}`} target="_blank" rel="noopener noreferrer" className="justify-center px-3 py-2.5 sm:py-1.5 rounded-xl bg-sky-500/20 text-sky-300 hover:bg-sky-500/30 text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 border border-sky-500/30 transition-colors"><Send className="w-3.5 h-3.5 text-sky-400" /><span>اشتراک در تلگرام</span></a><button type="button" onClick={() => handleCopyArticleLink(readingArticle.slug)} className="justify-center px-3 py-2.5 sm:py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 border border-slate-700 cursor-pointer">{copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}<span>{copiedLink ? 'کپی شد' : 'کپی لینک'}</span></button></div><div className="w-full pt-3 border-t border-slate-800 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs text-slate-400" aria-label="اطلاعات مقاله"><time dateTime={getArticleDateTime(readingArticle) || undefined} itemProp="datePublished" className="inline-flex items-center gap-1.5"><span aria-hidden="true">📅</span>{formatArticleDisplayDate(readingArticle)}</time><span className="inline-flex items-center gap-1.5" itemProp="timeRequired" aria-label={`زمان مطالعه ${readingArticle.readTimeMinutes} دقیقه`}><Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" /><span>{readingArticle.readTimeMinutes} دقیقه مطالعه</span></span></div></div>
        {readingArticle.coverImage && <figure className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950"><img src={readingArticle.coverImage} alt={readingArticle.title} itemProp="image" loading="eager" decoding="async" className="w-full max-h-[52vh] sm:max-h-[30rem] object-cover" /></figure>}
        {readingArticle.videoUrl && <div className="space-y-2 p-3 sm:p-4 rounded-2xl bg-slate-900 border border-slate-800"><div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-2"><Video className="w-4 h-4" /><span>ویدیو آموزشی اختصاصی مقاله</span></div><video controls playsInline className="w-full rounded-xl max-h-[55vh] sm:max-h-96 bg-black" src={readingArticle.videoUrl}>مرورگر شما از ویدیو پشتیبانی نمی‌کند.</video></div>}
        {articleLoading && !readingArticle.content ? <div className="max-w-3xl mx-auto w-full rounded-2xl border border-slate-800 bg-slate-900/40 p-8 text-center text-sm text-slate-400" role="status">در حال دریافت متن کامل مقاله…</div> : <div className="article-content max-w-3xl mx-auto w-full bg-slate-900/40 p-4 sm:p-6 lg:p-8 rounded-2xl border border-slate-800/80 break-words" itemProp="articleBody" dangerouslySetInnerHTML={{ __html: renderMarkdownToHtml(readingArticle.content) }} />}
        {readingArticle.tags.length > 0 && <section className="max-w-3xl mx-auto w-full pt-5 border-t border-slate-800" aria-labelledby="article-tags-title"><h2 id="article-tags-title" className="text-sm font-bold text-slate-300 flex items-center gap-2"><Tag className="w-4 h-4 text-sky-400" aria-hidden="true" />برچسب‌های مقاله</h2><div className="flex flex-wrap gap-2 mt-3">{readingArticle.tags.map(tag => { const item = getArticleTagTaxonomy([tag])[0]; return item ? <a key={tag} href={buildTaxonomyUrl(item)} onClick={e => navigateTaxonomy(e, 'tag', tag)} itemProp="keywords" className="px-2.5 py-1 rounded-lg bg-slate-900 text-slate-400 border border-slate-800 text-[11px] hover:text-sky-300 hover:border-sky-500/30">#{tag}</a> : null; })}</div></section>}
        <RelatedArticlesCarousel article={readingArticle} articles={articles} onNavigate={onNavigate} />
      </article></div>}
    </section>
  );
};
