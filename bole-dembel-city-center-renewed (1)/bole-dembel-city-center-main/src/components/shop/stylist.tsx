import { useState } from "react";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { curate, money, type Product } from "@/lib/catalog";
export function Stylist({ currency, onAdd }: { currency: string; onAdd: (p: Product[]) => void }) {
  const [occasion, setOccasion] = useState("Traditional Ethiopian Wedding");
  const [custom, setCustom] = useState("");
  const [budget, setBudget] = useState("");
  const [color, setColor] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Product[] | null>(null);
  async function recommend() {
    setBusy(true);
    setResult(null);
    await new Promise((resolve) => setTimeout(resolve, 950));
    setResult(curate(custom || occasion, Number(budget), color));
    setBusy(false);
  }
  return (
    <section id="stylist" className="stylist section-wrap">
      <div className="stylist-intro">
        <div className="eyebrow">
          <Sparkles size={15} /> YOUR PERSONAL CEREMONY CONCIERGE
        </div>
        <h2>
          A moment to remember.
          <br />
          <em>A look that belongs to you.</em>
        </h2>
        <p>
          From your Melse to life’s little celebrations, discover jewelry that tells your story. Let
          our ceremony stylist find your perfect pairing.
        </p>
        <span className="small-note">Thoughtfully matched to your occasion, outfit & budget.</span>
      </div>
      <div className="stylist-form">
        <div className="form-title">
          <Sparkles size={19} />
          <span>Find your signature look</span>
          <span className="little-tag">CEREMONY STYLIST</span>
        </div>
        <label htmlFor="ceremony-occasion">Your occasion</label>
        <Select value={occasion} onValueChange={setOccasion}>
          <SelectTrigger id="ceremony-occasion" aria-label="Your occasion">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[
              "Traditional Ethiopian Wedding",
              "Melse Celebration",
              "Engagement",
              "Graduation",
              "Timkat / Holiday",
              "Gala Dinner",
              "Everyday Luxury",
            ].map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <input
          aria-label="Another occasion"
          placeholder="Or tell us about another occasion…"
          value={custom}
          onChange={(e) => setCustom(e.target.value)}
        />
        <div className="form-row">
          <div>
            <label htmlFor="budget">
              Budget in ETB <span>(optional)</span>
            </label>
            <input
              id="budget"
              type="number"
              min="0"
              placeholder="e.g. 100,000"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="color">
              Outfit color <span>(optional)</span>
            </label>
            <input
              id="color"
              placeholder="e.g. ivory, green"
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
          </div>
        </div>
        <button
          className="gold-button"
          disabled={busy}
          onClick={() => {
            void recommend();
          }}
        >
          <Sparkles size={16} />
          {busy ? "Curating your look…" : "Curate My Look"}
          <ArrowRight size={17} />
        </button>
        <p className="form-footnote">
          A little inspiration, made just for you. No account needed.
          <br />
          Catalog-based recommendations, not a live AI service.
        </p>
        {result && (
          <div className="stylist-result" aria-live="polite">
            {result.length === 0 ? (
              <p>No three-piece look fits this budget. Try a budget of at least 66,000 ETB.</p>
            ) : (
              <>
                <h3>Your curated ceremony look</h3>
                {result.map((p) => (
                  <div key={p.id} className="result-item">
                    <Check size={15} />
                    <div>
                      <strong>{p.name}</strong>
                      <p>
                        {p.tags.some((t) =>
                          (custom || occasion).toLowerCase().includes(t.toLowerCase()),
                        )
                          ? `A heritage-inspired choice for your ${custom || occasion}.`
                          : `Adds a ${p.material.toLowerCase()} finishing touch to your look${color ? ` in ${color}` : ""}.`}
                      </p>
                    </div>
                  </div>
                ))}
                <button className="dark-button" onClick={() => onAdd(result)}>
                  Add Complete Look to Bag ·{" "}
                  {money(
                    result.reduce((s, p) => s + p.price, 0),
                    currency,
                  )}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
