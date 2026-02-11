import { ImageWithFallback } from './figma/ImageWithFallback';

interface ActionCardProps {
  title: string;
  image: string;
}

export function ActionCard({ title, image }: ActionCardProps) {
  return (
    <button className="h-24 rounded-2xl overflow-hidden relative group">
      <ImageWithFallback
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover brightness-50 group-hover:brightness-40 transition-all"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
      <span className="absolute bottom-4 left-4 z-10">{title}</span>
    </button>
  );
}
