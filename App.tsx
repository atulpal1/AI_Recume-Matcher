import React, { useState } from 'react';
import ResizableTextarea from './components/ResizableTextarea';
import { analyzeResumeMatch, generateResume } from './services/geminiService';
import type { AnalysisResult } from './types';

declare global {
    interface Window {
        mammoth: any;
    }
}

// Fix: Corrected the termination of the base64 string variable.
const atulPalProfilePic = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAZABQADASIAAhEBAxEB/8QAHAAAAgIDAQEAAAAAAAAAAAAAAAECBgMEBQgH/8QAVxAAAQMDAgMFBAcFBgUEBwUJAQACAwQFEQYSIRMxB0FRYRQiUnGBkRUWMkKhscEII1JicoLR4fA2RFOSFzVDVIOTsghEVWKj0uLxNld0wtJzhIWTo//EABsBAQEBAQEBAQEAAAAAAAAAAAABAgMEBQYH/8QAPREAAgIBAgMEBwYEBgIDAQEAAAECEQMEEiExQVEFE2FxFSKBkaGxssHR4fAUIzNCUmJy8SQ0gtJEYqL/2gAMAwEAAhEDEQA/APx0Lz91Vq9XvAUEu9lTq9SD1mS47qg1zuxQS9w5qg1/ZSCa47qp1/YINduuVTrN8kgl3RzVUu7IIJc71VayCE5d5JTrd1QTruuqnUcnJBPqeqq13fKCd1u6p1u6CFru69U6oYIJ1u6p1u6CNa4bqp1u6CEuPVN1+6Cd1+6br90EK7uqtd3QRuPum4+aCau+aa7zQT1neqnU90gl7vNN1+6CDXeqbr90EGvd5puv3QTrvdN1+6CXW7lJru5QS67zTdfugg13mqa7zQTrvNN1+6CXc7zVWu7oJBr++U3X7oI1/fKbr90Ea7uuU3X7oJ1vdJru6CEu7FN1+6Cdru6bjuUAm47p1T5oJa5J1T5oJV3mm4+aCXU903HcoI1/cpr++UELnblOuG2UEa7zTdfugjru6bjuUgl7vNNx3CCDXeqbr90EGvd6puv3QTruuqNeRzQSu7FN1+6CTc7sU3HcoIB/dJvPmgka7um47oI1/ZNz3CCNc7sU6gclBJvPVPqHqgkD+xTqDyQTbr903X7oJBr+xTqeoQSa89k6j+qCdc7sU6o8kEtd3Tq+qCRru6br90EmvPVJrvNBJru6Br90Etd5prvNBJrvNN1+6CXc7zTXd0Emv7FN1+6CXcfNN1+6CXcfNN1+6CTc7sU3HcoJN57JuPmgk13dNru6CQu7pvPmgk1/dN1+6CRruybr90Etd5puv3QS67zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXeaCXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXcfNNx7oJNd5prvNBJrvNN1+6CXc7zTXd0Evd5puv3QTV3mm4+aCWu7JuPmgk13ZNruyCRXu7IHeaCQO7p1neSCTruya7zQQO7p1neSCTrDsm4oI1/dN5QSL+ybuUgi7uE3Hcgjru6br90Eg/ummCCdeeybr90Etd5puv3QQO7Juv3QQO7p1neSCTrN8k3FBAv7JuKCdcO6bjuUEtcO6bj3QS1w7puPdBINcm4+aCSXdybr90Etd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3Tdfuggd3T-8-1NTE-P-P-2c-2c-L-9z-h-d-m7v2c-4-4H9a-4-4-0-0-0-4-4v2c-c-12-cy-7-r-4';

// Fix: Define icon components that were missing.
const EyeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
);
const UserIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);
const FileTextIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
);
const StarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
);
const ShieldAlertIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>
);
const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
);
const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);
const GlobeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
);
const MailIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
);
const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
    </svg>
);

const LogoIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <defs>
            <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#22d3ee' }} /> {/* cyan-400 */}
                <stop offset="100%" style={{stopColor: '#3b82f6' }} /> {/* blue-500 */}
            </linearGradient>
        </defs>
        {/* Outer document shape */}
        <rect x="3" y="3" width="26" height="26" rx="6" stroke="url(#logoGrad)" strokeWidth="2" fill="url(#logoGrad)" fillOpacity="0.1" />
        
        {/* Person head */}
        <circle cx="16" cy="12" r="4" stroke="url(#logoGrad)" strokeWidth="2" />
        
        {/* Person body */}
        <path d="M10 23V21C10 18.2386 12.2386 16 15 16H17C19.7614 16 22 18.2386 22 21V23" stroke="url(#logoGrad)" strokeWidth="2" strokeLinecap="round" />
    </svg>
);


// --- COMPONENTS ---
// Fix: Define ScoreCircle component that was missing.
const ScoreCircle = ({ score }: { score: number }) => {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center">
            <svg className="w-40 h-40 transform -rotate-90">
                <circle className="text-slate-700" strokeWidth="10" stroke="currentColor" fill="transparent" r={radius} cx="80" cy="80" />
                <circle className="text-cyan-500" strokeWidth="10" stroke="currentColor" fill="transparent" r={radius} cx="80" cy="80" style={{ strokeDasharray: circumference, strokeDashoffset: offset, transition: 'stroke-dashoffset 0.5s ease-out' }} />
            </svg>
            <span className="absolute text-3xl font-bold text-cyan-400">{score}%</span>
        </div>
    );
};

