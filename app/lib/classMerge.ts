import { twMerge } from "tailwind-merge";

export const mergeClass = (clazzList: Parameters<typeof twMerge>) => {
  return twMerge(clazzList.filter((l) => !!l));
};
