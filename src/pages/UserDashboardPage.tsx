
import { useState } from "react";
import { mockConsultationRequests, mockMealPlans } from "@/data/experts";
import Navbar from "@/components/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Calendar, Clock, CheckCircle, AlertCircle, User, FileText, Plus } from "lucide-react";
import { Link } from "react-router-dom";

const UserDashboardPage = () => {
  const [consultationRequests] = useState(mockConsultationRequests);
  const [mealPlans] = useState(mockMealPlans);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case "In Progress":
        return <Clock className="h-4 w-4 text-blue-600" />;
      case "Pending":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default:
        return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="container px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold mb-2">My Nutrition Dashboard</h1>
          <p className="text-muted-foreground">
            Track your consultation requests and manage your personalized meal plans
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Active Consultations</p>
                  <p className="text-2xl font-bold">
                    {consultationRequests.filter(req => req.status === "In Progress").length}
                  </p>
                </div>
                <User className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Active Meal Plans</p>
                  <p className="text-2xl font-bold">
                    {mealPlans.filter(plan => plan.status === "Active").length}
                  </p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <Button asChild className="w-full">
                <Link to="/nutrition-experts">
                  <Plus className="h-4 w-4 mr-2" />
                  New Consultation
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="requests" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="requests">My Consultation Requests</TabsTrigger>
            <TabsTrigger value="plans">My Meal Plans</TabsTrigger>
          </TabsList>

          <TabsContent value="requests" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Consultation Requests</h2>
              <Button asChild variant="outline" size="sm">
                <Link to="/nutrition-experts">Request New Consultation</Link>
              </Button>
            </div>

            {consultationRequests.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No consultation requests yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Start your nutrition journey by requesting a consultation with one of our experts.
                  </p>
                  <Button asChild>
                    <Link to="/nutrition-experts">Browse Experts</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {consultationRequests.map((request) => (
                  <Card key={request.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            {getStatusIcon(request.status)}
                            <h3 className="font-semibold">Consultation with {request.expertName}</h3>
                            <Badge className={getStatusColor(request.status)}>
                              {request.status}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            <p>Goal: {request.goal}</p>
                            <p>Submitted: {new Date(request.submittedAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="plans" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">My Meal Plans</h2>
            </div>

            {mealPlans.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">No meal plans yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Your personalized meal plans will appear here once created by your nutrition expert.
                  </p>
                  <Button asChild>
                    <Link to="/nutrition-experts">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {mealPlans.map((plan) => (
                  <Card key={plan.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <FileText className="h-5 w-5 text-primary" />
                            <h3 className="font-semibold">{plan.title}</h3>
                            <Badge className={getStatusColor(plan.status)}>
                              {plan.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{plan.description}</p>
                          <div className="text-sm text-muted-foreground">
                            <p>Created by: {plan.expertName}</p>
                            <p>Duration: {plan.duration}</p>
                            <p>Created: {new Date(plan.createdAt).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default UserDashboardPage;
