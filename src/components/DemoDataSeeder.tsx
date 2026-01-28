"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const DEMO_PRODUCTS = [
  // Coffee Beans
  {
    name_ar: "خلطة قشه الخاصة",
    name_en: "Qasha Signature Blend",
    description_ar: "مزيج غني من حبوب الأرابيكا المحمصة بعناية لطعم متوازن ومثالي للإسبريسو.",
    description_en: "A rich blend of carefully roasted Arabica beans for a balanced taste perfect for espresso.",
    price: 25000,
    section: "beans",
    image_url: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800"
  },
  {
    name_ar: "قهوة كولومبية أحادية المصدر",
    name_en: "Single Origin Colombian",
    description_ar: "حبوب قهوة كولومبية فاخرة تتميز بإيحاءات الفاكهة والشيكولاتة.",
    description_en: "Premium Colombian coffee beans featuring fruity and chocolate notes.",
    price: 30000,
    section: "beans",
    image_url: "https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?auto=format&fit=crop&q=80&w=800"
  },
  {
    name_ar: "إسبريسو غامق التحميص",
    name_en: "Dark Roast Espresso",
    description_ar: "لعشاق القهوة القوية، تحميص غامق يعطي قواماً كثيفاً وطعماً جريئاً.",
    description_en: "For strong coffee lovers, a dark roast delivering a heavy body and bold taste.",
    price: 28000,
    section: "roasted",
    image_url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800"
  },
  
  // Equipment
  {
    name_ar: "أداة V60 للتقطير",
    name_en: "V60 Dripper Ceramic",
    description_ar: "قمع تقطير سيراميك فاخر لاستخلاص نكهات القهوة الصافية.",
    description_en: "Premium ceramic dripper for extracting pure coffee flavors.",
    price: 45000,
    section: "equipment",
    image_url: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  {
    name_ar: "مطحنة قهوة يدوية",
    name_en: "Manual Coffee Grinder",
    description_ar: "مطحنة يدوية دقيقة للحصول على طحنة طازجة في أي مكان.",
    description_en: "Precision manual grinder for fresh grounds anywhere.",
    price: 65000,
    section: "equipment",
    image_url: "https://images.unsplash.com/photo-1495881674446-33314d7fb917?auto=format&fit=crop&q=80&w=800"
  },
  {
    name_ar: "ميزان قهوة رقمي",
    name_en: "Digital Coffee Scale",
    description_ar: "ميزان دقيق مع مؤقت لتحضير القهوة المختصة بدقة عالية.",
    description_en: "Precision scale with timer for brewing specialty coffee accurately.",
    price: 35000,
    section: "equipment",
    image_url: "https://images.unsplash.com/photo-1517080800346-a3610542385e?auto=format&fit=crop&q=80&w=800"
  },

  // Pastries
  {
    name_ar: "كيكة الجزر",
    name_en: "Carrot Cake Slice",
    description_ar: "شريحة كيكة جزر هشة مع كريمة الجبن الغنية.",
    description_en: "Moist carrot cake slice with rich cream cheese frosting.",
    price: 6000,
    section: "pastries",
    image_url: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&q=80&w=800"
  },
  {
    name_ar: "كرواسون بالزبدة",
    name_en: "Butter Croissant",
    description_ar: "كرواسون فرنسي كلاسيكي مخبوز طازجاً.",
    description_en: "Classic French croissant baked fresh daily.",
    price: 4000,
    section: "pastries",
    image_url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800"
  },

  // Gifts
  {
    name_ar: "صندوق هدية القهوة المختصة",
    name_en: "Specialty Coffee Gift Box",
    description_ar: "يحتوي على كيس بن ومج ومجموعة تحضير.",
    description_en: "Contains coffee bag, mug, and brewing kit.",
    price: 85000,
    section: "gifts",
    image_url: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=800"
  }
];

export default function DemoDataSeeder() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const seedData = async () => {
    setLoading(true);
    setMessage("");
    try {
      const { error } = await supabase.from('products').insert(DEMO_PRODUCTS);
      if (error) throw error;
      setMessage("✅ تم إضافة المنتجات التجريبية بنجاح! | Data seeded successfully!");
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      setMessage(`❌ Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 my-8">
      <h3 className="text-lg font-bold text-brown mb-2">Demo Data</h3>
      <p className="text-gray-600 mb-4 text-sm">Add 9 example coffee products to the database.</p>
      
      <button
        onClick={seedData}
        disabled={loading}
        className="px-4 py-2 bg-olive text-white rounded-lg hover:opacity-90 transition disabled:opacity-50"
      >
        {loading ? "Adding..." : "Seed Coffee Products 📦"}
      </button>

      {message && (
        <p className={`mt-3 text-sm font-medium ${message.includes('Error') ? 'text-red-600' : 'text-green-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
}
