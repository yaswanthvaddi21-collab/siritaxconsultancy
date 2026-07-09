import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  /** Rating from 0 to 5. */
  rating: number;
  className?: string;
  size?: number;
}

/** Accessible 5-star rating display. */
export function StarRating({ rating, className, size = 16 }: StarRatingProps) {
  const rounded = Math.round(rating);
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          aria-hidden
          className={cn(
            i < rounded ? "fill-amber-400 text-amber-400" : "fill-transparent text-white/20",
          )}
        />
      ))}
    </div>
  );
}
