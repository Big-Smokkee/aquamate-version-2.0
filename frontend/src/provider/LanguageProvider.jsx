import React, { createContext, use, useEffect, useState } from 'react';

export const LanguageContext = createContext(null);

const translations = {
    en: {
        nav: {
            home: 'Home',
            features: 'Features',
            howItWorks: 'How it Works',
            impact: 'Impact',
            profile: 'Profile',
            login: 'Login',
            register: 'Register',
            logout: 'Logout',
            logoutSuccess: 'Logout Successful',
            logoutError: 'There was a problem when logging out',
            authRequiredTitle: 'Authentication Required',
            authRequiredText: 'Please login first to view and manage your profile.',
            goToLogin: 'Go to Login',
            userFallback: 'User',
        },
        hero: {
            badge: 'Smart Aquaculture for Bangladesh',
            titleLine1: 'Stop Guessing.',
            titleLine2: 'Start Knowing.',
            description: "Protect your pond with Aqua Mate's real-time IoT monitoring. Get instant SMS alerts for dangerous pH and oxygen drops before they hurt your harvest.",
            primaryCta: 'Get Aqua Mate',
            secondaryCta: 'Watch Demo',
            trustMortality: 'Reduces Mortality',
            trustTracking: '24/7 Water Tracking',
            alertLabel: 'Pond 1 Alert',
            alertText: 'Low Oxygen Detected',
        },
        features: {
            badge: 'Core Capabilities',
            titleLine1: 'Everything you need.',
            titleLine2: "Nothing you don't.",
            description: 'Engineered specifically to solve the real-world problems of smallholder aquaculture. Powerful IoT technology, simplified for everyday use.',
        },
        howItWorks: {
            badge: 'Working Procedure',
            title: 'How Aqua Mate Works',
            description: 'Three simple steps to transform your pond into a smart, data-driven aquaculture system. No technical skills required.',
        },
        problemSolution: {
            badge: 'Problem & Solution',
            title: 'Traditional Farming is a Guessing Game.',
            description: "Water quality changes are invisible. By the time fish start dying, it's often too late. Aqua Mate changes this narrative.",
            oldWayTitle: 'The Old Way',
            oldItem1Label: 'Invisible Threats:',
            oldItem1Text: 'Sudden pH drops & low dissolved oxygen go unnoticed until fish float.',
            oldItem2Label: 'Manual Observation:',
            oldItem2Text: 'Relies on visually checking the pond, which is impossible 24/7.',
            oldItem3Label: 'High Financial Risk:',
            oldItem3TextPrefix: 'Average mortality rate sits at a dangerous ',
            oldItem3TextBold: '25%',
            oldItem3TextSuffix: ' per cycle.',
            oldResult: 'Result: Constant anxiety & potential financial loss',
            newWayTitle: 'With Aqua Mate',
            newItem1Label: 'Instant Alerts:',
            newItem1Text: 'Get SMS & Email notifications the second pH, DO, or Temp drops below safe levels.',
            newItem2Label: '24/7 Smart Monitoring:',
            newItem2Text: 'Continuous tracking with cloud-based IoT hardware.',
            newItem3Label: 'Proven Profitability:',
            newItem3TextPrefix: 'Pilot tests prove a reduction in mortality rate to just ',
            newItem3TextBold: '9%',
            newItem3TextSuffix: '.',
            newBadge: 'Mortality Reduced by ~16%',
            newResult: 'Result: Higher yield, higher income, peace of mind',
        },
        sdg: {
            badge: 'Global Impact',
            titleLine1: 'Aligned with the',
            titleLine2: 'UN Sustainable Development Goals',
            description: "Aqua Mate is more than just a tech product; it's a commitment to building a sustainable, profitable, and secure future for Bangladesh's aquaculture sector.",
        },
        contact: {
            title: 'Need Help Setting Up?',
            subtitle: "Let's Talk.",
            description: 'Leave your number below and our aquaculture experts will call you back to discuss how Aqua Mate can protect your pond.',
            helplineLabel: 'Direct Helpline',
            helplineNumber: '+880 1XXX-XXXXXX',
            formTitle: 'Request a Callback',
            emailLabel: 'Email',
            namePlaceholder: 'Name',
            phoneLabel: 'Phone number',
            phonePlaceholder: 'Phone Number',
            button: 'Email Us',
        },
    },
    bn: {
        nav: {
            home: 'হোম',
            features: 'ফিচারসমূহ',
            howItWorks: 'কীভাবে কাজ করে',
            impact: 'প্রভাব',
            profile: 'প্রোফাইল',
            login: 'লগইন',
            register: 'রেজিস্টার',
            logout: 'লগআউট',
            logoutSuccess: 'সফলভাবে লগআউট হয়েছে',
            logoutError: 'লগআউট করার সময় সমস্যা হয়েছে',
            authRequiredTitle: 'লগইন প্রয়োজন',
            authRequiredText: 'প্রোফাইল দেখতে ও পরিচালনা করতে আগে লগইন করুন।',
            goToLogin: 'লগইনে যান',
            userFallback: 'ব্যবহারকারী',
        },
        hero: {
            badge: 'বাংলাদেশের জন্য স্মার্ট অ্যাকুয়াকালচার',
            titleLine1: 'অনুমান বন্ধ করুন।',
            titleLine2: 'সঠিক তথ্য জানুন।',
            description: 'অ্যাকুয়া মেটের রিয়েল-টাইম IoT মনিটরিং দিয়ে পুকুর সুরক্ষিত রাখুন। ফসলের ক্ষতি হওয়ার আগেই pH ও অক্সিজেন কমে গেলে তাৎক্ষণিক SMS অ্যালার্ট পান।',
            primaryCta: 'অ্যাকুয়া মেট নিন',
            secondaryCta: 'ডেমো দেখুন',
            trustMortality: 'মৃত্যুর হার কমায়',
            trustTracking: '২৪/৭ পানি পর্যবেক্ষণ',
            alertLabel: 'পুকুর ১ অ্যালার্ট',
            alertText: 'অক্সিজেন কমে গেছে',
        },
        features: {
            badge: 'মূল সক্ষমতা',
            titleLine1: 'যা প্রয়োজন সবই আছে।',
            titleLine2: 'অপ্রয়োজনীয় কিছু নেই।',
            description: 'ক্ষুদ্র মৎস্যচাষিদের বাস্তব সমস্যা সমাধানের জন্য তৈরি। শক্তিশালী IoT প্রযুক্তি, প্রতিদিনের ব্যবহারের জন্য সহজ।',
        },
        howItWorks: {
            badge: 'কাজের প্রক্রিয়া',
            title: 'অ্যাকুয়া মেট কীভাবে কাজ করে',
            description: 'তিনটি সহজ ধাপে আপনার পুকুরকে একটি স্মার্ট ও ডেটা-ভিত্তিক মৎস্যচাষ ব্যবস্থায় রূপান্তর করুন। কোনো কারিগরি দক্ষতার প্রয়োজন নেই।',
        },
        problemSolution: {
            badge: 'সমস্যা ও সমাধান',
            title: 'সনাতন মৎস্যচাষ মানেই অনুমানের ওপর নির্ভরতা।',
            description: 'পানির গুণগত মানের পরিবর্তন চোখে দেখা যায় না। মাছ মারা যাওয়া শুরু করলে তখন অনেক দেরি হয়ে যায়। অ্যাকুয়া মেট এই চিত্র বদলে দেয়।',
            oldWayTitle: 'পুরোনো পদ্ধতি',
            oldItem1Label: 'অদৃশ্য ঝুঁকি:',
            oldItem1Text: 'হঠাৎ pH কমে যাওয়া বা অক্সিজেন ঘাটতি মাছ ভেসে ওঠার আগে বোঝা যায় না।',
            oldItem2Label: 'হাতে-কলমে পর্যবেক্ষণ:',
            oldItem2Text: 'চোখে দেখে পুকুর যাচাই করতে হয়, যা ২৪/৭ সম্ভব নয়।',
            oldItem3Label: 'উচ্চ আর্থিক ঝুঁকি:',
            oldItem3TextPrefix: 'প্রতি চক্রে মাছের গড় মৃত্যুর হার প্রায় ',
            oldItem3TextBold: '২৫%',
            oldItem3TextSuffix: ' যা অত্যন্ত ঝুঁকিপূর্ণ।',
            oldResult: 'ফলাফল: সার্বক্ষণিক দুশ্চিন্তা ও সম্ভাব্য আর্থিক ক্ষতি',
            newWayTitle: 'অ্যাকুয়া মেটের সাথে',
            newItem1Label: 'তাৎক্ষণিক অ্যালার্ট:',
            newItem1Text: 'pH, DO বা তাপমাত্রা নিরাপদ মাত্রার নিচে নামলেই SMS ও ইমেইল নোটিফিকেশন পান।',
            newItem2Label: '২৪/৭ স্মার্ট মনিটরিং:',
            newItem2Text: 'ক্লাউড-ভিত্তিক IoT হার্ডওয়্যারের মাধ্যমে নিরবচ্ছিন্ন পর্যবেক্ষণ।',
            newItem3Label: 'প্রমাণিত লাভজনকতা:',
            newItem3TextPrefix: 'পাইলট পরীক্ষায় দেখা গেছে মৃত্যুর হার কমে মাত্র ',
            newItem3TextBold: '৯%',
            newItem3TextSuffix: '-এ নেমে এসেছে।',
            newBadge: 'মৃত্যুর হার প্রায় ১৬% কমেছে',
            newResult: 'ফলাফল: বেশি ফলন, বেশি আয় এবং নিশ্চিন্ত মন',
        },
        sdg: {
            badge: 'বৈশ্বিক প্রভাব',
            titleLine1: 'সামঞ্জস্যপূর্ণ',
            titleLine2: 'জাতিসংঘের টেকসই উন্নয়ন লক্ষ্যমাত্রার (SDG) সাথে',
            description: 'অ্যাকুয়া মেট কেবল একটি প্রযুক্তি পণ্য নয়; এটি বাংলাদেশের মৎস্য খাতের জন্য একটি টেকসই, লাভজনক ও নিরাপদ ভবিষ্যৎ গড়ার অঙ্গীকার।',
        },
        contact: {
            title: 'সেটআপ করতে সাহায্য লাগবে?',
            subtitle: 'চলুন কথা বলি।',
            description: 'নিচে আপনার নম্বরটি দিয়ে রাখুন। আমাদের অ্যাকুয়াকালচার বিশেষজ্ঞরা আপনাকে কল করে জানাবেন কীভাবে অ্যাকুয়া মেট আপনার পুকুরকে সুরক্ষিত রাখতে পারে।',
            helplineLabel: 'ডাইরেক্ট হেল্পলাইন',
            helplineNumber: '+৮৮০ ১XXX-XXXXXX',
            formTitle: 'কলব্যাকের অনুরোধ করুন',
            emailLabel: 'ইমেইল',
            namePlaceholder: 'নাম',
            phoneLabel: 'ফোন নম্বর',
            phonePlaceholder: 'ফোন নম্বর',
            button: 'ইমেইল করুন',
        },
    },
};

const getByPath = (obj, path) =>
    path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => {
        const saved = localStorage.getItem('aquamate_lang');
        return saved === 'bn' || saved === 'en' ? saved : 'en';
    });

    useEffect(() => {
        localStorage.setItem('aquamate_lang', lang);
        document.documentElement.lang = lang;
    }, [lang]);

    const toggleLanguage = () => {
        setLang((prev) => (prev === 'en' ? 'bn' : 'en'));
    };

    const t = (key) => getByPath(translations[lang], key) ?? getByPath(translations.en, key) ?? key;

    return (
        <LanguageContext value={{ lang, setLang, toggleLanguage, t }}>
            {children}
        </LanguageContext>
    );
};

export const useLanguage = () => {
    const ctx = use(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
    return ctx;
};
