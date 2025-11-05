"use client";
import { GitFork, Clock, ChefHat } from "lucide-react";
import { UserAvatar } from "./UserAvatar";
import { Badge } from "../primative/Badge";
import { Card } from "../primative/Card";
import { useRouter } from "next/navigation";
interface RecipeCardProps {
  id: string | number;
  title: string;
  author: string;
  authorAvatar: string;
  image: string;
  forkCount: number;
  prepTime: number;
  cookTime: number;
  forkedFrom: string | null;
}

export const RecipeCard = ({
  id,
  title,
  author,
  authorAvatar,
  image,
  forkCount,
  prepTime,
  cookTime,
  forkedFrom,
}: RecipeCardProps) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/recipe/${id}`);
  };

  return (
    <Card
      className="group cursor-pointer overflow-hidden border-0 shadow-md transition-all hover:shadow-lg"
      onClick={handleClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {forkedFrom && (
          <Badge className="absolute left-3 top-3 bg-secondary">
            <GitFork className="mr-1 h-3 w-3" />
            Remix
          </Badge>
        )}
      </div>
      <div className="p-4">
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold transition-colors group-hover:text-primary">
          {title}
        </h3>

        {forkedFrom && (
          <p className="mb-2 text-xs text-muted-foreground">
            Based on: <span className="font-medium">{forkedFrom}</span>
          </p>
        )}

        <div className="mb-3 flex items-center gap-2">
          <UserAvatar src={authorAvatar} alt={author} fallback={author[0]} />
          <span className="text-sm text-muted-foreground">{author}</span>
        </div>

        <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {prepTime + cookTime}m
          </div>
          <div className="flex items-center gap-1">
            <ChefHat className="h-3 w-3" />
            {prepTime}m prep
          </div>
          <div className="flex items-center gap-1 font-medium text-primary">
            <GitFork className="h-3 w-3" />
            {forkCount}
          </div>
        </div>
      </div>
    </Card>
  );
};
