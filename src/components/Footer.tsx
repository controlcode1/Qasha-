"use client";

import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export default function Footer() {
    const { lang } = useLanguage();

    return (
        <footer className="bg-brown text-white mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 md:py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {/* About Section */}
                    <div className="text-center sm:text-right">
                        <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-gold">
                            {lang === "en" ? "About Qasha Coffee" : "عن قهوة قشه"}
                        </h3>
                        <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                            {lang === "en"
                                ? "Experience the authentic taste of tradition. We serve premium coffee beans sourced from the best regions and provide top-notch brewing equipment."
                                : "جرب المذاق الأصيل للتقاليد. نقدم حبوب قهوة فاخرة من أفضل المناطق ومعدات تحضير عالية الجودة."}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="text-center sm:text-right">
                        <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-gold">
                            {lang === "en" ? "Quick Links" : "روابط سريعة"}
                        </h3>
                        <ul className="space-y-2 text-sm sm:text-base">
                            <li>
                                <Link href="/" className="text-gray-300 hover:text-gold transition">
                                    {lang === "en" ? "Home" : "الرئيسية"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-gray-300 hover:text-gold transition">
                                    {lang === "en" ? "Products" : "المنتجات"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/cart" className="text-gray-300 hover:text-gold transition">
                                    {lang === "en" ? "Cart" : "العلاگه"}
                                </Link>
                            </li>
                            <li>
                                <Link href="/admin" className="text-gray-300 hover:text-gold transition">
                                    {lang === "en" ? "Admin" : "الإدارة"}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="text-center sm:text-right">
                        <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 text-gold">
                            {lang === "en" ? "Contact Us" : "اتصل بنا"}
                        </h3>
                        <div className="space-y-3 text-gray-300 text-sm sm:text-base">
                            <p className="flex items-center gap-2">
                                <span>📞</span>
                                <span dir="ltr">+964 780 000 0000</span>
                            </p>
                            <p className="flex items-center gap-2">
                                <span>📧</span>
                                <span>hello@qashacoffee.com</span>
                            </p>
                            <p className="flex items-center gap-2">
                                <span>📍</span>
                                <span>{lang === "en" ? "Baghdad, Iraq" : "بغداد، العراق"}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-gray-400">
                    <p className="text-sm sm:text-base">
                        {lang === "en"
                            ? "© 2026 Qasha Coffee. All rights reserved."
                            : "© 2026 قهوة قشه. جميع الحقوق محفوظة."}
                    </p>
                    <p className="mt-2 text-sm">
                        {lang === "en"
                            ? "Brewed with ❤️ in Baghdad"
                            : "حُضرت بـ ❤️ في بغداد"}
                    </p>
                </div>
            </div>
        </footer>
    );
}
