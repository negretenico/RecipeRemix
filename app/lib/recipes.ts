import { isMockEnabled } from "./isLocalEnabled";
import data from "./mock/data.json";
export const getRecieps = () => {
  return isMockEnabled() ? data : [];
};
export const getSingleRecipe = (id: number) => {
  return isMockEnabled() ? getRecieps().find((_id) => id === _id) : {};
};
