import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { sendEmailOTP, verifyEmailOTP } from "@/utils/auth";
import { Loader2, Mail, CheckCircle2 } from "lucide-react";

interface EmailLinkingProps {
  currentEmail: string | null;
}

const EmailLinking = ({ currentEmail }: EmailLinkingProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"input" | "verify">("input");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  // Agar allaqachon haqiqiy email ulangan bo'lsa
  if (currentEmail && !currentEmail.includes("telegram_") && !currentEmail.endsWith("@telegram.local")) {
    return (
      <Card className="shadow-sm border border-green-500 rounded-2xl">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 text-green-600">
            <CheckCircle2 className="w-5 h-5" />
            <div>
              <p className="text-sm font-medium">✅ Email ulangan</p>
              <p className="text-xs text-muted-foreground">{currentEmail}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Agar @telegram.local email bo'lmasa, "Email ulash" tugmasini ko'rsatmaymiz
  if (!currentEmail || (!currentEmail.includes("telegram_") && !currentEmail.endsWith("@telegram.local"))) {
    return null; // Hech narsa ko'rsatmaymiz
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

    if (!password || password.length < 8) {
      toast({
        variant: "destructive",
        title: "Xato",
        description: "Parol kamida 8 ta belgidan iborat bo'lishi kerak",
      });
      return;
    }

    setIsLoading(true);
    try {
      await sendEmailOTP(email, password);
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
    if (!otp || otp.length !== 6) {
      toast({
        variant: "destructive",
        title: "Xato",
        description: "6 raqamli kodni kiriting",
      });
      return;
    }

    setIsLoading(true);
    try {
      await verifyEmailOTP(email, otp);
      toast({
        title: "Muvaffaqiyatli!",
        description: "Email manzili ulandi",
      });
      // Reload to update UI
      window.location.reload();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Xato",
        description: error.message || "Tasdiqlashda xatolik",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-sm border border-gray-200 rounded-2xl">
      <CardContent className="pt-6">
        {step === "input" ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <Mail className="w-4 h-4" />
              <p>📧 Email va parol ulang</p>
            </div>
            <div className="space-y-3">
              <Input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="rounded-xl"
              />
              <Input
                type="password"
                placeholder="Parolingiz (kamida 8 ta belgi)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="rounded-xl"
                minLength={8}
              />
            </div>
            <Button
              onClick={handleSendOTP}
              disabled={isLoading}
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-700"
            >
              {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              📧 Email ulash
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Keyin web saytga ham shu email/parol orqali kira olasiz
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground mb-3">
              <p className="font-medium mb-1">{email}</p>
              <p>Yuborilgan 6 raqamli kodni kiriting</p>
            </div>
            <Input
              type="text"
              placeholder="123456"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              disabled={isLoading}
              maxLength={6}
              className="rounded-xl text-center text-lg tracking-wider"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleVerifyOTP}
                disabled={isLoading}
                className="flex-1 rounded-xl"
              >
                {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Tasdiqlash
              </Button>
              <Button
                onClick={() => setStep("input")}
                variant="outline"
                disabled={isLoading}
                className="rounded-xl"
              >
                Orqaga
              </Button>
            </div>
            <Button
              onClick={handleSendOTP}
              variant="ghost"
              size="sm"
              disabled={isLoading}
              className="w-full text-xs"
            >
              Kodni qayta yuborish
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default EmailLinking;