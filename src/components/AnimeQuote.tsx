import { PERSONAL_INFO as me } from "../data/portfolioData";
export function AnimeQuote() {
  return (
    <blockquote>
      “{me.quote.text}” <cite>— {me.quote.author}</cite>
    </blockquote>
  );
}
