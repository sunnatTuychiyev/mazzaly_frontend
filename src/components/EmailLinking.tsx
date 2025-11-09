import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, Mail, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { sendEmailOTP, verifyEmailOTP, isTelegramMiniApp } from "@/utils/auth";
import { useTranslation } from "@/contexts/TranslationContext";

interface EmailLinkingProps {
  currentEmail?: string | null;
  onEmailLinked?: () => void;
}

const EmailLinking = ({ currentEmail, onEmailLinked }: EmailLinkingProps) => {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [step, setStep] = useState<"input" | "verify">("input");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // If email already linked, show success
  if (currentEmail && !currentEmail.startsWith("telegram_")) {
    return (
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <div>
              <p className="font-medium">Email bog'langan</p>
              <p className="text-sm text-muted-foreground">{currentEmail}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const handleSendOTP = async () => {
    if (!email || !email.includes("@")) {
      toast({
        variant: "destructive",
        title: "Xato",
        description: "To'g'ri email kiriting",
      });
      return;
    }

    setIsLoading(true);
    try {
      await sendEmailOTP(email);
      setStep("verify");
      toast({
        title: "Kod yuborildi",
        description: `${email} manziliga tasdiqlash kodi yuborildi`,
      });
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Xato",
        description: error.message || "Kod yuborishda xatolik",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length !== 6) {
      toast({
        variant: "destructive",
        title: "Xato",
        description: "6 xonali kod kiriting",
      });
      return;
    }

    setIsLoading(true);
    try {
      await verifyEmailOTP(email, otp);
      toast({
        title: "Muvaffaqiyatli",
        description: "Email muvaffaqiyatli bog'landi",
      });
      if (onEmailLinked) {
        onEmailLinked();
      }
      // Reset form
      setStep("input");
      setEmail("");
      setOtp("");
      window.location.reload(); // Reload to update user data
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Xato",
        description: error.message || "Noto'g'ri kod",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Only show in Telegram Mini App
  if (!isTelegramMiniApp()) {
    return null;
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Mail className="w-5 h-5" />
          Email bog'lash
        </CardTitle>
        <CardDescription>
          Email manzilingizni bog'lab, bildirishnomalar olishingiz mumkin
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {step === "input" ? (
          <>
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
            <Button
              onClick={handleSendOTP}
              disabled={isLoading || !email}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Yuborilmoqda...
                </>
              ) : (
                "Kod yuborish"
              )}
            </Button>
          </>
        ) : (
          <>
            <div className="text-sm text-muted-foreground">
              {email} manziliga yuborilgan kodni kiriting
            </div>
            <Input
              type="text"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              maxLength={6}
              disabled={isLoading}
              className="text-center text-2xl tracking-widest"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleVerifyOTP}
                disabled={isLoading || otp.length !== 6}
                className="flex-1"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Tekshirilmoqda...
                  </>
                ) : (
                  "Tasdiqlash"
                )}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setStep("input");
                  setOtp("");
                }}
                disabled={isLoading}
              >
                Orqaga
              </Button>
            </div>
            <Button
              variant="link"
              onClick={handleSendOTP}
              disabled={isLoading}
              className="w-full"
            >
              Kodni qayta yuborish
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default EmailLinking;


