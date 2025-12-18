import React from "react";

/**
 * 表示専用LP（ロジック禁止）
 * - props.contentJson は lp_content.json のパース済みオブジェクトを想定
 * - Next.jsなら getStaticProps / server actions で読み込んで渡す
 */
export default function LP({ contentJson }) {
  const c = contentJson?.content ?? {};
  const body = c.body ?? {};
  const faq = Array.isArray(c.faq) ? c.faq : [];

  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "24px 16px 48px", fontFamily: "system-ui", lineHeight: 1.6 }}>
      <header style={{ padding: "24px 0 8px", borderBottom: "1px solid #eee" }}>
        <h1 style={{ fontSize: 28, margin: "0 0 8px" }}>{c.headline}</h1>
        <p style={{ color: "#444", margin: "0 0 16px" }}>{c.subcopy}</p>
        <a
          href={contentJson?.lp?.cta_url ?? "#"}
          style={{ display: "inline-block", padding: "12px 16px", border: "1px solid #111", borderRadius: 10, textDecoration: "none", color: "#111" }}
        >
          {c.cta_text ?? "申し込む"}
        </a>
      </header>

      <section style={{ padding: "18px 0", borderBottom: "1px solid #f2f2f2" }}>
        <p>{body.lead}</p>
        {Array.isArray(body.bullets) && body.bullets.length > 0 && (
          <ul>
            {body.bullets.map((b, i) => <li key={i}>{b}</li>)}
          </ul>
        )}
      </section>

      {Array.isArray(body.sections) && body.sections.map((s, i) => (
        <section key={i} style={{ padding: "18px 0", borderBottom: "1px solid #f2f2f2" }}>
          <h2 style={{ fontSize: 18, margin: "0 0 8px" }}>{s.title}</h2>
          <p>{s.text}</p>
        </section>
      ))}

      <section style={{ padding: "18px 0", borderBottom: "1px solid #f2f2f2" }}>
        <h2 style={{ fontSize: 18, margin: "0 0 8px" }}>よくあるご質問</h2>
        {faq.length === 0 ? (
          <p>準備中です。</p>
        ) : (
          faq.map((item, i) => (
            <details key={i} style={{ padding: "10px 0", borderBottom: "1px dashed #eee" }}>
              <summary style={{ cursor: "pointer", fontWeight: 600 }}>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))
        )}
      </section>

      <footer style={{ paddingTop: 18, color: "#666", fontSize: 14 }}>
        {c.microcopy?.trust_note && <p>{c.microcopy.trust_note}</p>}
        {c.microcopy?.footer_note && <p>{c.microcopy.footer_note}</p>}
      </footer>
    </main>
  );
}