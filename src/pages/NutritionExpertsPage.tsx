
import { experts } from "@/data/experts";
import Navbar from "@/components/Navbar";
import ExpertCard from "@/components/ExpertCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Heart, Target } from "lucide-react";
import { useTranslation } from "@/contexts/TranslationContext";
import MobileBottomNavbar from "@/components/MobileBottomNavbar";

const NutritionExpertsPage = () => {
  const { t } = useTranslation();

  return (
    // <div className="container px-4 py-8">
    //     {/* Header Section */}
    //     <div className="text-center mb-12">
    //       <div className="flex items-center justify-center gap-2 mb-4">
    //         <Heart className="h-8 w-8 text-primary" />
    //         <h1 className="text-4xl font-serif font-bold text-foreground">Mazzaly</h1>
    //       </div>
    //       <h2 className="text-3xl font-serif font-bold mb-4 text-foreground">
    //         {t('experts.title')}
    //       </h2>
    //       <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
    //         {t('experts.subtitle')}
    //       </p>
    //     </div>

    //     {/* Benefits Section */}
    //     <div className="grid md:grid-cols-3 gap-6 mb-12">
    //       <div className="text-center p-6 bg-green-50 rounded-lg">
    //         <Users className="h-12 w-12 text-primary mx-auto mb-4" />
    //         <h3 className="font-semibold mb-2">{t('experts.expertGuidance')}</h3>
    //         <p className="text-sm text-muted-foreground">
    //           {t('experts.expertGuidanceDesc')}
    //         </p>
    //       </div>
    //       <div className="text-center p-6 bg-green-50 rounded-lg">
    //         <Target className="h-12 w-12 text-primary mx-auto mb-4" />
    //         <h3 className="font-semibold mb-2">{t('experts.personalizedPlans')}</h3>
    //         <p className="text-sm text-muted-foreground">
    //           {t('experts.personalizedPlansDesc')}
    //         </p>
    //       </div>
    //       <div className="text-center p-6 bg-green-50 rounded-lg">
    //         <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
    //         <h3 className="font-semibold mb-2">{t('experts.ongoingSupport')}</h3>
    //         <p className="text-sm text-muted-foreground">
    //           {t('experts.ongoingSupportDesc')}
    //         </p>
    //       </div>
    //     </div>

    //     {/* Experts Section */}
    //     <div className="mb-8">
    //       <h3 className="text-2xl font-serif font-bold text-center mb-8">
    //         {t('experts.meetExperts')}
    //       </h3>
    //       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
    //         {experts.map((expert) => (
    //           <ExpertCard key={expert.id} expert={expert} />
    //         ))}
    //       </div>
    //     </div>

    //     {/* CTA Section */}
    //     <div className="text-center mt-12 p-8 bg-primary/5 rounded-lg">
    //       <h3 className="text-xl font-semibold mb-4">{t('experts.readyToStart')}</h3>
    //       <p className="text-muted-foreground mb-6">
    //         {t('experts.readyToStartDesc')}
    //       </p>
    //       <Button asChild size="lg">
    //         <Link to="/dashboard">
    //           {t('experts.viewDashboard')}
    //         </Link>
    //       </Button>
    //     </div>
    //   </div>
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
