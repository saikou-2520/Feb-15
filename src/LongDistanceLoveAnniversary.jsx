import React, { useState, useEffect } from 'react';
import { Heart, Send, ChevronRight, ChevronLeft, Sparkles, Music, Share2, X, MapPin, Video } from 'lucide-react';

export default function LongDistanceLoveAnniversary() {
    const [showPopup, setShowPopup] = useState(true);
    const [activeTab, setActiveTab] = useState('home');
    const [messages, setMessages] = useState([
        { id: 1, author: 'You', text: 'Happy 1st Anniversary! You make every day special.', date: '2025-02-15' },
        { id: 2, author: 'Her', text: 'To my love - best year of my life with you! 💕', date: '2025-02-15' }
    ]);
    const [newMessage, setNewMessage] = useState('');
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

    const [particles, setParticles] = useState([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    // Generate floating particles
    useEffect(() => {
        const generatedParticles = Array.from({ length: 30 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 5,
            duration: 8 + Math.random() * 4
        }));
        setParticles(generatedParticles);
    }, []);

    // Mouse tracking
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const nextAnniversary = new Date('2026-02-15');

    const storyMilestones = [
        {
            date: '2024-01-20',
            title: 'The Day You Messaged Me First❤️',
            description: 'From that day, I carried a small hope in my heart.A simple message turned into something I waited for every night.I did not know where it would lead.I only knew it felt different.',
            emoji: '📱',
            color: 'from-cyan-400 to-blue-500'
        },
        {
            date: '2025-01-11',
            title: 'First Physical Touch',
            description: 'At the Colours event, I touched you for the first time.I do not know what it was.Something I could not explain.A feeling I had never felt before.💖',
            emoji: '🤝',
            color: 'from-purple-400 to-indigo-500'
        },
        {
            date: '2025-02-15',
            title: 'Proposal Day - 11:14PM',
            description: 'That day, I asked you to be mine❤️My heart was racing, but my feelings were clear , When you said yes, everything felt complete 🤍',
            emoji: '💍',
            color: 'from-purple-400 to-indigo-500'
        },
        {
            date: '2025-03-17',
            title: 'First Online Movie Date',
            description: 'For the first time, we watched a Korean series together, Same scenes, same smiles, even from different places,It felt like we were sitting side by side ✨',
            emoji: '🎬',
            color: 'from-orange-400 to-red-500'
        },
        {
            date: '2025-10-19',
            title: 'First Online Kiss',
            description: 'That day, you gave me a kiss on video 😘 Even now, it stays fresh in my mind, I still smile when I think about it 💕',
            emoji: '💋',
            color: 'from-pink-400 to-rose-500'
        },
        {
            date: '2026-01-01',
            title: '1st New Year Together',
            description: 'You were in your home.I was in mine.We could not be together, and it hurt 💔 Still, we celebrated the new year for our life ahead 💫 One day, we will stand side by side at midnight ✨New year with your life partner feels different 🤍',
            emoji: '🎆',
            color: 'from-green-400 to-emerald-500'
        },
        {
            date: '2026-02-15',
            title: '1 Year Completed',
            description: 'One full year of us ❤️Full of video calls, laughs, small fights, and sweet goodnight kisses 💞Late night talks and early morning messages 💬Every day with you meant something special ✨',
            emoji: '🎉',
            color: 'from-pink-400 to-rose-500'
        }
    ];

    const photos = [
        {
            id: 1,
            title: 'Our First Video Call',
            category: 'long-distance',
            image: '/memories/1.jpg',
            color: 'from-pink-500 via-red-500 to-orange-500'
        },
        {
            id: 2,
            title: 'Video Date Night',
            category: 'memories',
            image: '/memories/2.jpg',
            color: 'from-blue-500 via-purple-500 to-pink-500'
        },
        {
            id: 3,
            title: 'Meeting For Real',
            category: 'meeting',
            image: '/memories/3.jpg',
            color: 'from-yellow-400 via-pink-500 to-red-500'
        },
        {
            id: 4,
            title: 'Sunset Apart Together',
            category: 'long-distance',
            image: '/memories/4.jpg',
            color: 'from-orange-400 via-red-500 to-purple-500'
        },
        {
            id: 5,
            title: 'Time Zone Love',
            category: 'memories',
            image: '/memories/5.jpg',
            color: 'from-green-400 via-cyan-400 to-blue-500'
        },
        {
            id: 6,
            title: 'Fav Image',
            category: 'meeting',
            image: '/memories/6.jpg',
            color: 'from-teal-400 via-cyan-400 to-sky-500'
        }
    ];


    const handleSendMessage = () => {
        if (newMessage.trim()) {
            const message = {
                id: messages.length + 1,
                author: 'You',
                text: newMessage,
                date: new Date().toISOString().split('T')[0]
            };
            setMessages([...messages, message]);
            setNewMessage('');
        }
    };



    const nextPhoto = () => setCurrentPhotoIndex((currentPhotoIndex + 1) % photos.length);
    const prevPhoto = () => setCurrentPhotoIndex((currentPhotoIndex - 1 + photos.length) % photos.length);

    return (
        <div className="min-h-screen overflow-hidden bg-black text-white">
            {/* Animated Background */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />

                {/* Floating Particles */}
                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                        style={{
                            left: `${particle.left}%`,
                            top: '-10px',
                            opacity: 0.6,
                            animation: `float ${particle.duration}s linear ${particle.delay}s infinite`,
                            boxShadow: '0 0 10px rgba(34, 211, 238, 0.8)'
                        }}
                    />
                ))}

                {/* Gradient Orbs */}
                <div className="absolute top-20 right-20 w-96 h-96 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full blur-3xl opacity-20 animate-pulse" />
                <div className="absolute bottom-40 left-20 w-96 h-96 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            {/* POPUP - Opening Animation */}
            {showPopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                        onClick={() => setShowPopup(false)}
                        style={{ animation: 'fade-in 0.4s ease-out' }}
                    />

                    {/* Popup Content */}
                    <div
                        className="relative bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 border-2 border-cyan-400/50 rounded-3xl p-8 md:p-12 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto"
                        style={{ animation: 'popup-bounce 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setShowPopup(false)}
                            className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-all"
                        >
                            <X className="w-6 h-6 text-white" />
                        </button>

                        {/* Animated Background Elements */}
                        <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-pink-500/20 to-cyan-500/20 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />

                        {/* Content */}
                        <div className="relative space-y-8 text-center">
                            {/* Header */}
                            <div className="space-y-4">
                                <div className="flex justify-center gap-2 text-5xl animate-bounce" style={{ animationDelay: '0s' }}>
                                    <span>💕</span>
                                    <span style={{ animationDelay: '0.1s' }}>✨</span>
                                    <span style={{ animationDelay: '0.2s' }}>💕</span>
                                </div>

                                <h1 className="text-5xl md:text-6xl font-black leading-tight">
                                    <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                        1 Year of Love
                                    </span>
                                    <br />
                                    <span className="text-white">Across the Miles</span>
                                </h1>
                            </div>

                            {/* Distance Theme Message */}
                            <div className="space-y-4 bg-black/40 backdrop-blur border border-white/10 rounded-2xl p-6">
                                <div className="flex justify-center gap-2 mb-4">
                                    <MapPin className="w-6 h-6 text-cyan-400" />
                                    <Video className="w-6 h-6 text-pink-400" />
                                    <MapPin className="w-6 h-6 text-cyan-400" />
                                </div>

                                <p className="text-lg text-gray-300 leading-relaxed">
                                    We've proven that <span className="font-bold text-cyan-400">distance is just a number</span> when love is this strong.
                                </p>

                                <p className="text-xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                                    Tonight, we celebrate 365 days together online and offline
                                </p>

                                <p className="text-gray-400 italic">
                                    Miles apart, but hearts are closer than ever 💞
                                </p>
                            </div>

                            {/* Celebration Plan */}
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-gradient-to-br from-pink-500/20 to-pink-600/10 border border-pink-400/30 rounded-xl p-4">
                                    <p className="text-2xl mb-2">📱</p>
                                    <p className="font-bold text-pink-300">Video Call Date</p>
                                    <p className="text-sm text-gray-300 mt-2">Special dinner date on video call</p>
                                </div>

                                <div className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/10 border border-cyan-400/30 rounded-xl p-4">
                                    <p className="text-2xl mb-2">💌</p>
                                    <p className="font-bold text-cyan-300">Love Letters</p>
                                    <p className="text-sm text-gray-300 mt-2">Share your feelings in this space</p>
                                </div>

                                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-400/30 rounded-xl p-4">
                                    <p className="text-2xl mb-2">🎞️</p>
                                    <p className="font-bold text-purple-300">Memory Gallery</p>
                                    <p className="text-sm text-gray-300 mt-2">Relive your favorite moments</p>
                                </div>
                                <div className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 border border-purple-400/30 rounded-xl p-4">
                                    <p className="text-2xl mb-2"></p>
                                    <p className="font-bold text-purple-300">Movie Date</p>
                                    <p className="text-sm text-gray-300 mt-2">Natho Maghadheraa Movie chudavaa</p>
                                </div>


                            </div>

                            {/* Long Distance Stats */}
                            <div className="grid grid-cols-3 gap-4 py-6 border-t border-white/10">
                                <div className="text-center">
                                    <p className="text-3xl font-black bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                                        365
                                    </p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wider">Days Together</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                        ∞
                                    </p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wider">Video Calls</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                                        0
                                    </p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wider">Doubts Left</p>
                                </div>
                            </div>

                            {/* CTA Button */}
                            <button
                                onClick={() => setShowPopup(false)}
                                className="w-full py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-600 hover:via-purple-600 hover:to-cyan-600 text-white font-bold text-lg rounded-2xl transition-all transform hover:scale-105 shadow-xl shadow-pink-500/50 group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-pink-400 opacity-0 group-hover:opacity-20 transition-opacity" />
                                <span className="relative flex items-center justify-center gap-2">
                                    Celebrate Together
                                    <Heart className="w-5 h-5" />
                                </span>
                            </button>

                            {/* Tagline */}
                            <p className="text-sm text-gray-400">
                                Distance made us stronger. Love made us unstoppable. 💕
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <header className="relative z-40 backdrop-blur-md bg-black/30 border-b border-white/10 sticky top-0">
                <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Heart className="w-10 h-10 text-red-500 fill-red-500 animate-pulse" />
                            <Sparkles className="absolute -top-1 -right-1 w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '3s' }} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                LONG DISTANCE
                            </h1>
                            <p className="text-xs text-cyan-400 font-mono">LOVE NEVER FADES • DISTANCE IS TEMPORARY</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-lg font-bold text-pink-400">1st ANNIVERSARY</p>
                        <p className="text-xs text-gray-400">February 15, 2026</p>
                    </div>
                </div>
            </header>

            {/* Navigation */}
            <nav className="relative z-40 backdrop-blur-md bg-black/30 border-b border-white/10 overflow-x-auto">
                <div className="max-w-7xl mx-auto px-4 flex gap-2 py-4">
                    {[
                        { id: 'home', label: 'Home', icon: '🏠' },
                        { id: 'story', label: 'Our Story', icon: '📖' },
                        { id: 'gallery', label: 'Memories', icon: '🎞️' },
                        { id: 'messages', label: 'Messages', icon: '💌' },

                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition-all duration-300 relative group ${activeTab === tab.id
                                ? 'text-white'
                                : 'text-gray-300 hover:text-white'
                                }`}
                        >
                            <div className={`absolute inset-0 rounded-full transition-all duration-300 ${activeTab === tab.id
                                ? 'bg-gradient-to-r from-pink-500 to-cyan-500 opacity-100'
                                : 'bg-gradient-to-r from-pink-500 to-cyan-500 opacity-0 group-hover:opacity-20'
                                }`} />
                            <span className="relative flex items-center gap-2">
                                {tab.icon} {tab.label}
                            </span>
                        </button>
                    ))}
                </div>
            </nav>

            {/* Main Content */}
            <main className="relative z-10 max-w-7xl mx-auto px-4 py-12">
                {/* HOME TAB */}
                {activeTab === 'home' && (
                    <div className="space-y-16">
                        {/* Hero Section */}
                        <div className="grid md:grid-cols-2 gap-12 items-center py-12">
                            <div className="space-y-6">
                                <div className="space-y-4">
                                    <h2 className="text-6xl md:text-7xl font-black leading-tight">
                                        <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                            Miles Apart
                                        </span>
                                        <br />
                                        <span className="text-white">Hearts Together </span>
                                    </h2>
                                    <p className="text-xl text-gray-300 leading-relaxed">
                                        One year of turning distance into strength 🤝
                                        Late night calls. Early morning messages. Endless memories 💬
                                        We proved love grows stronger with time 💖
                                        One year down.
                                        Forever to go ✨
                                    </p>
                                </div>

                                <div className="flex gap-4 pt-6">
                                    <button
                                        onClick={() => setActiveTab('story')}
                                        className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-full font-bold transition-all transform hover:scale-105 shadow-xl shadow-pink-500/50"
                                    >
                                        Read Our Story
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('gallery')}
                                        className="px-8 py-4 border-2 border-cyan-400 hover:bg-cyan-400/10 rounded-full font-bold transition-all transform hover:scale-105"
                                    >
                                        View Memories
                                    </button>
                                </div>
                            </div>

                            {/* Animated Heart Grid */}
                            <div className="relative h-96">
                                <div className="absolute inset-0 grid grid-cols-3 gap-4">
                                    {Array.from({ length: 9 }).map((_, i) => {
                                        const gridImage = `/memories/grid${i + 1}.jpg`;
                                        return (
                                            <div
                                                key={i}
                                                className="bg-gradient-to-br from-pink-500/20 to-purple-600/20 rounded-2xl backdrop-blur border border-white/10 flex items-center justify-center transform transition-all overflow-hidden relative"
                                                style={{
                                                    animation: `float-item 3s ease-in-out ${i * 0.2}s infinite`,
                                                    perspective: '1000px'
                                                }}
                                            >
                                                <div className="absolute inset-0 bg-black/30 z-10" />
                                                <img
                                                    src={gridImage}
                                                    alt={`Memory ${i + 1}`}
                                                    className="w-full h-full object-cover absolute inset-0 opacity-80"
                                                    onError={(e) => {
                                                        e.target.style.display = 'none'; // Hide if image load fails
                                                    }}
                                                />
                                                <div className="relative z-20" style={{
                                                    animation: `spin-slow 4s linear ${i * 0.3}s infinite`
                                                }}>
                                                    <Heart className="w-8 h-8 text-pink-400 drop-shadow-lg" />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Distance Stats */}
                        <div className="grid md:grid-cols-4 gap-6">
                            {[
                                { label: 'Months Apart', value: '12', icon: '📅', color: 'from-pink-500 to-red-600' },
                                { label: 'Video Calls', value: '∞', icon: '📱', color: 'from-purple-500 to-pink-600' },
                                { label: 'Time Zone Gaps', value: '∞', icon: '🌍', color: 'from-cyan-500 to-blue-600' },
                                { label: 'Love Multiplied', value: '∞', icon: '💕', color: 'from-orange-500 to-pink-600' }
                            ].map((stat, i) => (
                                <div
                                    key={i}
                                    className="group relative"
                                    style={{
                                        animation: `slide-up 0.8s ease-out ${i * 0.1}s both`
                                    }}
                                >
                                    <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-2xl opacity-0 group-hover:opacity-50 transition-opacity blur`} />
                                    <div className="relative bg-black/80 backdrop-blur border border-white/10 rounded-2xl p-6 group-hover:border-cyan-400/50 transition-all">
                                        <p className="text-4xl mb-2">{stat.icon}</p>
                                        <p className="text-3xl font-black text-transparent bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text">
                                            {stat.value}
                                        </p>
                                        <p className="text-gray-400 text-sm mt-2">{stat.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Long Distance Benefits */}
                        <div className="bg-gradient-to-r from-black/60 to-black/40 backdrop-blur border border-white/10 rounded-2xl p-8 space-y-6">
                            <h3 className="text-2xl font-bold text-white">What Long Distance Taught Us</h3>
                            <div className="grid md:grid-cols-2 gap-6">
                                {[
                                    { icon: '💪', title: 'Stronger Bond', desc: 'We communicate more, listen better, and love deeper' },
                                    { icon: '⏰', title: 'Quality Time', desc: 'Every moment counts when time is limited' },
                                    { icon: '🎯', title: 'Clear Goals', desc: 'We know exactly what we\'re fighting for' },
                                    { icon: '✈️', title: 'Amazing Reunions', desc: 'Every visit feels like falling in love again' }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4">
                                        <span className="text-3xl">{item.icon}</span>
                                        <div>
                                            <p className="font-bold text-white">{item.title}</p>
                                            <p className="text-gray-400 text-sm">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* STORY TAB */}
                {activeTab === 'story' && (
                    <div className="space-y-12">
                        <div className="text-center space-y-4 mb-16">
                            <h2 className="text-5xl md:text-6xl font-black">
                                <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                    Our Love Story
                                </span>
                            </h2>
                            <p className="text-gray-300 text-lg">From first video call to forever, despite the distance</p>
                        </div>

                        {/* Timeline */}
                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-pink-500 via-purple-500 to-cyan-500" />

                            <div className="space-y-12">
                                {storyMilestones.map((milestone, index) => (
                                    <div
                                        key={index}
                                        className={`flex gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                                        style={{
                                            animation: `fade-in-up 0.8s ease-out ${index * 0.2}s both`
                                        }}
                                    >
                                        {/* Content */}
                                        <div className="flex-1">
                                            <div className="group">
                                                <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur" />
                                                <div className="relative bg-black/60 backdrop-blur border border-white/10 group-hover:border-cyan-400/50 rounded-2xl p-8 transition-all transform group-hover:scale-105">
                                                    <div className="flex items-start gap-4 mb-4">
                                                        <span className="text-5xl">{milestone.emoji}</span>
                                                        <div>
                                                            <h3 className="text-2xl font-bold text-white">{milestone.title}</h3>
                                                            <p className="text-sm text-cyan-400 font-mono">{milestone.date}</p>
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-300 leading-relaxed">{milestone.description}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Center Dot */}
                                        <div className="flex-shrink-0 w-16 flex items-center justify-center">
                                            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full shadow-lg shadow-pink-500/50 relative">
                                                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-cyan-500 rounded-full animate-ping" />
                                            </div>
                                        </div>

                                        {/* Spacer */}
                                        <div className="flex-1" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* GALLERY TAB */}
                {activeTab === 'gallery' && (
                    <div className="space-y-12">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl md:text-6xl font-black">
                                <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                    Our Memories
                                </span>
                            </h2>
                            <p className="text-gray-300">Moments that made the distance disappear</p>
                        </div>

                        {/* Featured Photo */}
                        <div className="space-y-6">
                            <div className="group relative overflow-hidden rounded-3xl">
                                <div className="absolute inset-0 bg-gradient-to-br from-pink-500/30 to-cyan-500/30 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                                {photos[currentPhotoIndex].image ? (
                                    <div
                                        className="rounded-3xl h-96 shadow-2xl overflow-hidden relative"
                                        style={{
                                            animation: 'scale-in 0.6s ease-out',
                                            perspective: '1000px'
                                        }}
                                    >
                                        <div className="absolute inset-0 bg-black/40 z-10" />
                                        <img
                                            src={photos[currentPhotoIndex].image}
                                            alt={photos[currentPhotoIndex].title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white z-20 p-6">
                                            <h3 className="text-4xl font-black mb-2 drop-shadow-lg">{photos[currentPhotoIndex].title}</h3>
                                            <p className="text-xl uppercase tracking-widest opacity-90 drop-shadow-md">{photos[currentPhotoIndex].category}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div
                                        className={`bg-gradient-to-br ${photos[currentPhotoIndex].color} rounded-3xl h-96 shadow-2xl flex items-center justify-center overflow-hidden relative`}
                                        style={{
                                            animation: 'scale-in 0.6s ease-out',
                                            perspective: '1000px'
                                        }}
                                    >
                                        <div className="text-center text-white z-20">
                                            <div className="text-6xl mb-4 animate-bounce">📸</div>
                                            <h3 className="text-3xl font-bold">{photos[currentPhotoIndex].title}</h3>
                                            <p className="mt-3 text-lg opacity-75">{photos[currentPhotoIndex].category.toUpperCase()}</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Navigation */}
                            <div className="flex justify-between items-center">
                                <button
                                    onClick={prevPhoto}
                                    className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 flex items-center justify-center transition-all transform hover:scale-110 shadow-lg shadow-pink-500/50"
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>

                                <div className="text-center">
                                    <p className="text-2xl font-bold text-cyan-400">{currentPhotoIndex + 1}</p>
                                    <p className="text-gray-400 text-sm">of {photos.length}</p>
                                </div>

                                <button
                                    onClick={nextPhoto}
                                    className="w-12 h-12 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 flex items-center justify-center transition-all transform hover:scale-110 shadow-lg shadow-cyan-500/50"
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>
                            </div>
                        </div>

                        {/* Photo Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                            {photos.map((photo, index) => (
                                <div
                                    key={photo.id}
                                    onClick={() => setCurrentPhotoIndex(index)}
                                    className="group cursor-pointer relative overflow-hidden rounded-2xl"
                                    style={{
                                        animation: `slide-up 0.6s ease-out ${index * 0.1}s both`
                                    }}
                                >
                                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-all z-10" />
                                    {photo.image ? (
                                        <div className="relative h-48 rounded-2xl overflow-hidden transform group-hover:scale-105 transition-transform duration-500">
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                                            <img
                                                src={photo.image}
                                                alt={photo.title}
                                                className="w-full h-full object-cover"
                                            />
                                            <div className="absolute bottom-0 left-0 right-0 p-4 z-20 text-center">
                                                <p className="text-white font-bold text-sm drop-shadow-md line-clamp-1">{photo.title}</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div
                                            className={`bg-gradient-to-br ${photo.color} rounded-2xl h-48 flex items-center justify-center overflow-hidden relative transform group-hover:scale-110 transition-transform`}
                                        >
                                            <div className="text-center text-white">
                                                <p className="text-2xl font-bold">{photo.title}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* MESSAGES TAB */}
                {activeTab === 'messages' && (
                    <div className="space-y-8 max-w-3xl mx-auto">
                        <div className="text-center space-y-4 mb-12">
                            <h2 className="text-5xl md:text-6xl font-black">
                                <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                                    Love Letters
                                </span>
                            </h2>
                            <p className="text-gray-300">Words sent across the miles, straight to the heart</p>
                        </div>

                        {/* Messages */}
                        <div className="space-y-6 max-h-96 overflow-y-auto pb-6">
                            {messages.map((msg, index) => (
                                <div
                                    key={msg.id}
                                    className={`group relative ${msg.author === 'You' ? 'ml-8' : 'mr-8'}`}
                                    style={{
                                        animation: `fade-in-up 0.6s ease-out ${index * 0.1}s both`
                                    }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-cyan-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur" />
                                    <div className={`relative bg-black/60 backdrop-blur border border-white/10 group-hover:border-cyan-400/50 rounded-2xl p-6 transition-all transform group-hover:scale-102`}>
                                        <div className="flex justify-between items-start mb-3">
                                            <span className="font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                                                {msg.author}
                                            </span>
                                            <span className="text-xs text-gray-500 font-mono">{msg.date}</span>
                                        </div>
                                        <p className="text-gray-200 leading-relaxed">{msg.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Message Input */}
                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/30 to-cyan-500/30 rounded-2xl opacity-0 group-focus-within:opacity-100 transition-opacity blur" />
                            <div className="relative bg-black/60 backdrop-blur border border-white/10 group-focus-within:border-cyan-400/50 rounded-2xl p-4 transition-all">
                                <div className="flex gap-3">
                                    <input
                                        type="text"
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                        placeholder="Send love across the miles... 💕"
                                        className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none"
                                    />
                                    <button
                                        onClick={handleSendMessage}
                                        className="px-4 py-2 bg-gradient-to-r from-pink-500 to-cyan-500 hover:from-pink-600 hover:to-cyan-600 rounded-lg font-bold transition-all transform hover:scale-105 flex items-center gap-2"
                                    >
                                        <Send className="w-4 h-4" />
                                        Send
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


            </main>

            {/* Footer */}
            <footer className="relative z-20 border-t border-white/10 backdrop-blur-md bg-black/30 mt-20">
                <div className="max-w-7xl mx-auto px-4 py-12 text-center space-y-4">
                    <p className="text-2xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                        DISTANCE MADE US STRONGER
                    </p>
                    <p className="text-gray-400">1 Year Together • Across All Miles • Forever Closer</p>
                    <div className="flex justify-center gap-4 text-2xl pt-4">
                        💕 📱 💬 ✈️ 💞
                    </div>
                </div>
            </footer>

            {/* Animations */}
            <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) translateX(var(--tx, 0px));
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(100vh) translateX(var(--tx, 0px));
            opacity: 0;
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce-in {
          from {
            opacity: 0;
            transform: scale(0.3) rotateZ(-10deg);
          }
          to {
            opacity: 1;
            transform: scale(1) rotateZ(0deg);
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotateZ(0deg);
          }
          to {
            transform: rotateZ(360deg);
          }
        }

        @keyframes float-item {
          0%, 100% {
            transform: translateY(-10px) rotateZ(-5deg);
          }
          50% {
            transform: translateY(10px) rotateZ(5deg);
          }
        }

        @keyframes popup-bounce {
          0% {
            opacity: 0;
            transform: scale(0.5) rotateY(20deg);
          }
          50% {
            transform: scale(1.05) rotateY(0deg);
          }
          100% {
            opacity: 1;
            transform: scale(1) rotateY(0deg);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .group:hover .group-hover\\:scale-102 {
          transform: scale(1.02);
        }

        .group:focus-within .group-focus-within\\:opacity-100 {
          opacity: 1;
        }
      `}</style>
        </div>
    );
}
