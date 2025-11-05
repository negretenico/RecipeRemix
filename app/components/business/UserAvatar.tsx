import { AvatarFallback, Avatar, AvatarImage } from "../primative/Avatar";

interface UserAvatarProps {
  src: string;
  alt: string;
  fallback: string;
}
export const UserAvatar = ({ src, alt, fallback }: UserAvatarProps) => {
  return (
    <Avatar className="h-6 w-6">
      <AvatarImage src={src} alt={alt} />
      <AvatarFallback>{fallback}</AvatarFallback>
    </Avatar>
  );
};
