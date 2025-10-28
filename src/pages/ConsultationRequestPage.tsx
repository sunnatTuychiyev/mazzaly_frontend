
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { getExpertById } from "@/data/experts";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ConsultationFormData {
  name: string;
  age: number;
  height: string;
  weight: string;
  goal: string;
  lifestyle: string;
  allergies: string;
  contactMethod: string;
  additionalInfo: string;
}

const ConsultationRequestPage = () => {
  const { expertId } = useParams<{ expertId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const expert = expertId ? getExpertById(expertId) : undefined;
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<ConsultationFormData>();

  if (!expert) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="container px-4 py-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Expert not found</h1>
          <p className="mb-6">The expert you're looking for doesn't exist.</p>
          <Button onClick={() => navigate("/nutrition-experts")}>Back to Experts</Button>
        </div>
      </div>
    );
  }

  const onSubmit = async (data: ConsultationFormData) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Request Sent Successfully!",
      description: `Your consultation request has been sent to ${expert.name}. You'll receive a response within 24 hours.`,
    });
    
    setIsSubmitting(false);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container px-4 py-8 max-w-4xl mx-auto">
        <Button 
          variant="ghost" 
          className="mb-6 flex items-center gap-2"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Consultation Request</CardTitle>
                <p className="text-muted-foreground">
                  Fill out this form to request a consultation with {expert.name}
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        {...register("name", { required: "Name is required" })}
                        placeholder="Enter your full name"
                      />
                      {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="age">Age *</Label>
                      <Input
                        id="age"
                        type="number"
                        {...register("age", { required: "Age is required", min: 1, max: 120 })}
                        placeholder="Your age"
                      />
                      {errors.age && <p className="text-sm text-red-600 mt-1">{errors.age.message}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="height">Height *</Label>
                      <Input
                        id="height"
                        {...register("height", { required: "Height is required" })}
                        placeholder="e.g., 5'8&quot; or 173 cm"
                      />
                      {errors.height && <p className="text-sm text-red-600 mt-1">{errors.height.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="weight">Weight *</Label>
                      <Input
                        id="weight"
                        {...register("weight", { required: "Weight is required" })}
                        placeholder="e.g., 150 lbs or 68 kg"
                      />
                      {errors.weight && <p className="text-sm text-red-600 mt-1">{errors.weight.message}</p>}
                    </div>
                  </div>

                  <div>
                    <Label>Primary Goal *</Label>
                    <Select onValueChange={(value) => setValue("goal", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your primary goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="lose-weight">Lose Weight</SelectItem>
                        <SelectItem value="gain-muscle">Gain Muscle</SelectItem>
                        <SelectItem value="maintain-weight">Maintain Weight</SelectItem>
                        <SelectItem value="improve-health">Improve Overall Health</SelectItem>
                        <SelectItem value="manage-condition">Manage Medical Condition</SelectItem>
                        <SelectItem value="sports-performance">Sports Performance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Lifestyle *</Label>
                    <Select onValueChange={(value) => setValue("lifestyle", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your activity level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sedentary">Sedentary (little to no exercise)</SelectItem>
                        <SelectItem value="lightly-active">Lightly Active (light exercise 1-3 days/week)</SelectItem>
                        <SelectItem value="moderately-active">Moderately Active (moderate exercise 3-5 days/week)</SelectItem>
                        <SelectItem value="very-active">Very Active (hard exercise 6-7 days/week)</SelectItem>
                        <SelectItem value="extremely-active">Extremely Active (very hard exercise, physical job)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="allergies">Allergies & Dietary Restrictions</Label>
                    <Textarea
                      id="allergies"
                      {...register("allergies")}
                      placeholder="List any food allergies or dietary restrictions (e.g., nuts, dairy, vegetarian, etc.)"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label>Preferred Contact Method *</Label>
                    <Select onValueChange={(value) => setValue("contactMethod", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="How would you like to be contacted?" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone Call</SelectItem>
                        <SelectItem value="video">Video Call</SelectItem>
                        <SelectItem value="text">Text Message</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="additionalInfo">Additional Information</Label>
                    <Textarea
                      id="additionalInfo"
                      {...register("additionalInfo")}
                      placeholder="Any additional information you'd like to share about your health, goals, or preferences..."
                      rows={4}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      "Sending Request..."
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Consultation Request
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Expert</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <img
                    src={expert.photo}
                    alt={expert.name}
                    className="w-24 h-24 object-cover rounded-full mx-auto"
                  />
                  <div>
                    <h3 className="font-semibold">{expert.name}</h3>
                    <p className="text-sm text-primary">{expert.specialization}</p>
                    <p className="text-xs text-muted-foreground mt-1">{expert.experience}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What to Expect</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <strong>Response Time:</strong> Within 24 hours
                </div>
                <div>
                  <strong>Initial Consultation:</strong> {expert.pricing.consultation}
                </div>
                <div>
                  <strong>Next Steps:</strong> Personalized meal plan and ongoing support
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationRequestPage;
