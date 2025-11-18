import React, { useState } from "react";

type Props = {
  currentEmail: string | null;
};

export default function EmailLinking({ currentEmail }: Props) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // NOTE: bu endpointni backend bilan kelishib o'zgartiring
  const API_ENDPOINT = "/api/telegram/link-from-miniapp"; // example: /api/telegram/link-from-miniapp

  const handleLink = async () => {
    setError(null);
    setMessage(null);

    if (!currentEmail) {
      setError("Email topilmadi.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: currentEmail }),
        credentials: "include",
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.detail || "Serverdan xatolik qaytdi");
      } else {
        // data may contain deep_link or success message
        setMessage(data?.message || "Bog‘lash so‘rovi yuborildi. Telegramni tekshiring.");
      }
    } catch (e: any) {
      setError(e?.message || "Tarmoq xatosi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border p-4 bg-white shadow-sm">
      <p className="text-sm text-muted-foreground mb-2">
        {currentEmail ? (
          <>Sizning email: <span className="font-medium">{currentEmail}</span></>
        ) : (
          "Email topilmadi"
        )}
      </p>

      <div className="flex gap-3 items-center">
        <button
          onClick={handleLink}
          disabled={loading || !currentEmail}
          className={`px-4 py-2 rounded-lg text-white ${
            loading || !currentEmail ? "bg-gray-300" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Yuborilmoqda..." : "Telegram bilan bog‘lash"}
        </button>

        <button
          onClick={() => {
            // Mini App ichida Telegram WebApp API mavjud bo'lsa ochish uchun:
            if ((window as any).Telegram && (window as any).Telegram.WebApp) {
              try {
                (window as any).Telegram.WebApp.openLink("https://t.me/your_bot"); // optional
              } catch {
                // Telegram WebApp API mavjud emas yoki xatolik yuz berdi
              }
            }
          }}
          className="px-3 py-2 rounded-lg border text-sm"
        >
          Telegramni ochish
        </button>
      </div>

      {message && <p className="text-sm text-green-600 mt-3">{message}</p>}
      {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
      <p className="text-xs text-muted-foreground mt-2">Havola 10 daqiqa davomida amal qilishi mumkin.</p>
    </div>
  );
}
