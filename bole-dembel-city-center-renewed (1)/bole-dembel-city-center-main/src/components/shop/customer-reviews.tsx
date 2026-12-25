import { useState } from "react";
import { Star } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { getRouteApi } from "@tanstack/react-router";
import { reviewInput } from "@/lib/customer-reviews";
import { customerReviewsOptions } from "@/lib/customer-reviews.query";
import { submitCustomerReview } from "@/lib/customer-reviews.functions";
const route = getRouteApi("/");
export function CustomerReviews() {
  const params = route.useSearch();
  const navigate = route.useNavigate();
  const page = Math.max(0, Math.min(100000, Math.floor(params.livePage ?? 0)));
  const { data, refetch } = useSuspenseQuery(customerReviewsOptions(page));
  const [name, setName] = useState("");
  const [stars, setStars] = useState(0);
  const [comment, setComment] = useState("");
  const [ceremony, setCeremony] = useState("");
  const [message, setMessage] = useState("");
  const queryClient = useQueryClient();
  const submit = useServerFn(submitCustomerReview);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: async (result) => {
      setMessage(result.message);
      if (result.success) {
        setName("");
        setStars(0);
        setComment("");
        setCeremony("");
        await queryClient.invalidateQueries({ queryKey: ["customer-reviews"] });
        await navigate({
          to: ".",
          search: (prev) => ({ ...prev, livePage: 0 }),
          resetScroll: false,
        });
      }
    },
    onError: () => setMessage("Your review could not be saved. Please try again."),
  });
  return (
    <section id="customer-reviews" className="section-wrap">
      <div className="section-heading">
        <div>
          <div className="eyebrow">YOUR VOICE, YOUR STORY</div>
          <h2>Real customer reviews.</h2>
        </div>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <form
          className="border border-border bg-secondary p-6"
          onSubmit={(e) => {
            e.preventDefault();
            const parsed = reviewInput.safeParse({ name, stars, comment, ceremony });
            if (!parsed.success) {
              setMessage(parsed.error.issues[0]?.message ?? "Please check your review.");
              return;
            }
            setMessage("");
            mutation.mutate({ data: parsed.data });
          }}
        >
          <h3 className="mb-4 text-3xl">Share your experience</h3>
          <p className="mb-5 text-xs text-muted-foreground">
            Your name, rating, and comment will be public. Please don’t include private information.
            No sign-in needed.
          </p>
          <fieldset disabled={mutation.isPending}>
            <legend className="mb-2 text-xs">Your star rating</legend>
            <div className="mb-5 flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  aria-label={`Rate ${n} ${n === 1 ? "star" : "stars"}`}
                  aria-pressed={stars === n}
                  className="p-2 text-primary"
                  key={n}
                  onClick={() => setStars(n)}
                >
                  <Star size={27} fill={n <= stars ? "currentColor" : "none"} />
                </button>
              ))}
            </div>
            <label htmlFor="review-name" className="block text-xs">
              Your name
            </label>
            <input
              id="review-name"
              maxLength={80}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mb-4 mt-2 w-full border border-border bg-background p-3 text-sm"
            />
            <label htmlFor="review-ceremony" className="block text-xs">
              Occasion (optional)
            </label>
            <input
              id="review-ceremony"
              maxLength={80}
              value={ceremony}
              onChange={(e) => setCeremony(e.target.value)}
              placeholder="Wedding, Melse, everyday…"
              className="mb-4 mt-2 w-full border border-border bg-background p-3 text-sm"
            />
            <label htmlFor="review-comment" className="block text-xs">
              Your comment
            </label>
            <textarea
              id="review-comment"
              required
              minLength={10}
              maxLength={2000}
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="mb-4 mt-2 w-full border border-border bg-background p-3 text-sm"
            />
            <button className="gold-button" disabled={mutation.isPending}>
              {mutation.isPending ? "Publishing your review…" : "Publish Review"}
            </button>
          </fieldset>
          {message && (
            <p role="status" className="mt-4 text-sm">
              {message}
            </p>
          )}
        </form>
        <div>
          <div className="mb-6">
            <h3 className="text-3xl">
              {data.summary && data.summary.total > 0
                ? `${data.summary.average.toFixed(1)} / 5`
                : "Be the first to share your story."}
            </h3>
            <p className="mt-2 text-xs text-muted-foreground">
              {data.summary?.total ?? 0} real customer reviews · Separate from the example stories
              below.
            </p>
          </div>
          {data.error ? (
            <div role="alert">
              {data.error}
              <button
                className="text-link ml-3"
                onClick={() => {
                  void refetch();
                }}
              >
                Retry reviews
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {data.reviews.map((r) => (
                <article key={r.id} className="border border-border p-5">
                  <div className="stars" aria-label={`${r.stars} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} size={14} fill={n <= r.stars ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <p className="my-4 whitespace-pre-wrap break-words font-serif text-xl">
                    {r.comment}
                  </p>
                  <strong className="text-xs">{r.name}</strong>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {r.ceremony && `${r.ceremony} · `}
                    {r.created_at.slice(0, 10)} · Customer submission
                  </p>
                </article>
              ))}
            </div>
          )}
          <div className="mt-5 flex gap-5">
            {page > 0 && (
              <button
                className="text-link"
                onClick={() => {
                  void navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, livePage: page - 1 }),
                    resetScroll: false,
                  });
                }}
              >
                Newer reviews
              </button>
            )}
            {(page + 1) * 6 < (data.summary?.total ?? 0) && (
              <button
                className="text-link"
                onClick={() => {
                  void navigate({
                    to: ".",
                    search: (prev) => ({ ...prev, livePage: page + 1 }),
                    resetScroll: false,
                  });
                }}
              >
                Older reviews
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
