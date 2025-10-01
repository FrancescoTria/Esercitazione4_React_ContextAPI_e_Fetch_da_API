import { useMemo, useState } from "react";
import { useProducts } from "../components/ProductsContext";

export default function Merch() {
  const { products, loading, error, refetch } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const categories = useMemo(() => {
    const set = new Set<string>(products.map((p) => p.category));
    return ["all", ...Array.from(set).sort()];
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchTitle = q.length === 0 || p.title.toLowerCase().includes(q);
      const matchCat = category === "all" || p.category === category;
      return matchTitle && matchCat;
    });
  }, [products, query, category]);

  if (loading) {
    return <div style={{ padding: 16, color: "#fff" }}>Loading products…</div>;
  }

  if (error) {
    return (
      <div style={{ padding: 16, color: "#fff" }}>
        <p>Errore: {error}</p>
        <button className="btn btn--cta" onClick={refetch}>
          Riprova
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, color: "#fff" }}>
      <h2 style={{ marginTop: 0 }}>Merch</h2>

      <div style={{ display: "flex", gap: 12, margin: "12px 0 20px" }}>
        <input
          type="text"
          placeholder="Cerca per titolo…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ padding: 8, minWidth: 240 }}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ padding: 8 }}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: 16,
        }}
      >
        {filtered.map((p) => (
          <li
            key={p.id}
            style={{
              border: "1px solid #444",
              borderRadius: 8,
              padding: 12,
              background: "#222",
            }}
          >
            <img
              src={p.image}
              alt={p.title}
              style={{
                width: "100%",
                height: 160,
                objectFit: "contain",
                background: "#111",
                borderRadius: 6,
              }}
            />
            <h4 style={{ margin: "8px 0 4px" }}>{p.title}</h4>
            <div style={{ opacity: 0.8, fontSize: 12 }}>{p.category}</div>
            <div style={{ marginTop: 8, fontWeight: 700 }}>
              $ {p.price.toFixed(2)}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
