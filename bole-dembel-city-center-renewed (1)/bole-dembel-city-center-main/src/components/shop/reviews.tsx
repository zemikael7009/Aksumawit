import { Star, Plus } from "lucide-react";
import { reviews, averageRating } from "@/lib/catalog";
export function Reviews({
  params,
  update,
}: {
  params: { review?: string | undefined; count?: number | undefined };
  update: (key: "review" | "count", value: string | number) => void;
}) {
  const reviewFilter = ["All", "5 Star", "Critical", "Ceremony"].includes(params.review ?? "")
    ? (params.review ?? "All")
    : "All";
  const shownReviews = reviews.filter((r) =>
    reviewFilter === "5 Star"
      ? r.stars === 5
      : reviewFilter === "Critical"
        ? r.stars <= 3
        : reviewFilter === "Ceremony"
          ? r.ceremony === "Wedding"
          : true,
  );
  const reviewCount = Math.max(3, Math.min(1012, params.count ?? 3));
  return (
    <section id="reviews" className="reviews section-wrap">
      <div className="section-heading">
        <div>
          <div className="eyebrow">STORIES THAT SHINE</div>
          <h2>Loved in life’s little & grand moments.</h2>
        </div>
      </div>
      <p className="sample-note">
        Demonstration reviews — these 1,012 generated examples are not verified customer
        testimonials.
      </p>
      <div className="review-layout">
        <div className="rating-summary">
          <strong>{averageRating.toFixed(1)}</strong>
          <Stars count={5} />
          <p>Based on 1,012 example reviews</p>
          {[5, 4, 3, 2, 1].map((n) => (
            <div className="rating-bar" key={n}>
              <span>
                {n} <Star size={10} />
              </span>
              <div>
                <i
                  style={{
                    width: `${(reviews.filter((r) => r.stars === n).length / reviews.length) * 100}%`,
                  }}
                />
              </div>
              <span>{reviews.filter((r) => r.stars === n).length}</span>
            </div>
          ))}
        </div>
        <div>
          <div className="review-tabs">
            {["All", "5 Star", "Critical", "Ceremony"].map((t) => (
              <button
                className={reviewFilter === t ? "active" : ""}
                key={t}
                onClick={() => {
                  update("review", t);
                  update("count", 3);
                }}
              >
                {t === "Critical"
                  ? "Critical / Low Rated"
                  : t === "Ceremony"
                    ? "Wedding Stories"
                    : t}{" "}
                {t === "All" ? "(1,012)" : t === "Critical" ? "(12)" : ""}
              </button>
            ))}
          </div>
          <div className="review-cards">
            {shownReviews.slice(0, reviewCount).map((r) => (
              <article key={r.id}>
                <Stars count={r.stars} />
                <blockquote>“{r.text}”</blockquote>
                <div>
                  <strong>{r.name}</strong>
                  <span>{r.ceremony} · Example review</span>
                </div>
              </article>
            ))}
          </div>
          {reviewCount < shownReviews.length && (
            <button
              className="text-link load-more"
              onClick={() => update("count", reviewCount + 3)}
            >
              Load more stories <Plus size={15} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
function Stars({ count }: { count: number }) {
  return (
    <div className="stars" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} size={14} fill={n <= count ? "currentColor" : "none"} />
      ))}
    </div>
  );
}
