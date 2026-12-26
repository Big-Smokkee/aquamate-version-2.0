// src/utils/swal.js
import Swal from 'sweetalert2';

// ডার্ক থিম ম্যাচিং কাস্টম স্টাইলড সোমা অ্যালার্ট
const customSwal = Swal.mixin({
    background: '#1e293b', // slate-800
    color: '#f8fafc',      // slate-50
    confirmButtonColor: '#0d9488', // teal-600
    cancelButtonColor: '#475569',  // slate-600
});

// সফল মেসেজ দেখানোর জন্য
export const showSuccess = (title, text = '') => {
    return customSwal.fire({
        icon: 'success',
        title: title,
        text: text,
        timer: 2000,
        showConfirmButton: false
    });
};

// কোনো কিছু আপডেট বা ডিলিট করার আগে কনফার্মেশন নেওয়ার জন্য
export const showConfirm = async (title, text, confirmButtonText = 'Yes, Proceed') => {
    return customSwal.fire({
        title: title,
        text: text,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: confirmButtonText,
        cancelButtonText: 'Cancel',
        reverseButtons: true
    });
};

export const showError = (title, text = '') => {
    return customSwal.fire({
        icon: 'error',
        title: title,
        text: text,
        confirmButtonText: 'Close',
        confirmButtonColor: '#ef4444', // red-500
    });
};