'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function AboutSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section id="about" ref={ref} className="section-padding bg-secondary/50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Get to know me
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6 text-left"
                    >
                        
                        <div className="space-y-4 text-gray-300 leading-relaxed">
                            <p>
                                From History major to Master&apos;s candidate at Georgia Tech 🐝, my career has been defined by a love for learning and a refusal to back down from a challenge.
                            </p>
                            <p>
                                I began my tech journey as a self-taught QA Engineer in 2016. Since then, I&apos;ve dedicated myself to mastering the craft, earning a second degree in Computer Science while working full-time. Most recently, I was a Software Engineer at Whissle, Inc., where I helped build the future of speech recognition. My expertise includes:
                            </p>
                            <ul className="list-disc list-inside text-gray-300">
                                <li><b>Full Stack Development</b>: Building scalable, end-to-end solutions.</li>
                                <li><b>DevOps & Infrastructure</b>: Optimizing cloud CI/CD pipelines.</li>
                                <li><b>Quality Engineering</b>: Quality software above all else.</li>
                            </ul>
                            <p>
                                When I&apos;m not coding or studying, I&apos;m looking for new ways to adapt, evolve, and push the boundaries of what I can build.
                            </p>
                        </div>

                        <div className="space-y-4 text-gray-300 leading-relaxed">
                            <p>
                                Connect with me at the links below! 🤝
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="relative"
                    >
                        <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl p-8 backdrop-blur-sm">
                            <div className="space-y-4">
                                {/* Skills */}
                                <div className="flex items-center space-x-3">
                                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                                    <span className="text-white font-semibold">Skills</span>
                                </div>
                                <p className="text-gray-300">Java, Spring Boot, PostgreSQL, TypeScript,<br />Node.js, Python, Full Stack Development,<br />Software Testing, CI/CD Pipelines</p>
                                
                                {/* Experience */}
                                <div className="flex items-center space-x-3 mt-6">
                                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                                    <span className="text-white font-semibold">Experience</span>
                                </div>
                                <p className="text-gray-300"><b>WHISSLE, INC.</b><br/>Software Engineer [2025 - 2025]</p>
                                <p className="text-gray-300"><b>INTERACTIONS, LLC</b><br/>Associate Application Developer [2022 - 2024]<br/>Software QA Engineer [2016 - 2022]</p>

                                {/* Education */}
                                <div className="flex items-center space-x-3 mt-6">
                                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                                    <span className="text-white font-semibold">Education</span>
                                </div>
                                <p className="text-gray-300"><b>Georgia Institute of Technology</b><br/>MS - Computer Science [Expected 2026]</p>
                                <p className="text-gray-300"><b>Austin Community College</b><br/>AS - Computer Science [2020]</p>
                                <p className="text-gray-300"><b>University of Texas at Austin</b><br/>BA - History [2014]</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};