"use client";

import { Gauge, FileCode, Palette, Zap } from 'lucide-react';
import React, { useState } from 'react';
import Title from './Title';
import ScrollReveal from './ScrollReveal';

const Features = () => {
    const [hoveredIndex, setHoveredIndex] = useState(0);

    const featuresList = [
        {
            icon: Gauge,
            title: "ATS Score Checker",
            description: "Get real-time ATS compatibility ratings, keyword match analysis, and smart suggestions to easily pass automated screening filters.",
            borderHover: "group-hover:border-violet-300",
            bgHover: "group-hover:bg-violet-100",
            activeBorder: "border-violet-300 bg-violet-100",
            iconColor: "stroke-violet-600",
        },
        {
            icon: FileCode,
            title: "LaTeX Code Resume",
            description: "Generate beautifully structured LaTeX resumes with academic-grade precision, clean typographic hierarchy, and instant PDF compilation.",
            borderHover: "group-hover:border-green-300",
            bgHover: "group-hover:bg-green-100",
            activeBorder: "border-green-300 bg-green-100",
            iconColor: "stroke-green-600",
        },
        {
            icon: Palette,
            title: "Fully Customizable",
            description: "Personalize your layout with custom accent colors, interchangeable modern templates, flexible sections, and tailored typography.",
            borderHover: "group-hover:border-orange-300",
            bgHover: "group-hover:bg-orange-100",
            activeBorder: "border-orange-300 bg-orange-100",
            iconColor: "stroke-orange-600",
        }
    ];

    return (
        <div id='features' className='flex flex-col items-center my-10 scroll-mt-12'>
            <ScrollReveal animation="fade-up" className="flex flex-col items-center">
                <div className="flex items-center gap-2 text-sm text-green-600 bg-green-400/10 rounded-full px-6 py-1.5">
                    <Zap width={14} />
                    <span>Smart Features</span>
                </div>
                <Title
                    title='Everything You Need to Get Hired'
                    description='Create, optimize, and customize job-winning resumes tailored to industry standards and hiring managers.'
                />
            </ScrollReveal>

            <div className="flex flex-col md:flex-row items-center xl:-mt-10 overflow-hidden">
                <ScrollReveal animation="fade-right" delay={150} className="max-w-2xl w-full xl:-ml-32">
                    <img
                        className="w-full"
                        src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/group-image-1.png"
                        alt="Resume features preview"
                    />
                </ScrollReveal>

                <div className="px-4 md:px-0 space-y-2">
                    {featuresList.map((feature, idx) => {
                        const Icon = feature.icon;
                        const isActive = hoveredIndex === idx;
                        return (
                            <ScrollReveal key={idx} animation="fade-left" delay={idx * 120}>
                                <div
                                    onMouseEnter={() => setHoveredIndex(idx)}
                                    className="flex items-center justify-center gap-6 max-w-md group cursor-pointer"
                                >
                                    <div
                                        className={`p-6 border border-transparent ${feature.borderHover} ${feature.bgHover} flex gap-4 rounded-xl transition-all duration-200 w-full ${
                                            isActive ? feature.activeBorder : ''
                                        }`}
                                    >
                                        <Icon className={`size-6 shrink-0 ${feature.iconColor}`} />
                                        <div className="space-y-1">
                                            <h3 className="text-base font-semibold text-slate-800">{feature.title}</h3>
                                            <p className="text-sm text-slate-600 max-w-xs leading-relaxed">{feature.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </ScrollReveal>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Features;
