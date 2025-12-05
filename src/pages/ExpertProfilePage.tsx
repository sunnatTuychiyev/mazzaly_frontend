import { useParams, useNavigate } from "react-router-dom";
import { getExpertById } from "@/data/experts";
import Navbar from "@/components/Navbar";
import { useSEO } from "@/hooks/useSEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle, Clock, Star } from "lucide-react";

const ExpertProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const expert = id ? getExpertById(id) : undefined;

  // SEO Setup
  useSEO(
    expert
      ? {
          title: `${expert.name} - ${expert.specialization}`,
          description: `Connect with ${expert.name}, a certified ${expert.specialization} with ${expert.experience} experience. Get personalized nutrition consultation from an expert.`,
          keywords: [
            expert.name,
            expert.specialization,
            "nutrition expert",
            "nutritionist",
            "consultation",
          ],
          image: expert.photo,
          url: `https://mazzaly.uz/expert/${id}`,
          canonicalUrl: `https://mazzaly.uz/expert/${id}`,
          type: "website",
          structuredData: {
            "@context": "https://schema.org",
            "@type": "Person",
            name: expert.name,
            image: expert.photo,
            jobTitle: expert.specialization,
            description: expert.fullBio,
            url: `https://mazzaly.uz/expert/${id}`,
            sameAs: ["https://mazzaly.uz"],
          },
        }
      : {
          title: "Expert Profile",
          description: "Loading expert profile...",
          url: `https://mazzaly.uz/expert/${id}`,
          noindex: true,
        }
  );

  if (!expert) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Expert not found</h1>
          <p className="mb-6">
            The expert you're looking for doesn't exist or has been removed.
          </p>
          <Button onClick={() => navigate("/nutrition-experts")}>
            Back to Experts
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container px-4 py-8">
        <Button
          variant="ghost"
          className="mb-6 flex items-center gap-2"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" /> Back to Experts
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Expert Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-48 h-48 mx-auto md:mx-0">
                    <img
                      src={expert.photo}
                      alt={expert.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <h1 className="text-3xl font-serif font-bold mb-2">
                        {expert.name}
                      </h1>
                      <p className="text-primary font-medium text-lg">
                        {expert.specialization}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {expert.experience}
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          4.9 (127 reviews)
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {expert.fullBio}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Qualifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  Qualifications & Certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {expert.qualifications.map((qualification, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>{qualification}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Services */}
            <Card>
              <CardHeader>
                <CardTitle>Services Offered</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {expert.services.map((service, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="justify-start p-2"
                    >
                      {service}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Pricing & CTA */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pricing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Initial Consultation</span>
                    <span className="font-semibold">
                      {expert.pricing.consultation}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Custom Meal Plan</span>
                    <span className="font-semibold">
                      {expert.pricing.mealPlan}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Follow-up Session</span>
                    <span className="font-semibold">
                      {expert.pricing.followUp}
                    </span>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button
                    className="w-full"
                    size="lg"
                    onClick={() =>
                      navigate(`/consultation-request/${expert.id}`)
                    }
                  >
                    Send Consultation Request
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Availability */}
            <Card>
              <CardHeader>
                <CardTitle>Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Response Time:</span>
                    <span className="text-green-600">Within 24 hours</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Next Available:</span>
                    <span>This week</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Languages:</span>
                    <span>English, Spanish</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertProfilePage;
