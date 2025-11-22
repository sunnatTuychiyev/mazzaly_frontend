# Email Ulash (Email Linking) - Mini App Integratsiyasi

## ✅ Amalga Oshirilgan Funksional

### 📧 **Email Ulash Funksiyasi**

Telegram Mini App orqali kirgan foydalanuvchilar uchun email va parol ulash imkoniyati yaratildi. Bu foydalanuvchilarga ham Telegram, ham web sayt orqali bir xil akkauntga kirishga ruxsat beradi.

### 🎯 **Ishlash Prinsipi:**

1. **Foydalanuvchi profil sahifasiga kiradi** (`/profile`)
2. **Email tekshiruvi:**
   - Agar email `@telegram.local` bilan tugasa → "📧 Email ulash" tugmasi paydo bo'ladi
   - Agar `telegram_123456@mazzaly.uz` formatda bo'lsa → "📧 Email ulash" tugmasi paydo bo'ladi
   - Agar haqiqiy email ulangan bo'lsa → "✅ Email ulangan" ko'rsatiladi
3. **Email ulash jarayoni:**
   - Foydalanuvchi email va parol kiritadi
   - Backend'ga OTP yuboriladi
   - 6 raqamli kodni tasdiqlaydi
   - Muvaffaqiyatli bo'lsa, akkaunt linked bo'ladi

## 🛠️ **Texnik Implementatsiya**

### **1. Profile.tsx - Detection Logic**
```typescript
// Profile sahifasida foydalanuvchi emailini tekshirish
const [email, setEmail] = useState<string>("");

// Backend'dan foydalanuvchi ma'lumotlarini olish
useEffect(() => {
  const fetchUserProfile = async () => {
    const response = await authFetch("profile/");
    const userData = await response.json();
    setEmail(userData.email || "");
  };
  fetchUserProfile();
}, []);

// EmailLinking komponentini ko'rsatish
{isTelegramMiniApp() && (
  <div className="container px-4 py-4">
    <EmailLinking currentEmail={email} />
  </div>
)}
```

### **2. EmailLinking.tsx - Component Logic**
```typescript
// @telegram.local emaillar uchun tugma ko'rsatish
if (!currentEmail || (!currentEmail.includes("telegram_") && !currentEmail.endsWith("@telegram.local"))) {
  return null; // Hech narsa ko'rsatmaymiz
}

// Email va parol form
<Input type="email" placeholder="email@example.com" />
<Input type="password" placeholder="Parolingiz (kamida 8 ta belgi)" />

// OTP yuborish
const handleSendOTP = async () => {
  await sendEmailOTP(email, password);
  setStep("verify");
};

// OTP tasdiqlash
const handleVerifyOTP = async () => {
  await verifyEmailOTP(email, otp);
  window.location.reload();
};
```

### **3. auth.ts - API Functions**
```typescript
// Email ulash uchun OTP yuborish
export const sendEmailOTP = async (email: string, password: string) => {
  const token = getAccessToken();
  const response = await fetch(withBase("mini-app/auth/connect-email/"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify({ email, password }),
  });
  return await response.json();
};

// OTP tasdiqlash
export const verifyEmailOTP = async (email: string, otp: string) => {
  const token = getAccessToken();
  const response = await fetch(withBase("mini-app/auth/OTP/"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: token,
    },
    body: JSON.stringify({ email, otp }),
  });
  return await response.json();
};
```

## 🎨 **UI/UX Holatlar**

### **1. ✅ Haqiqiy Email Ulangan**
```jsx
<div className="flex items-center gap-3 text-green-600">
  <CheckCircle2 className="w-5 h-5" />
  <div>
    <p className="text-sm font-medium">✅ Email ulangan</p>
    <p className="text-xs text-muted-foreground">user@example.com</p>
  </div>
</div>
```

### **2. 📧 Email Ulash Kerak**
```jsx
<div className="space-y-4">
  <div className="flex items-center gap-2">
    <Mail className="w-4 h-4" />
    <p>📧 Email va parol ulang</p>
  </div>
  <Input type="email" placeholder="email@example.com" />
  <Input type="password" placeholder="Parolingiz (kamida 8 ta belgi)" />
  <Button className="bg-blue-600">📧 Email ulash</Button>
</div>
```

### **3. 🔢 OTP Tasdiqlash**
```jsx
<div className="space-y-4">
  <p className="font-medium">user@example.com</p>
  <p>Yuborilgan 6 raqamli kodni kiriting</p>
  <Input placeholder="123456" maxLength={6} />
  <Button>Tasdiqlash</Button>
</div>
```

## 🔗 **Backend API Endpointlari**

### **1. POST `/mini-app/auth/connect-email/`**
```json
// Request
{
  "email": "user@example.com",
  "password": "mypassword123"
}

// Headers
Authorization: <JWT_TOKEN>

// Response (200)
{
  "status": "otp_sent",
  "email": "user@example.com",
  "detail": "OTP sent to email"
}
```

### **2. POST `/mini-app/auth/OTP/`**
```json
// Request
{
  "email": "user@example.com",
  "otp": "123456"
}

// Headers
Authorization: <JWT_TOKEN>

// Response (200)
{
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 42,
    "email": "user@example.com",
    "telegram_id": "123456789",
    "login_method": "both",
    "is_email_verified": true
  }
}
```

## 📱 **Foydalanish Scenariylari**

### **Scenario 1: Telegram Mini App'da**
1. Foydalanuvchi Telegram botdan Mini App'ni ochadi
2. Automatic auth orqali `telegram_123@mazzaly.uz` email bilan kiradi
3. Profile sahifasiga boradi
4. "📧 Email ulash" tugmasini ko'radi
5. Email va parol kiritadi
6. OTP tasdiqlaydi
7. Endi ham Telegram, ham web orqali kira oladi

### **Scenario 2: Web Saytda**
1. Foydalanuvchi web saytga kiradi
2. Email/parol bilan login qiladi (ulangan email)
3. Profile sahifasida "✅ Email ulangan" ko'radi
4. Telegram linked bo'lsa, Telegram info ham ko'rsatiladi

## 🛡️ **Xavfsizlik va Validatsiya**

### **Frontend Validation:**
- Email format tekshiruvi (`includes("@")`)
- Parol uzunligi (kamida 8 belgi)
- OTP format (faqat 6 raqam)

### **Error Handling:**
- Network xatolari
- Invalid OTP
- Email allaqachon mavjud
- Token expired

### **UX Improvements:**
- Loading states
- Success/error toastlar
- Auto-reload after success
- "Kodni qayta yuborish" tugmasi

## 🚀 **Natija**

Foydalanuvchilar endi:
- ✅ Telegram Mini App orqali avtomatik kirishadi
- ✅ Email va parol ulashlari mumkin
- ✅ Keyin web saytga ham email/parol orqali kirishadi
- ✅ Bir akkaunt - ikkita kirish usuli
- ✅ To'liq cross-platform imkoniyat

Barcha funksiyalar tayyor va production-ready!
