import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/router";
import { Button } from "../components/primative/Button";

export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const router = useRouter();

  // Await the params promise
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => router.push("/")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Recipes
        </Button>

        <div className="mx-auto max-w-4xl">
          <div className="rounded-lg border bg-card p-8 text-center">
            <h1 className="mb-4 text-3xl font-bold">Recipe Detail Page</h1>
            <p className="text-muted-foreground">Recipe ID: {slug}</p>
            <p className="mt-4 text-muted-foreground">
              This is a placeholder for the recipe detail page. The full recipe
              view with ingredients, steps, and remix tree will be implemented
              next.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
