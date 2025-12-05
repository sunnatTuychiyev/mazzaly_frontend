import { experts } from "@/data/experts";
import Navbar from "@/components/Navbar";
import ExpertCard from "@/components/ExpertCard";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Heart, Target } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";

const NutritionExpertsPage = () => {
  const { t } = useTranslation();

  // SEO Setup
  useSEO({
    title: "Nutrition Experts & Nutritionists",
    description:
      "Connect with certified nutrition experts and nutritionists. Get personalized nutrition consultation and diet plans from professional experts.",
    keywords: [
      "nutrition experts",
      "nutritionists",
      "diet plans",
      "nutrition consultation",
      "healthy eating advice",
    ],
    image: "https://mazzaly.uz/og-image.jpg",
    url: "https://mazzaly.uz/nutrition-experts",
    canonicalUrl: "https://mazzaly.uz/nutrition-experts",
    type: "website",
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-white">
        <h1 className="text-6xl font-bold">
          <span style={{ color: "#4a8c36" }}>Coming </span>
          <span className="text-black">Soon</span>
        </h1>
      </div>
      {/* 👇 Mobil pastki navbar */}
      <MobileBottomNavbar />
    </div>
  );
};

export default NutritionExpertsPage;
