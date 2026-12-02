import { Hero } from "@/components/Hero";

interface HomePageProps {
  searchParams: Promise<{ mockup?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  // Default to false; pass ?mockup=true or set showMockupFrame={true} for showcase recording mode.
  const showMockupFrame = params?.mockup === "true";

  return (
    <main>
      <Hero showMockupFrame={showMockupFrame} />
    </main>
  );
}
