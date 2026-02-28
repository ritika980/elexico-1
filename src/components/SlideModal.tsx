import { X } from "lucide-react";
import { Slide } from "@/data/slideData";

interface Props {
  slide: Slide;
  onClose: () => void;
}

const SlideModal = ({ slide, onClose }: Props) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-end bg-background/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-card border-l border-border p-6 overflow-y-auto animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold font-heading pr-4">{slide.modalTitle}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
          {slide.modalDescription}
        </p>

        <div className="space-y-3">
          {slide.modalPoints.map((point, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-4 bg-secondary rounded-xl border border-border"
            >
              <span className="w-7 h-7 rounded-lg bg-primary/20 text-primary text-xs flex items-center justify-center font-bold shrink-0">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-foreground/90">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SlideModal;
