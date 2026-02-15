"use client";

import { supabase } from "@/lib/supabase";
import { useLanguage } from "@/context/LanguageContext";
import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

// Force dynamic rendering to prevent build-time errors
export const dynamic = 'force-dynamic';

import DemoDataSeeder from "@/components/DemoDataSeeder";



interface ProductData {
    name_en: string;
    name_ar: string;
    description_en: string;
    description_ar: string;
    price: number;
    section: string;
}

export default function AdminPage() {
    const { lang } = useLanguage();
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState("");
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    async function uploadProduct(data: ProductData, file: File) {
        const { data: upload, error: uploadError } = await supabase.storage
            .from("products")
            .upload(`images/${Date.now()}-${file.name}`, file);

        if (uploadError) throw uploadError;

        const imageUrl = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/products/${upload.path}`;

        const { error: insertError } = await supabase.from("products").insert({
            ...data,
            image_url: imageUrl,
        });

        if (insertError) throw insertError;
    }

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setUploading(true);
        setMessage("");

        try {
            const formData = new FormData(e.currentTarget);
            const file = formData.get("image") as File;

            if (!file || file.size === 0) {
                throw new Error(lang === "en" ? "Please select an image" : "يرجى اختيار صورة");
            }

            const productData = {
                name_en: formData.get("name_en") as string,
                name_ar: formData.get("name_ar") as string,
                description_en: formData.get("description_en") as string,
                description_ar: formData.get("description_ar") as string,
                price: parseFloat(formData.get("price") as string),
                section: formData.get("section") as string,
            };

            await uploadProduct(productData, file);

            setMessage(lang === "en" ? "✅ Product uploaded successfully!" : "✅ تم رفع المنتج بنجاح!");
            (e.target as HTMLFormElement).reset();
            setImagePreview(null);
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred";
            setMessage(`❌ ${lang === "en" ? "Error" : "خطأ"}: ${errorMessage}`);
        } finally {
            setUploading(false);
        }
    }

    return (
        <div className="min-h-screen bg-linear-to-b from-beige to-white py-6 sm:py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-6 sm:mb-8"
                >
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brown mb-2">
                        {lang === "en" ? "Admin Panel" : "لوحة الإدارة"}
                    </h1>
                    <p className="text-sm sm:text-base text-gray-600">
                        {lang === "en" ? "Upload and manage products" : "رفع وإدارة المنتجات"}
                    </p>
                </motion.div>

                {/* Demo Data Seeder */}
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <DemoDataSeeder />
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    onSubmit={handleSubmit}
                    className="bg-white rounded-xl sm:rounded-2xl shadow-2xl p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6"
                >
                    {/* Image Upload with Preview */}
                    <div>
                        <label className="block mb-2 sm:mb-3 font-bold text-brown text-base sm:text-lg">
                            {lang === "en" ? "Product Image" : "صورة المنتج"} *
                        </label>

                        {imagePreview && (
                            <div className="mb-4 relative w-full h-48 sm:h-56 md:h-64 rounded-lg overflow-hidden">
                                <Image
                                    src={imagePreview}
                                    alt="Preview"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        )}

                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            required
                            onChange={handleImageChange}
                            className="w-full p-2 sm:p-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-brown transition file:mr-2 file:py-1 file:px-3 sm:file:mr-4 sm:file:py-2 sm:file:px-4 file:rounded-lg file:border-0 file:bg-brown file:text-white file:cursor-pointer hover:file:opacity-90 file:text-sm"
                        />
                    </div>

                    {/* Product Names */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-2 font-semibold text-brown">
                                {lang === "en" ? "Name (English)" : "الاسم (إنجليزي)"} *
                            </label>
                            <input
                                type="text"
                                name="name_en"
                                required
                                className="w-full p-2 sm:p-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-brown transition"
                                placeholder="Product name in English"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 font-semibold text-brown">
                                {lang === "en" ? "Name (Arabic)" : "الاسم (عربي)"}
                            </label>
                            <input
                                type="text"
                                name="name_ar"
                                dir="rtl"
                                className="w-full p-2 sm:p-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-brown transition"
                                placeholder="اسم المنتج بالعربي"
                            />
                        </div>
                    </div>

                    {/* Descriptions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-2 font-semibold text-brown">
                                {lang === "en" ? "Description (English)" : "الوصف (إنجليزي)"}
                            </label>
                            <textarea
                                name="description_en"
                                rows={4}
                                className="w-full p-2 sm:p-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-brown transition"
                                placeholder="Product description in English"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 font-semibold text-brown">
                                {lang === "en" ? "Description (Arabic)" : "الوصف (عربي)"}
                            </label>
                            <textarea
                                name="description_ar"
                                dir="rtl"
                                rows={4}
                                className="w-full p-2 sm:p-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-brown transition"
                                placeholder="وصف المنتج بالعربي"
                            />
                        </div>
                    </div>

                    {/* Price and Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block mb-2 font-semibold text-brown">
                                {lang === "en" ? "Price (IQD)" : "السعر (دينار عراقي)"} *
                            </label>
                            <input
                                type="number"
                                name="price"
                                step="1"
                                required
                                className="w-full p-2 sm:p-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-brown transition"
                                placeholder="25000"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 font-semibold text-brown">
                                {lang === "en" ? "Section" : "القسم"} *
                            </label>
                            <select
                                name="section"
                                required
                                className="w-full p-2 sm:p-3 text-sm sm:text-base border-2 border-gray-300 rounded-lg focus:outline-none focus:border-brown transition"
                            >
                                <option value="">
                                    {lang === "en" ? "Select Section" : "اختر القسم"}
                                </option>
                                <option value="beans">{lang === "en" ? "Coffee Beans" : "حبوب القهوة"}</option>
                                <option value="roasted">{lang === "en" ? "Roasted Coffee" : "القهوة المحمصة"}</option>
                                <option value="equipment">{lang === "en" ? "Equipment" : "المعدات"}</option>
                                <option value="pastries">{lang === "en" ? "Pastries" : "معجنات"}</option>
                                <option value="gifts">{lang === "en" ? "Gift Sets" : "مجموعات هدايا"}</option>
                            </select>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={uploading}
                        className="w-full bg-brown text-white py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:opacity-90 transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {uploading
                            ? (lang === "en" ? "Uploading..." : "جاري الرفع...")
                            : (lang === "en" ? "Upload Product" : "رفع المنتج")}
                    </button>

                    {/* Message Display */}
                    {message && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-3 sm:p-4 rounded-lg text-center font-semibold text-sm sm:text-base ${message.includes("✅")
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                        >
                            {message}
                        </motion.div>
                    )}
                </motion.form>
            </div>
        </div>
    );
}
