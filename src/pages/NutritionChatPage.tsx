import Navbar from "@/components/Navbar";
import { useTranslation } from "@/contexts/TranslationContext";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";

const NutritionExpertsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="flex items-center justify-center min-h-screen bg-white">
        <h1 className="text-6xl font-bold">
          <span style={{ color: "#4a8c36" }}>Coming Soon</span>
          <span className="text-black">...</span>
        </h1>
      </div>
      {/* Mobil pastki navbar */}
      <MobileBottomNavbar />
    </div>
  );
};

export default NutritionExpertsPage;
