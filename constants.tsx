
import { NavItem, Project, Service } from './types';
import { 
  Monitor, 
  Smartphone, 
  Code2, 
  Rocket, 
  Zap, 
  MessageSquare, 
  BookOpen, 
  Share2 
} from 'lucide-react';
import React from 'react';

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '#home' },
  { label: 'SERVICES', href: '#services' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'CONTACT', href: '#contact' },
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Nexus Fintech',
    description: 'A revolutionary digital banking experience for the next generation of investors.',
    date: '2024-01-15',
    workType: 'Web & App Development',
    url: 'https://nexus-fintech.example.com'
  },
  {
    id: '2',
    title: 'Aura Wellness',
    description: 'AI-driven wellness platform focusing on mental health and performance tracking.',
    date: '2023-11-20',
    workType: 'AI Integration',
    url: 'https://aura-wellness.example.com'
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'Transform your online presence with high-performing, visually stunning websites tailored to your brand. Our expert developers create responsive, user-friendly websites optimized for speed, SEO, and conversion.',
    detailedDescription: 'Our web development process goes beyond simple coding. We architect digital experiences that are fast, secure, and highly scalable. Using the latest frameworks like React and Next.js, we ensure your site stays ahead of the technical curve while providing an immersive experience for every visitor.',
    features: ['Custom UI/UX Design', 'Headless CMS Integration', 'SEO Optimization', 'E-commerce Solutions'],
    icon: <Monitor size={24} />
  },
  {
    id: 'app-dev',
    title: 'App Development',
    description: 'Bring your ideas to life with high-performance mobile and web applications. Our team specializes in crafting user-centric, scalable, and feature-rich apps for iOS and Android.',
    detailedDescription: 'From initial concept to App Store deployment, we handle the full mobile development lifecycle. We specialize in cross-platform development (React Native/Flutter) to ensure consistency across devices without compromising on native performance or feel.',
    features: ['Cross-Platform Apps', 'Real-time Synchronization', 'Push Notifications', 'App Store Optimization'],
    icon: <Smartphone size={24} />
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    description: "Empower your business with custom software solutions designed for scalability. We build secure, efficient, and innovative software to streamline operations and enhance productivity.",
    detailedDescription: 'We build enterprise-grade software tailored to your specific business logic. Whether it is an internal management tool or a complex SaaS platform, our architectural approach ensures long-term reliability and the ability to pivot as your business grows.',
    features: ['Enterprise Architecture', 'API Integration', 'Cloud Native Systems', 'Legacy System Modernization'],
    icon: <Code2 size={24} />
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    description: 'Engage and expand your audience across social media platforms with our tailored marketing strategies. From content creation to ad campaigns, we help you connect with your target demographic.',
    detailedDescription: 'Data-driven marketing that delivers results. We combine creative storytelling with rigorous analytics to build brand equity and drive measurable conversions across all digital channels.',
    features: ['Social Media Management', 'PPC Campaigns', 'Performance Marketing', 'Brand Strategy'],
    icon: <Rocket size={24} />
  },
  {
    id: 'ai-automation',
    title: 'AI Automation & Workflow',
    description: "Optimize your business processes with intelligent AI automation. Our custom AI solutions help you automate repetitive tasks and manage workflows with peak efficiency.",
    detailedDescription: 'Unlock hidden efficiencies in your organization. We identify manual bottlenecks and implement AI-driven automations that save hundreds of man-hours monthly, allowing your team to focus on high-value creative work.',
    features: ['LLM Workflow Integration', 'Data Extraction Automation', 'Smart Scheduling', 'Custom AI Agents'],
    icon: <Zap size={24} />
  },
  {
    id: 'ai-chatbots',
    title: 'AI Chatbot & AI Agent Setup',
    description: 'Enhance customer engagement and streamline interactions with our AI-powered chatbots. Our AI solutions work 24/7 to improve efficiency and reduce response time.',
    detailedDescription: 'The next generation of customer support is here. We build intelligent AI agents trained on your specific documentation to handle complex inquiries, qualify leads, and provide instant multi-lingual support round the clock.',
    features: ['Knowledge Base Integration', 'Lead Qualification', '24/7 Customer Support', 'Multi-channel Deployment'],
    icon: <MessageSquare size={24} />
  },
  {
    id: 'online-courses',
    title: 'Online Course Development',
    description: "Empower your brand with custom-built online courses. From curriculum design to platform setup, we handle the complete development process to help you monetize your knowledge.",
    detailedDescription: 'Turn your expertise into a scalable digital product. We design and build high-conversion LMS platforms and learning experiences that engage students and simplify content management for creators.',
    features: ['LMS Customization', 'Video Hosting Setup', 'Payment Gateway Integration', 'Student Progress Tracking'],
    icon: <BookOpen size={24} />
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    description: 'Visual storytelling and brand asset development designed to captivate your audience and strengthen your digital footprint across all platforms.',
    detailedDescription: 'Premium visuals for a premium brand. Our creative team produces cinematic video content, high-end photography, and motion graphics that communicate your brand values with surgical precision.',
    features: ['Motion Graphics', 'Cinematic Videography', 'Product Photography', '3D Visualizations'],
    icon: <Share2 size={24} />
  }
];