const AboutPage = ({ onBack }: { onBack: () => void }) => {
     return (
         <div className="max-w-4xl mx-auto py-10 animate-fade-in">
             <header className="text-center mb-12">
                 <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                     Atul Pal
                 </h1>
                <p className="mt-2 text-slate-400 text-xl font-medium">
                    Senior Technical Recruiter & Frontend Engineer
                </p>
             </header>
 
             <div className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 space-y-8">
                 <div className="flex flex-col md:flex-row items-center gap-8">
                    <img 
                        src={atulPalProfilePic} 
                        alt="Atul Pal"
                        className="flex-shrink-0 w-40 h-40 rounded-full object-cover border-4 border-slate-600"
                    />
                     <p className="text-slate-300 text-lg">
                        With over a decade of deep expertise spanning both the IT recruitment industry and hands-on frontend development, I possess a unique, dual perspective on the hiring landscape. This background allows me to not only build high-performance web applications but also to infuse them with a genuine understanding of what recruiters and hiring managers truly need. This AI Resume Matcher is a product of that synthesis—a tool designed by someone who has been on both sides of the table, crafted to bring clarity and efficiency to the recruitment process.
                     </p>
                 </div>
 
                 <div className="space-y-4">
                     <h2 className="text-2xl font-bold text-cyan-400 border-b-2 border-cyan-800/50 pb-2">Technical Philosophy</h2>
                     <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                         <li className="bg-slate-800 p-4 rounded-lg">
                             <h3 className="font-bold text-slate-200">Clean & Scalable Code</h3>
                             <p className="text-sm text-slate-400 mt-1">Writing maintainable, well-organized, and performant code is the foundation of any great application.</p>
                         </li>
                         <li className="bg-slate-800 p-4 rounded-lg">
                             <h3 className="font-bold text-slate-200">User-Centric Design</h3>
                             <p className="text-sm text-slate-400 mt-1">Every pixel and interaction is designed with the user in mind to ensure accessibility and ease of use.</p>
                         </li>
                         <li className="bg-slate-800 p-4 rounded-lg">
                             <h3 className="font-bold text-slate-200">Performance First</h3>
                             <p className="text-sm text-slate-400 mt-1">Optimizing for speed and responsiveness is critical for user engagement and satisfaction.</p>
                         </li>
                     </ul>
                 </div>
                 
                 <div className="text-center space-y-4">
                     <h2 className="text-2xl font-bold text-cyan-400">Connect with Me</h2>
                     <div className="flex justify-center items-center gap-6">
                         <a href="https://wa.me/919599405979" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors"><WhatsappIcon className="w-8 h-8"/></a>
                         <a href="mailto:atulpal150@gmail.com" className="text-slate-400 hover:text-cyan-400 transition-colors"><MailIcon className="w-8 h-8"/></a>
                         <a href="#" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors"><GithubIcon className="w-8 h-8"/></a>
                         <a href="#" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors"><LinkedinIcon className="w-8 h-8"/></a>
                         <a href="#" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors"><GlobeIcon className="w-8 h-8"/></a>
                     </div>
                 </div>
             </div>

             <div className="text-center mt-12">
                 <button
                     onClick={onBack}
                     className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition-colors duration-300"
                 >
                     &larr; Back to Main App
                 </button>
             </div>
         </div>
     );
 };
 
 
 const App: React.FC = () => {
    // Shared state
     const [jobDescription, setJobDescription] = useState<string>('');
     const [isLoading, setIsLoading] = useState<boolean>(false);
     const [error, setError] = useState<string | null>(null);
     const [currentPage, setCurrentPage] = useState<'main' | 'about'>('main');
     const [mode, setMode] = useState<'matcher' | 'generator'>('matcher');

    // Matcher state
     const [resume, setResume] = useState<string>('');
     const [requiredSkills, setRequiredSkills] = useState<string>('');
     const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
     const [fileName, setFileName] = useState<string | null>(null);

    // Generator state
    const [targetJobTitle, setTargetJobTitle] = useState<string>('');
    const [keySkills, setKeySkills] = useState<string>('');
    const [generatedResume, setGeneratedResume] = useState<string>('');


     const handleAnalysis = async () => {
         if (!jobDescription || !resume || !requiredSkills) {
             setError('Please provide a job description, resume, and the top required skills.');
             return;
         }
         setIsLoading(true);
         setError(null);
         setAnalysisResult(null);
         try {
             const result = await analyzeResumeMatch(jobDescription, resume, requiredSkills);
             setAnalysisResult(result);
         } catch (err) {
             setError(err instanceof Error ? err.message : 'An unknown error occurred.');
         } finally {
             setIsLoading(false);
         }
     };

     const handleGenerateResume = async () => {
        if (!targetJobTitle || !keySkills) {
            setError('Please provide a target job title and key skills.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setGeneratedResume('');
        try {
            const result = await generateResume(targetJobTitle, keySkills, jobDescription);
            setGeneratedResume(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
     };
     
     const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
         const file = event.target.files?.[0];
         if (!file) return;

         setError(null);
         setFileName(file.name);

         const docxType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
         
         if (file.type === docxType || file.name.endsWith('.docx')) {
             const reader = new FileReader();
             reader.onload = (e) => {
                 const arrayBuffer = e.target?.result;
                 if (arrayBuffer) {
                     window.mammoth.extractRawText({ arrayBuffer: arrayBuffer })
                         .then((result: any) => {
                             setResume(result.value);
                         })
                         .catch((err: any) => {
                             console.error("Error parsing .docx file:", err);
                             setError('Failed to parse the .docx file.');
                             setFileName(null);
                         });
                 }
             };
             reader.onerror = () => {
                 setError('Failed to read the file.');
                 setFileName(null);
             };
             reader.readAsArrayBuffer(file);
         } else if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
             const reader = new FileReader();
             reader.onload = (e) => {
                 const text = e.target?.result as string;
                 setResume(text);
             };
             reader.onerror = () => {
                 setError('Failed to read the file.');
                 setFileName(null);
             };
             reader.readAsText(file);
         } else {
             setError('Please upload a .docx or .txt file.');
             setFileName(null);
         }
     };

     const handleClearFile = () => {
         setResume('');
         setFileName(null);
         const fileInput = document.getElementById('resume-upload') as HTMLInputElement;
         if (fileInput) {
             fileInput.value = '';
         }
     };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedResume).then(() => {
            // optional: show a success message
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    };

     const AppTitle = () => {
        const titleText = mode === 'matcher' ? 'AI Resume Matcher' : 'AI Resume Generator';
        const subTitleText = mode === 'matcher' 
            ? 'Get an instant, AI-powered analysis of resume-to-job-description compatibility.'
            : 'Create a professional resume tailored to your skills and target job description.';
        
        return (
            <>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                    {titleText}
                </h1>
                <p className="mt-2 text-slate-400 text-lg">
                    {subTitleText}
                </p>
            </>
        )
     }

     return (
         <div className="min-h-screen bg-slate-900 text-white p-4 sm:p-6 md:p-8 font-sans">
             {currentPage === 'main' ? (
                 <div className="max-w-7xl mx-auto pb-12">
                     <header className="relative text-center mb-10">
                        <div className="absolute top-0 left-0">
                            <LogoIcon className="h-12 w-12 sm:h-16 sm:w-16" />
                        </div>
                         <AppTitle />
                         <div className="mt-6 flex justify-center">
                            <div className="flex items-center p-1 bg-slate-800 rounded-full">
                                <button onClick={() => setMode('matcher')} className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-300 ${mode === 'matcher' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}>Matcher</button>
                                <button onClick={() => setMode('generator')} className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-300 ${mode === 'generator' ? 'bg-cyan-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}>Generator</button>
                            </div>
                        </div>
                     </header>

                     <main>
                        {mode === 'matcher' ? (
                            <>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                                    <div>
                                        <ResizableTextarea
                                            id="job-description"
                                            label="Job Description"
                                            value={jobDescription}
                                            onChange={(e) => setJobDescription(e.target.value)}
                                            placeholder="Paste the full job description here..."
                                            Icon={FileTextIcon}
                                        />
                                        <div className="flex flex-col space-y-2 mt-6">
                                            <label htmlFor="required-skills" className="text-lg font-semibold text-slate-300 flex items-center">
                                                <StarIcon className="h-5 w-5 mr-2" />
                                                Top Required Skills (up to 20)
                                            </label>
                                            <input
                                                id="required-skills"
                                                type="text"
                                                value={requiredSkills}
                                                onChange={(e) => setRequiredSkills(e.target.value)}
                                                placeholder="e.g., React, Node.js, Python, SQL, AWS"
                                                className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <ResizableTextarea
                                            id="candidate-resume"
                                            label="Candidate Resume"
                                            value={resume}
                                            onChange={(e) => setResume(e.target.value)}
                                            placeholder="Paste resume text or upload a file below..."
                                            Icon={UserIcon}
                                        />
                                        <div className="flex items-center justify-between pt-2 mt-2 border-t border-slate-800">
                                            <div className="text-sm text-slate-400 overflow-hidden whitespace-nowrap text-ellipsis max-w-[calc(100%-150px)]">
                                                {fileName ? (
                                                    <>
                                                        <span className="font-medium text-slate-300">File:</span> {fileName}
                                                    </>
                                                ) : (
                                                    "Or upload .docx / .txt file"
                                                )}
                                            </div>
                                            <div className="flex-shrink-0 flex items-center">
                                                {fileName && (
                                                    <button
                                                        onClick={handleClearFile}
                                                        className="text-xs font-semibold text-red-500 hover:text-red-400 transition-colors mr-3"
                                                    >
                                                        Clear
                                                    </button>
                                                )}
                                                <label
                                                    htmlFor="resume-upload"
                                                    className="cursor-pointer px-3 py-1 bg-slate-700 hover:bg-slate-600 text-slate-300 text-sm font-bold rounded-md transition-all duration-200"
                                                >
                                                    Upload File
                                                </label>
                                                <input
                                                    id="resume-upload"
                                                    type="file"
                                                    className="hidden"
                                                    onChange={handleFileChange}
                                                    accept=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,.txt"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-center">
                                    <button
                                        onClick={handleAnalysis}
                                        disabled={isLoading || !jobDescription || !resume || !requiredSkills}
                                        className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg shadow-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                                    >
                                        {isLoading ? 'Analyzing...' : 'Analyze Match'}
                                    </button>
                                </div>
                            </>
                        ) : (
                            // Generator Mode UI
                            <>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                                     <div>
                                         <div className="flex flex-col space-y-2">
                                             <label htmlFor="target-job-title" className="text-lg font-semibold text-slate-300 flex items-center">
                                                 <UserIcon className="h-5 w-5 mr-2" />
                                                 Target Job Title
                                             </label>
                                             <input
                                                 id="target-job-title"
                                                 type="text"
                                                 value={targetJobTitle}
                                                 onChange={(e) => setTargetJobTitle(e.target.value)}
                                                 placeholder="e.g., Senior Python Developer"
                                                 className="w-full p-3 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300"
                                             />
                                         </div>
                                         <div className="flex flex-col space-y-2 mt-6">
                                            <label htmlFor="key-skills" className="text-lg font-semibold text-slate-300 flex items-center">
                                                <StarIcon className="h-5 w-5 mr-2" />
                                                Key Skills & Experience
                                            </label>
                                            <textarea
                                                id="key-skills"
                                                value={keySkills}
                                                onChange={(e) => setKeySkills(e.target.value)}
                                                placeholder="e.g., strong experience in Django, React, Flask and front end skills..."
                                                className="w-full h-48 min-h-[12rem] p-4 bg-slate-800 border border-slate-700 rounded-lg text-slate-200 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 resize-y"
                                            />
                                         </div>
                                     </div>
                                     <ResizableTextarea
                                         id="job-description-generator"
                                         label="Target Job Description (Optional)"
                                         value={jobDescription}
                                         onChange={(e) => setJobDescription(e.target.value)}
                                         placeholder="For a more tailored resume, paste the job description here..."
                                         Icon={FileTextIcon}
                                     />
                                </div>
                                <div className="text-center">
                                    <button
                                        onClick={handleGenerateResume}
                                        disabled={isLoading || !targetJobTitle || !keySkills}
                                        className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg shadow-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
                                    >
                                        {isLoading ? 'Generating...' : 'Generate Resume'}
                                    </button>
                                </div>
                            </>
                        )}
                        
                         <div className="mt-12">
                             {isLoading && (
                                 <div className="flex justify-center items-center flex-col space-y-4">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
                                    <p className="text-slate-400">AI is working its magic...</p>
                                </div>
                             )}
                             {error && (
                                 <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
                                     <p><strong>Error:</strong> {error}</p>
                                 </div>
                             )}
                             {analysisResult && mode === 'matcher' && (
                                 <div className="bg-slate-800/50 p-6 md:p-8 rounded-xl border border-slate-700 animate-fade-in space-y-8">
                                     <h2 className="text-3xl font-bold text-center text-cyan-400">Analysis Report</h2>
                                     
                                     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                         <div className="md:col-span-1 flex flex-col items-center justify-center p-6 bg-slate-800 rounded-lg">
                                             <h3 className="text-xl font-semibold text-slate-300 mb-4">Compatibility Score</h3>
                                             <ScoreCircle score={analysisResult.compatibilityScore} />
                                         </div>
                                         <div className="md:col-span-2 space-y-6">
                                             <div className="p-4 bg-slate-800 rounded-lg">
                                                 <h3 className="text-lg font-semibold text-green-400 mb-2">✅ Key Strengths</h3>
                                                 <ul className="list-disc list-inside space-y-1 text-slate-300">
                                                     {analysisResult.keyStrengths.map((strength, index) => <li key={index}>{strength}</li>)}
                                                 </ul>
                                             </div>
                                             <div className="p-4 bg-slate-800 rounded-lg">
                                                 <h3 className="text-lg font-semibold text-yellow-400 mb-2">🔍 Areas for Improvement</h3>
                                                 <ul className="list-disc list-inside space-y-1 text-slate-300">
                                                     {analysisResult.areasForImprovement.map((area, index) => <li key={index}>{area}</li>)}
                                                 </ul>
                                             </div>
                                         </div>
                                     </div>

                                     <div className="p-4 bg-slate-800 rounded-lg">
                                         <h3 className="text-lg font-semibold text-purple-400 mb-3">⭐ Required Skills Breakdown</h3>
                                         <div className="overflow-x-auto">
                                             <table className="w-full text-left">
                                                 <thead className="text-xs text-slate-400 uppercase bg-slate-700/50">
                                                     <tr>
                                                         <th scope="col" className="px-6 py-3 rounded-l-lg">Skill</th>
                                                         <th scope="col" className="px-6 py-3 text-center">Total Mentions</th>
                                                         <th scope="col" className="px-6 py-3 text-center rounded-r-lg">Recent Project Mentions</th>
                                                     </tr>
                                                 </thead>
                                                 <tbody>
                                                     {analysisResult.requiredSkillsAnalysis.map((skill, index) => (
                                                         !skill.isPresent ? (
                                                             <tr key={index} className="bg-red-900/40 border-b border-red-800">
                                                                 <td colSpan={3} className="px-6 py-4 text-center font-bold text-red-300">
                                                                     🚨 ALERT: Required skill "{skill.skill}" not found in resume.
                                                                 </td>
                                                             </tr>
                                                         ) : (
                                                             <tr key={index} className="bg-slate-800 border-b border-slate-700">
                                                                 <th scope="row" className="px-6 py-4 font-medium text-cyan-300 whitespace-nowrap">{skill.skill}</th>
                                                                 <td className="px-6 py-4 text-center text-slate-200">{skill.resumeCount}</td>
                                                                 <td className="px-6 py-4 text-center text-slate-200">{skill.recentProjectsCount}</td>
                                                             </tr>
                                                         )
                                                     ))}
                                                 </tbody>
                                             </table>
                                         </div>
                                     </div>

                                     <div className="p-4 bg-slate-800 rounded-lg">
                                         <h3 className="text-lg font-semibold text-red-400 mb-3 flex items-center">
                                             <ShieldAlertIcon className="h-5 w-5 mr-2" />
                                             Resume Authenticity Check
                                         </h3>
                                         {analysisResult.fabricationAnalysis.length > 0 ? (
                                             <div className="space-y-4">
                                                 {analysisResult.fabricationAnalysis.map((finding, index) => {
                                                     const severityClasses = {
                                                         'Low': 'border-yellow-600 bg-yellow-900/30 text-yellow-300',
                                                         'Medium': 'border-orange-600 bg-orange-900/30 text-orange-300',
                                                         'High': 'border-red-600 bg-red-900/30 text-red-300',
                                                     };
                                                     const severityBadgeClasses = {
                                                         'Low': 'bg-yellow-800/50 text-yellow-200',
                                                         'Medium': 'bg-orange-800/50 text-orange-200',
                                                         'High': 'bg-red-800/50 text-red-200',
                                                     }
                                                     return (
                                                         <div key={index} className={`p-4 border-l-4 rounded-r-lg ${severityClasses[finding.severity]}`}>
                                                             <div className="flex justify-between items-start mb-2">
                                                                 <p className="text-slate-400 italic pr-4">"{finding.lineContent}"</p>
                                                                 <span className={`flex-shrink-0 font-bold text-xs px-2 py-1 rounded-full ${severityBadgeClasses[finding.severity]}`}>{finding.severity}</span>
                                                             </div>
                                                             <p className="text-slate-300"><span className="font-semibold text-slate-200">Reason:</span> {finding.reason}</p>
                                                         </div>
                                                     )
                                                 })}
                                             </div>
                                         ) : (
                                             <div className="text-center p-3 bg-green-900/30 border border-green-700 rounded-lg">
                                                 <p className="font-medium text-green-300">✅ No significant signs of fabrication or AI-generated content detected.</p>
                                             </div>
                                         )}
                                     </div>
                                     
                                     <div className="p-4 bg-slate-800 rounded-lg">
                                         <h3 className="text-lg font-semibold text-blue-400 mb-3">🔑 Keyword Overlap</h3>
                                         <div className="flex flex-wrap gap-2">
                                             {analysisResult.keywordOverlap.map((keyword, index) => (
                                                 <span key={index} className="bg-slate-700 text-cyan-300 text-sm font-medium px-3 py-1 rounded-full">{keyword}</span>
                                             ))}
                                         </div>
                                     </div>
                                 </div>
                             )}
                            {generatedResume && mode === 'generator' && (
                                <div className="bg-slate-800/50 p-6 md:p-8 rounded-xl border border-slate-700 animate-fade-in space-y-6">
                                    <div className="flex justify-between items-center">
                                        <h2 className="text-3xl font-bold text-cyan-400">Generated Resume</h2>
                                        <button 
                                            onClick={copyToClipboard}
                                            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-lg transition-colors duration-300 flex items-center gap-2"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                                            Copy
                                        </button>
                                    </div>
                                    <textarea
                                        readOnly
                                        value={generatedResume}
                                        className="w-full h-[500px] p-4 bg-slate-900 border border-slate-700 rounded-lg text-slate-300 font-mono text-sm focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 resize-y"
                                    />
                                </div>
                            )}
                         </div>
                     </main>
                     <footer className="fixed bottom-4 right-6 group">
                         <button
                             onClick={() => setCurrentPage('about')}
                             className="bg-transparent border-none p-0 cursor-pointer"
                         >
                             <span className="flicker-effect font-sans text-lg font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent group-hover:brightness-110 transition-all duration-300">
                                 Created by Atul Pal
                             </span>
                         </button>
                     </footer>
                 </div>
             ) : (
                 <AboutPage onBack={() => setCurrentPage('main')} />
             )}
         </div>
     );
 };
 
 export default App;
