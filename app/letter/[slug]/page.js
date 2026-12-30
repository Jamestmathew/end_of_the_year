import { notFound } from "next/navigation";
import EnvelopeExperience from "../../components/EnvelopeExperience";

const PUBLIC_LETTER_SLUG = "appreciation-7f4c9a2d";

export function generateStaticParams() {
  return [{ slug: PUBLIC_LETTER_SLUG }];
}

export const metadata = {
  title: "You’ve received a letter | JetIntel Letters",
  description: "Open your letter from JetIntel Letters.",
};

export default async function PublicLetterPage({ params }) {
  const { slug } = await params;
  if (slug !== PUBLIC_LETTER_SLUG) notFound();

  return <main className="letter-app"><EnvelopeExperience publicPath={`/letter/${slug}`} /></main>;
}
