import { useQuery } from "@tanstack/react-query";
import { getAllRecipes } from "@/data/recipes";

export const useRecipes = () => {
  return useQuery({
    queryKey: ["recipes"],
    queryFn: getAllRecipes,
    staleTime: 1000 * 60 * 10,
  });
};

