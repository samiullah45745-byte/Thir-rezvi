import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "appTitle": "Allah Ki Raza Ke Jobs",
      "home": "Home",
      "categories": "Categories",
      "postJob": "Post a Job",
      "restaurantAds": "Restaurant Ads",
      "contact": "Contact",
      "languageSwitch": "UR",
      "owner": "Hotel/Restaurant Owner",
      "chef": "Chef",
      "waiter": "Waiter",
      "supervisor": "Supervisor",
      "dishwasher": "Dishwasher",
      "sweeper": "Sweeper / Helper",
      "securityguard": "Security Guard",
      "gro": "GRO (Guest Relation Officer)",
      "driver": "Driver",
      "allJobs": "All Jobs",
      "jobTitle": "Job Title",
      "location": "Location",
      "salary": "Salary",
      "contactWhatsApp": "Contact on WhatsApp",
      "joinWhatsAppGroup": "Join WhatsApp Group",
      "revealNumber": "Reveal Number",
      "enterSpecialCode": "Enter special code to view number",
      "codePlaceholder": "e.g., A1B2C",
      "submit": "Submit",
      "notificationsOn": "Turn On Notifications",
      "adminDashboard": "Admin Dashboard",
      "pendingJobs": "Pending Jobs",
      "approved": "Approved",
      "rejected": "Rejected",
      "approve": "Approve",
      "reject": "Reject",
      "generateLink": "Generate Reveal Link",
      "searchPlaceholder": "Search city or location...",
      "filterCategory": "All Categories",
      "form": {
        "name": "Your Name",
        "category": "Job Category",
        "title": "Job Title / Description",
        "location": "City / Location",
        "salary": "Salary (Optional)",
        "phone": "Phone Number (Will be hidden)",
        "whatsappGroup": "WhatsApp Group Link (Optional)",
        "privacy": "Privacy",
        "public": "Public (Visible to all)",
        "private": "Private (Requires special link)",
        "submitJob": "Post Job"
      },
      "successPost": "Job posted successfully and is pending admin approval."
    }
  },
  ur: {
    translation: {
      "appTitle": "اللہ کی رضا کے جابز",
      "home": "ہوم",
      "categories": "کیٹیگریز",
      "postJob": "نوکری پوسٹ کریں",
      "restaurantAds": "ریسٹورنٹ اشتہارات",
      "contact": "رابطہ",
      "languageSwitch": "EN",
      "owner": "ہوٹل / ریسٹورنٹ مالک",
      "chef": "شیف (باورچی)",
      "waiter": "ویٹر",
      "supervisor": "سپر وائزر",
      "dishwasher": "برتن دھونے والا",
      "sweeper": "سوئپر / ہیلپر",
      "securityguard": "سیکیورٹی گارڈ",
      "gro": "جی آر او (GRO)",
      "driver": "ڈرائیور",
      "allJobs": "تمام نوکریاں",
      "jobTitle": "نوکری کی تفصیل",
      "location": "شہر / لوکیشن",
      "salary": "تنخواہ",
      "contactWhatsApp": "واٹس ایپ پر رابطہ کریں",
      "joinWhatsAppGroup": "واٹس ایپ گروپ جوائن کریں",
      "revealNumber": "نمبر دیکھیں",
      "enterSpecialCode": "نمبر دیکھنے کے لئے خاص کوڈ درج کریں",
      "codePlaceholder": "مثلاً: A1B2C",
      "submit": "جمع کریں",
      "notificationsOn": "نوٹیفیکیشن آن کریں",
      "adminDashboard": "ایڈمن ڈیش بورڈ",
      "pendingJobs": "زیر التواء نوکریاں",
      "approved": "منظور شدہ",
      "rejected": "مسترد",
      "approve": "منظور کریں",
      "reject": "مسترد کریں",
      "generateLink": "ریویل لنک بنائیں",
      "searchPlaceholder": "شہر یا لوکیشن تلاش کریں...",
      "filterCategory": "تمام کیٹیگریز",
      "form": {
        "name": "آپ کا نام",
        "category": "نوکری کی کیٹیگری",
        "title": "نوکری کا عنوان / تفصیل",
        "location": "شہر / لوکیشن",
        "salary": "تنخواہ (اختیاری)",
        "phone": "فون نمبر (یہ چھپا رہے گا)",
        "whatsappGroup": "واٹس ایپ گروپ لنک (اختیاری)",
        "privacy": "پرائیویسی",
        "public": "عوام کے لئے",
        "private": "پرائیویٹ (خاص لنک کے ذریعے)",
        "submitJob": "نوکری پوسٹ کریں"
      },
      "successPost": "آپ کی نوکری کامیابی سے پوسٹ ہو گئی ہے اور ایڈمن کی منظوری کی منتظر ہے۔"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "ur", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
