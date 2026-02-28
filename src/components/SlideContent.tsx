import { Eye } from "lucide-react";
import { Slide } from "@/data/slideData";

interface Props {
  slide: Slide;
  onViewMore: () => void;
}

const SlideContent = ({ slide, onViewMore }: Props) => {
  const imageRight = slide.id % 2 === 0;

  return (
    <div className="w-full h-full flex flex-col md:flex-row animate-fade-in">
      {!imageRight && (
        <div className="w-full md:w-1/2 h-40 md:h-full shrink-0 bg-secondary">
          <img
            src={slide.image}
            alt={slide.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="w-full md:w-1/2 flex flex-col justify-center p-5 md:p-8 lg:p-10 overflow-y-auto">
        <span className="text-primary text-xs font-semibold uppercase tracking-widest mb-2">
          Slide {slide.id} of 8
        </span>
        <h2 className="text-lg md:text-2xl lg:text-3xl font-bold font-heading mb-1 leading-tight">
          {slide.title}
        </h2>
        <p className="text-muted-foreground text-xs md:text-sm mb-4">{slide.subtitle}</p>
        <ul className="space-y-2 mb-5">
          {slide.points.map((point, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
              <span className="text-foreground/90">{point}</span>
            </li>
          ))}
        </ul>
        <button
          onClick={onViewMore}
          className="flex items-center gap-2 text-primary hover:text-primary/80 text-sm font-medium transition-colors w-fit"
        >
          <Eye size={16} />
          View More
        </button>
      </div>
      {imageRight && (
        <div className="w-full md:w-1/2 h-40 md:h-full shrink-0 bg-secondary order-first md:order-last">
          <img
            src={slide.image}
            alt={slide.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  );
};

export default SlideContent;
