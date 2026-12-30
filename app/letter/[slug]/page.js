import { notFound } from "next/navigation";
import EnvelopeExperience from "../../components/EnvelopeExperience";

const PUBLIC_LETTER_SLUG = "winners-youth-corpers-fellowship-7f4c9a2d";
const LEGACY_LETTER_SLUG = "appreciation-7f4c9a2d";

export function generateStaticParams() {
  return [{ slug: PUBLIC_LETTER_SLUG }, { slug: LEGACY_LETTER_SLUG }];
}

export const metadata = {
  title: "You’ve received a letter | Winners Youth Corpers Fellowship",
  description: "Open your letter from Winners Youth Corpers Fellowship.",
};

export default async function PublicLetterPage({ params }) {
  const { slug } = await params;
  if (slug !== PUBLIC_LETTER_SLUG && slug !== LEGACY_LETTER_SLUG) notFound();

  return <main className="letter-app"><EnvelopeExperience publicPath={`/letter/${PUBLIC_LETTER_SLUG}`} /></main>;
}
