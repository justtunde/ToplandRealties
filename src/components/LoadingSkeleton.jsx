import { Loader2 } from "lucide-react";
import "./LoadingSkeleton.css";

export function PropertyCardSkeleton({ count = 6 }) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-card__image skeleton-pulse" />
          <div className="skeleton-card__content">
            <div className="skeleton-line skeleton-line--lg skeleton-pulse" />
            <div className="skeleton-line skeleton-line--md skeleton-pulse" />
            <div className="skeleton-card__meta">
              <div className="skeleton-line skeleton-line--sm skeleton-pulse" />
              <div className="skeleton-line skeleton-line--sm skeleton-pulse" />
              <div className="skeleton-line skeleton-line--sm skeleton-pulse" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Spinner({ text = "Loading..." }) {
  return (
    <div className="spinner-container">
      <Loader2 size={36} className="spinner-icon" />
      <p className="spinner-text">{text}</p>
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="detail-skeleton">
      <div className="detail-skeleton__gallery skeleton-pulse" />
      <div className="detail-skeleton__info">
        <div className="skeleton-line skeleton-line--xl skeleton-pulse" />
        <div className="skeleton-line skeleton-line--md skeleton-pulse" />
        <div className="skeleton-line skeleton-line--full skeleton-pulse" />
        <div className="skeleton-line skeleton-line--full skeleton-pulse" />
        <div className="skeleton-line skeleton-line--lg skeleton-pulse" />
      </div>
    </div>
  );
}
