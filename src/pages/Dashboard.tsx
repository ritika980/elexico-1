import { useState, useRef, useCallback, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileDown,
  Menu,
  X,
  LogOut,
  Presentation,
} from "lucide-react";
import { slides } from "@/data/slideData";
import SlideContent from "@/components/SlideContent";
import SlideModal from "@/components/SlideModal";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const auth = localStorage.getItem("elexico_auth");
    if (!auth) navigate("/auth");
  }, [navigate]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setCurrentSlide((p) => Math.min(p + 1, slides.length - 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setCurrentSlide((p) => Math.max(p - 1, 0));
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const filteredSlides = slides.filter(
    (s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const zoomIn = useCallback(() => setZoomLevel((p) => Math.min(+(p + 0.15).toFixed(2), 2)), []);
  const zoomOut = useCallback(() => setZoomLevel((p) => Math.max(+(p - 0.15).toFixed(2), 0.5)), []);
  const resetZoom = useCallback(() => setZoomLevel(1), []);

  const nextSlide = () => setCurrentSlide((p) => Math.min(p + 1, slides.length - 1));
  const prevSlide = () => setCurrentSlide((p) => Math.max(p - 1, 0));

  const exportPDF = async () => {
    if (!slideRef.current || exporting) return;
    setExporting(true);

    try {
      const cloned = slideRef.current.cloneNode(true) as HTMLElement;
      cloned.style.transform = "none";
      cloned.style.width = "1280px";
      cloned.style.height = "720px";
      cloned.style.position = "absolute";
      cloned.style.left = "-9999px";
      cloned.style.top = "0";
      document.body.appendChild(cloned);

      const images = cloned.querySelectorAll("img");
      await Promise.all(
        Array.from(images).map(
          (img) =>
            new Promise<void>((resolve) => {
              if (img.complete) return resolve();
              img.onload = () => resolve();
              img.onerror = () => resolve();
            })
        )
      );

      const canvas = await html2canvas(cloned, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#0f1729",
        width: 1280,
        height: 720,
      });

      document.body.removeChild(cloned);

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "mm", "a4");
      const w = pdf.internal.pageSize.getWidth();
      const h = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, "PNG", 0, 0, w, h);
      pdf.save(`elexico-slide-${currentSlide + 1}.pdf`);
    } catch (err) {
      console.error("PDF export failed:", err);
    }

    setExporting(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("elexico_auth");
    navigate("/auth");
  };

  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <div className="h-1 bg-muted w-full shrink-0">
        <div
          className="h-full bg-success transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <header className="h-14 flex items-center justify-between px-3 md:px-5 border-b border-border shrink-0 gap-2">
        <div className="flex items-center gap-2 shrink-0">
          <button
            className="lg:hidden p-2 hover:bg-muted rounded-lg transition-colors"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
            <Presentation className="text-primary" size={18} />
          </div>
          <span className="text-base font-bold font-heading hidden sm:block">Elexico</span>
        </div>

        <div className="flex-1 max-w-sm mx-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={15} />
            <input
              type="text"
              placeholder="Search slides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-secondary border border-border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors shrink-0 p-2"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline text-sm">Logout</span>
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-background/50 z-10 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside
          className={`absolute lg:relative z-20 lg:z-auto w-64 xl:w-72 h-full bg-card/50 backdrop-blur-md border-r border-border overflow-y-auto transition-transform duration-300 shrink-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="p-3 space-y-1">
            <div className="flex items-center justify-between px-2 py-3 mb-1">
              <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.15em]">
                Slides
              </p>
              <span className="text-[10px] font-semibold bg-primary/15 text-primary px-2 py-0.5 rounded-full">
                {searchQuery ? filteredSlides.length : slides.length}
              </span>
            </div>
            {(searchQuery ? filteredSlides : slides).map((slide) => {
              const idx = slides.findIndex((s) => s.id === slide.id);
              const isActive = currentSlide === idx;
              return (
                <button
                  key={slide.id}
                  onClick={() => {
                    setCurrentSlide(idx);
                    setSidebarOpen(false);
                  }}
                  className={`w-full text-left rounded-xl transition-all duration-200 group overflow-hidden ${
                    isActive
                      ? "bg-primary/10 ring-1 ring-primary/40 shadow-lg shadow-primary/5"
                      : "hover:bg-muted/60"
                  }`}
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-t-xl bg-secondary/50">
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        isActive ? "brightness-100" : "brightness-75 group-hover:brightness-90"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                    <span
                      className={`absolute top-2 left-2 text-[10px] font-bold w-5 h-5 rounded-md flex items-center justify-center ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-background/70 text-foreground/80 backdrop-blur-sm"
                      }`}
                    >
                      {slide.id}
                    </span>
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                    )}
                  </div>
                  <div className="px-3 py-2">
                    <span className={`text-[11px] font-semibold leading-tight line-clamp-1 ${
                      isActive ? "text-primary" : "text-foreground/80"
                    }`}>
                      {slide.title}
                    </span>
                    <p className="text-[10px] text-muted-foreground truncate mt-0.5">
                      {slide.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden min-w-0">
          <div className="flex-1 flex items-center justify-center overflow-hidden p-3 md:p-6">
            <div
              ref={slideRef}
              className="w-full max-w-5xl bg-card rounded-xl border border-border overflow-hidden shadow-2xl shadow-primary/5 transition-transform duration-200"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: "center center",
                aspectRatio: "16 / 9",
              }}
            >
              <SlideContent
                key={currentSlide}
                slide={slides[currentSlide]}
                onViewMore={() => setShowModal(true)}
              />
            </div>
          </div>

          <div className="shrink-0 border-t border-border bg-card/80 backdrop-blur-sm">
            <div className="flex items-center justify-between px-3 md:px-5 py-2 gap-2">
              <div className="flex items-center gap-0.5">
                <button
                  onClick={zoomIn}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  title="Zoom In"
                >
                  <ZoomIn size={17} />
                </button>
                <button
                  onClick={zoomOut}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  title="Zoom Out"
                >
                  <ZoomOut size={17} />
                </button>
                <button
                  onClick={resetZoom}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  title="Reset Zoom"
                >
                  <RotateCcw size={17} />
                </button>
                <span className="text-xs text-muted-foreground ml-1 hidden sm:inline">
                  {Math.round(zoomLevel * 100)}%
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                  className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-30"
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="text-sm font-medium min-w-[90px] text-center">
                  Page {currentSlide + 1} of {slides.length}
                </span>
                <button
                  onClick={nextSlide}
                  disabled={currentSlide === slides.length - 1}
                  className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-30"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="flex items-center gap-0.5">
                <button
                  onClick={prevSlide}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  title="Previous Slide"
                >
                  <ChevronUp size={17} />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                  title="Next Slide"
                >
                  <ChevronDown size={17} />
                </button>
                <button
                  onClick={exportPDF}
                  disabled={exporting}
                  className="p-2 hover:bg-muted rounded-lg transition-colors text-primary disabled:opacity-50"
                  title="Export PDF"
                >
                  <FileDown size={17} />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {showModal && (
        <SlideModal slide={slides[currentSlide]} onClose={() => setShowModal(false)} />
      )}
    </div>
  );
};

export default Dashboard;
