import { useParams, useNavigate } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Check, Send, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/contexts/TranslationContext";

function PlanDetail() {
  const { planName } = useParams();
  const navigate = useNavigate();
  const { language, setLanguage, t } = useTranslation();
  const handleChangeLanguage = (lang: "ru" | "uz") => {
    setLanguage(lang);
  };

  const plans = {
    standard: {
      name: "Standard",
      price: "399",
      features: [
        "plan.170 recipes",
        "plan.30 healthy recipes",
        "plan.AI chat consultant",
        "plan.Ingredient search",
      ],
      color: "border-primary",
      buttonClass: "bg-primary text-primary-foreground hover:bg-primary/90",
    },
    premium: {
      name: "Healthy",
      price: "599",
      features: [
        "plan.170 recipes",
        "plan.50 premium recipes",
        "plan.30 healthy recipes",
        "plan.AI chat consultant",
        "plan.Ingredient search",
        "plan.Shopping list",
        "plan.Meal plan",
      ],
      color: "border-amber-500 ring-2 ring-amber-500/20",
      buttonClass:
        "bg-gradient-to-r from-amber-500 to-yellow-500 text-white hover:from-amber-600 hover:to-yellow-600 shadow-lg",
    },
  };

  const plan = plans[planName as keyof typeof plans];

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      {/* Plan Card */}
      <Card
        className={`w-full max-w-md mx-auto mb-6 ${plan.color} shadow-xl transition-all duration-300`}
      >
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-2xl font-serif font-bold mb-2">
            {plan.name}
          </CardTitle>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-3xl font-bold text-primary">
              ₽{plan.price}
            </span>
            <span className="text-muted-foreground">/{t("plan.period")}</span>
          </div>
        </CardHeader>

        <CardContent>
          <ul className="space-y-3">
            {plan.features.map((feature, index) => (
              <li key={index} className="flex justify-center items-start gap-3">
                <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{t(feature)}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="max-w-md mx-auto space-y-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          {t("payment.methods")}
        </h2>

        <Card className="border-2 border-blue-200 bg-blue-50 hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-blue-600 text-white px-3 py-1 rounded text-sm font-bold">
                Click
              </div>

              <span className="font-semibold text-blue-800">
                {t("payment")}
              </span>
            </div>
            <div className="text-sm text-gray-700">
              <div>
                {t("card number")}:{" "}
                <span className="font-mono">5614 6818 7182 0662</span>
              </div>
              <div>{t("name")}: ASATULLAYEV SAYIDAXMADXOJA</div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 bg-green-50 hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-green-600 text-white px-3 py-1 rounded text-sm font-bold">
                Pay me
              </div>
              <span className="font-semibold text-blue-800">
                {t("payment")}
              </span>
            </div>
            <div className="text-sm text-gray-700">
              <div>
                {t("card number")}:{" "}
                <span className="font-mono">5614 6818 7182 0662</span>
              </div>
              <div>{t("name")}: ASATULLAYEV SAYIDAXMADXOJA</div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="p-4">
            <h3 className="font-semibold text-orange-800 mb-3">
              {t("payment.instructions")}:
            </h3>
            <ol className="text-sm text-orange-700 space-y-1 list-decimal list-inside">
              <li>
                {t(
                  "Transfer 49,000 soums using one of the above payment methods"
                )}
              </li>
              <li>{t("Take a screenshot of the payment confirmation")}</li>
              <li>{t("Skrinshot Telegram: @mazzaly_support ga yuboring")}</li>
              <li>{t("1 hour within your order confirmation")}</li>
            </ol>
          </CardContent>
        </Card>
        <a
          href="https://t.me/mazzaly_support"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-base font-medium">
            <Send className="w-5 h-5 mr-2" />
            {t("Send Payment to Telegram")}
          </Button>
        </a>

        <Button
          variant="outline"
          className="w-full py-3 text-base"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          {t("Back")}
        </Button>
      </div>
    </div>
  );
}

export default PlanDetail;
