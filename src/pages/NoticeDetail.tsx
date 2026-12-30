import { useParams, Link, Navigate } from "react-router-dom";
import SimpleHeader from "@/components/SimpleHeader";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import SEOHead from "@/components/SEOHead";
import { Download, FileText, ChevronLeft, ArrowRight } from "lucide-react";
import { notices } from "./Notices";

const NoticeDetail = () => {
  const { id } = useParams();
  const notice = notices.find((n) => String(n.id) === id);

  if (!notice) return <Navigate to="/notices" replace />;

  const attachmentUrl = (() => {
    if (!notice.attachment || typeof window === "undefined") return "";

    const previewToken = new URLSearchParams(window.location.search).get("__lovable_token");
    if (!previewToken) return notice.attachment.url;

    const url = new URL(notice.attachment.url, window.location.origin);
    url.searchParams.set("__lovable_token", previewToken);
    return `${url.pathname}${url.search}${url.hash}`;
  })();

  return (
    <div className="min-h-screen">
      <SimpleHeader showBanner={false} />
      <SEOHead
        title={`${notice.title} - 사단법인 컴유니티`}
        description={notice.content.slice(0, 150)}
        canonicalUrl={`https://www.comm-unity.or.kr/notices/${notice.id}`}
      />

      <main className="bg-background py-12 md:py-20 min-h-[60vh]">
        <div className="container mx-auto px-6 max-w-4xl">
          <Link
            to="/notices"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4"
          >
            <ChevronLeft size={16} /> 목록으로
          </Link>

          <article className="border-t-2 border-foreground">
            <header className="py-6 border-b border-border">
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                {notice.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span>글쓴이: {notice.author}</span>
                <span>작성날짜: {notice.date}</span>
              </div>
            </header>

            <div className="py-8 text-foreground leading-relaxed whitespace-pre-line">
              {notice.content}
            </div>

            {notice.images && notice.images.length > 0 && (
              <div className="space-y-12 pb-8">
                {notice.images.map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="w-full h-auto rounded-lg border border-border"
                  />
                ))}
              </div>
            )}

            {notice.action && (
              <div className="pb-8">
                <a
                  href={notice.action.url}
                  {...(notice.action.url.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#f08300] text-primary-foreground rounded-md text-base font-bold shadow-sm hover:opacity-90 transition-opacity"
                >
                  {notice.action.label}
                  <ArrowRight size={18} />
                </a>
                {notice.actionNote && (
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                    {notice.actionNote}
                  </p>
                )}
                {notice.actionImage && (
                  <img
                    src={notice.actionImage.src}
                    alt={notice.actionImage.alt}
                    loading="lazy"
                    className="mt-6 w-full h-auto rounded-lg border border-border"
                  />
                )}
              </div>
            )}

            {notice.attachment && (
              <div className="border-t border-border pt-6 pb-8">
                <p className="text-sm font-semibold text-foreground mb-3">첨부파일</p>
                <a
                  href={attachmentUrl}
                  download={notice.attachment.downloadName ?? notice.attachment.name}
                  type="application/pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-muted/40 border border-border rounded-md hover:bg-accent transition-colors text-sm"
                >
                  <FileText size={16} className="text-primary" />
                  <span className="text-foreground">{notice.attachment.name}</span>
                  <Download size={16} className="text-muted-foreground" />
                </a>
              </div>
            )}
          </article>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default NoticeDetail;
