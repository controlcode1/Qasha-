"use client";

import { motion } from "framer-motion";

export default function Logo() {
    return (
        <motion.div
            initial={{ opacity: 0, rotate: -10 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative w-full h-full flex items-center justify-center p-1"
        >
            <svg
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-sm"
            >
                {/* Coffee Cup */}
                <path
                    d="M20 35C20 57.0914 37.9086 75 60 75H65C67.7614 75 70 72.7614 70 70V40C70 37.2386 67.7614 35 65 35H20Z"
                    fill="currentColor"
                    className="text-brown"
                />
                
                {/* Handle */}
                <path
                    d="M70 45H75C80.5228 45 85 49.4772 85 55C85 60.5228 80.5228 65 75 65H70"
                    stroke="currentColor"
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="text-brown"
                />

                {/* Steam - Left */}
                <motion.path
                    d="M35 25C35 25 30 20 35 15"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="text-gold"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                />

                {/* Steam - Middle */}
                <motion.path
                    d="M50 20C50 20 45 15 50 10"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="text-gold"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                />

                {/* Steam - Right */}
                <motion.path
                    d="M65 25C65 25 60 20 65 15"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="text-gold"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 0.9, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                />
                
                {/* Saucer */}
                <path 
                    d="M15 80H85" 
                    stroke="currentColor" 
                    strokeWidth="6" 
                    strokeLinecap="round" 
                    className="text-dark-brown"
                />
            </svg>
        </motion.div>
    );
}
