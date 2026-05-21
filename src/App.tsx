/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Heart,
  Sparkles,
  Music,
  Home,
  User,
  Gamepad,
  Code,
  FolderOpen,
  Star as StarIcon,
  Mail,
  Instagram,
  Github,
  Youtube,
  Coffee,
  Moon,
  Sun,
  Play,
  Pause,
  ExternalLink,
  ChevronRight,
  Heart as HeartIcon,
} from "lucide-react";

// --- Components ---

const Sticker = ({
  icon: Icon,
  className = "",
  color = "text-brand-pink",
}: {
  icon: any;
  className?: string;
  color?: string;
}) => (
  <motion.div
    initial={{ scale: 0, rotate: -20 }}
    whileInView={{ scale: 1, rotate: 0 }}
    whileHover={{ scale: 1.2, rotate: 10 }}
    className={`absolute pointer-events-none drop-shadow-sm ${color} ${className}`}
  >
    <Icon size={24} fill="currentColor" fillOpacity={0.2} />
  </motion.div>
);

const Polaroid = ({
  src,
  caption,
  className = "",
}: {
  src: string;
  caption?: string;
  className?: string;
}) => (
  <div
    className={`p-3 bg-white shadow-xl border border-gray-100 inline-block relative transition-transform hover:rotate-1 hover:scale-105 ${className}`}
  >
    <div className="relative mb-2">
      <div className="absolute inset-0 bg-yellow-50/40 -top-3 left-1/2 -translate-x-1/2 w-16 h-6 rotate-2 pointer-events-none z-10 border border-yellow-100/30"></div>
      <img
        src={src}
        alt={caption}
        className="w-full h-44 object-cover rounded-sm"
        referrerPolicy="no-referrer"
      />
    </div>
    {caption && (
      <p className="font-serif italic text-xs text-center text-gray-400">
        {caption}
      </p>
    )}
  </div>
);

const SkillBar = ({ name, progress }: { name: string; progress: number }) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2">
      <span className="font-serif font-medium">{name}</span>
      <span className="font-hand text-lg">{progress}%</span>
    </div>
    <div className="h-2 bg-pink-100 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${progress}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="h-full bg-brand-pink"
      />
    </div>
  </div>
);

// --- Sections ---

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>(
    [],
  );
  const [typedText, setTypedText] = useState("");
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const phrases = [
    "creative mind",
    "future full stack developer (sana!?)",
    "coffee lover",
    "R&B enthusiast",
  ];

  // Dark Mode Toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Typing Effect
  useEffect(() => {
    let currentText = phrases[currentPhraseIndex];
    let charIndex = 0;
    let isDeleting = false;

    const timer = setInterval(() => {
      const phrase = phrases[currentPhraseIndex];
      if (isDeleting) {
        setTypedText(phrase.substring(0, charIndex--));
      } else {
        setTypedText(phrase.substring(0, charIndex++));
      }

      if (!isDeleting && charIndex > phrase.length) {
        setTimeout(() => (isDeleting = true), 2000);
      } else if (isDeleting && charIndex <= 0) {
        isDeleting = false;
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [currentPhraseIndex]);

  // Click Hearts
  const handleClick = (e: React.MouseEvent) => {
    const newHeart = { id: Date.now(), x: e.clientX, y: e.clientY };
    setHearts((prev) => [...prev, newHeart]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1000);
  };

  return (
    <div
      onClick={handleClick}
      className={`min-h-screen selection:bg-brand-pink/30 ${darkMode ? "bg-zinc-950 text-brand-blush" : "bg-brand-cream text-brand-ink"}`}
    >
      {/* Floating Hearts Container */}
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 1, scale: 0.5, y: heart.y }}
            animate={{ opacity: 0, scale: 1.5, y: heart.y - 100 }}
            exit={{ opacity: 0 }}
            className="fixed pointer-events-none z-50 text-brand-pink"
            style={{ left: heart.x, top: heart.y }}
          >
            <HeartIcon fill="currentColor" size={24} />
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl bg-white/60 backdrop-blur-md rounded-full shadow-sm border border-pink-100 transition-colors duration-300">
        <div className="px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-pink-300"></div>
            <span className="font-serif italic text-lg text-pink-400">
              Rachel Odulio
            </span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-[10px] uppercase font-bold tracking-widest text-pink-900/60">
            {["About", "Hobbies", "Skills", "Projects", "Contact"].map(
              (link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="hover:text-pink-500 transition-colors"
                >
                  {link}
                </a>
              ),
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setDarkMode(!darkMode);
            }}
            className="w-8 h-8 rounded-full bg-pink-50 flex items-center justify-center border border-pink-100 text-pink-400 transition-colors"
          >
            {darkMode ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen flex flex-col items-center justify-center relative"
      >
        <Sticker icon={Sparkles} className="top-1/5 left-10 rotate-12" />
        <Sticker icon={Heart} className="bottom-1/3 right-20 -rotate-6" />
        <Sticker icon={Music} className="top-1/3 right-10 rotate-45" />

        <div className="grid md:grid-cols-2 gap-12 items-center relative z-10 w-full">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <p className="text-sm md:text-base text-pink-400/70 tracking-[0.1em] font-medium bold">
                Hello, I’m
              </p>
              <h1 className="text-6xl md:text-[100px] font-serif italic text-pink-500 leading-none mb-4">
                Rachel
              </h1>
              <p className="text-xs md:text-sm text-pink-400/80 tracking-[0.3em] uppercase font-light">
                An Aspiring Full Stack Developer
              </p>
            </motion.div>

            <p className="text-lg md:text-xl max-w-md opacity-80 leading-relaxed">
              I love creating meaningful digital experiences that combine
              creativity, functionality, and personality.
            </p>

            <div className="h-10 text-brand-pink font-serif text-2xl italic">
              {typedText}
              <span className="animate-pulse">|</span>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="#about"
                className="px-8 py-2 bg-pink-400 text-white rounded-full text-xs font-bold shadow-lg shadow-pink-100 hover:bg-pink-500 transition-all"
              >
                about me
              </a>
              <a
                href="#contact"
                className="px-8 py-2 border border-pink-300 text-pink-400 rounded-full text-xs font-bold hover:bg-pink-50 transition-all"
              >
                contact me
              </a>
            </div>
          </div>

          <div className="relative h-[600px] w-full">
            <Polaroid
              src="/hsi-myPicture.jpg"
              caption="staying busy! ✨"
              className="absolute top-0 right-0 z-20 scale-100 rotate-[10deg]"
            />
            <Polaroid
              src="/picOfMeWithLaptop.jpg"
              caption="coding mood ☕"
              className="absolute bottom-0 left-0 z-10 rotate-[-15deg]"
            />
            <Polaroid
              src="/IMG_4675.jpg"
              caption="memories ♡"
              className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 z-0 rotate-[8deg] opacity-80"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="section-heading">About Me</h2>
        <div className="grid md:grid-cols-12 gap-8 mt-12">
          {/* Main Profile Card */}
          <div className="md:col-span-4 bg-white dark:bg-zinc-900 rounded-3xl p-8 shadow-md border border-pink-50 relative rotate-[-1deg]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-8 bg-yellow-50/60 backdrop-blur-sm border border-yellow-100 rotate-2 z-10"></div>
            <div className="w-full aspect-square bg-[#FFE4E8] rounded-2xl mb-6 flex items-center justify-center text-pink-300 border-4 border-white shadow-inner">
              <span className="text-5xl">
                <img src="/ccdr_2025-10-14_160329.313.jpg" alt="" />
              </span>
            </div>
            <h3 className="font-serif text-4xl italic text-pink-500 mb-2">
              Rachel
            </h3>
            <h2 className="font-serif text-1xl italic text-pink-500 mb-2">
              a.k.a Ariana Grande
            </h2>
            <p className="text-[10px] uppercase tracking-widest text-pink-400 font-bold mb-4">
              BSIT-MWA Student • Sophomore
            </p>
            <p className="text-sm leading-relaxed text-gray-500 font-medium italic">
              Blending creativity and tech at National University MOA.
              Passionate about building aesthetic digital experiences with
              personality. ♡
            </p>
            <div className="mt-8 space-y-3">
              <div className="flex justify-between items-center text-[11px] bg-pink-50 dark:bg-pink-900/10 p-3 rounded-xl">
                <span className="text-pink-400 font-bold uppercase tracking-tighter">
                  Personality
                </span>
                <span className="font-serif italic">
                  Persistent & Easygoing
                </span>
              </div>
              <div className="flex justify-between items-center text-[11px] bg-pink-50 dark:bg-pink-900/10 p-3 rounded-xl">
                <span className="text-pink-400 font-bold uppercase tracking-tighter">
                  Current Mood
                </span>
                <span className="font-serif italic">
                  Coffee, Code, Sleep, Repeat
                </span>
              </div>
            </div>
          </div>

          {/* Persona Grid */}
          <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="scrapbook-card flex flex-col items-center justify-center text-center hover:scale-105 transition-transform">
              <Coffee className="text-pink-400 mb-3" size={32} />
              <h4 className="font-serif italic font-bold">oatmilk coffee</h4>
              <p className="text-[9px] uppercase tracking-widest opacity-50 mt-1">
                healthier but ang mahal!
              </p>
            </div>
            <div className="scrapbook-card flex flex-col items-center justify-center text-center hover:rotate-3 transition-transform bg-[#FFF0E6]/30 border-orange-100">
              <span className="text-3xl mb-3">🍲</span>
              <h4 className="font-serif italic font-bold">Caldereta &</h4>
              <h4 className="font-serif italic font-bold">Kare-Kare</h4>
              <p className="text-[9px] uppercase tracking-widest opacity-50 mt-1">
                fave comfort food
              </p>
            </div>
            <div className="scrapbook-card flex flex-col items-center justify-center text-center rotate-[-2deg] hover:rotate-0 transition-transform">
              <HeartIcon
                className="text-pink-300 mb-3"
                fill="currentColor"
                size={32}
              />
              <h4 className="font-serif italic font-bold">Soft Pink</h4>
              <p className="text-[9px] uppercase tracking-widest opacity-50 mt-1">
                favorite color
              </p>
            </div>
            <div className="scrapbook-card flex flex-col items-center justify-center text-center bg-pink-50/50 border-pink-100 hover:scale-95 transition-transform">
              <span className="text-3xl mb-3">🥛</span>
              <h4 className="font-serif italic font-bold">
                Lactose Intolerant
              </h4>
              <p className="text-[9px] uppercase tracking-widest opacity-50 mt-1 text-pink-400 italic">
                "but worth it"
              </p>
            </div>

            <div className="col-span-2 md:col-span-4 bg-brand-blush/40 rounded-3xl p-8 border border-pink-100">
              <p className="text-lg opacity-80 leading-relaxed italic text-gray-600">
                "Rachel is passionate about blending creativity and technology.
                She enjoys designing aesthetic experiences while continuously
                improving her technical skills and building meaningful
                connections with people." - AI Generated to ah HAHAHAHHAH
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                {["creative", "diligent", "persistent", "easygoing"].map(
                  (trait) => (
                    <span
                      key={trait}
                      className="px-4 py-1.5 bg-white dark:bg-zinc-800 text-pink-400 text-[10px] uppercase font-bold tracking-widest rounded-full shadow-sm border border-pink-50"
                    >
                      {trait}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section
        id="hobbies"
        className="py-20 px-6 max-w-7xl mx-auto overflow-hidden"
      >
        <h2 className="section-heading">Hobbies</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {[
            {
              title: "Bead Jewelry",
              desc: "Crafting tiny artistic pieces",
              icon: "💎",
            },
            {
              title: "Painting",
              desc: "Expressing colors on canvas",
              icon: "🎨",
            },
            { title: "Dancing", desc: "Moving to the rhythm", icon: "💃" },
            { title: "Music", desc: "R&B all day every day", icon: "🎧" },
            {
              title: "Valorant",
              desc: "Aiming for that gold rank",
              icon: "🔫",
            },
            { title: "Roblox", desc: "Building imaginary worlds", icon: "🧱" },
            { title: "Sleep", desc: "Recharging my energy!", icon: "😴" },
          ].map((hobby, i) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="scrapbook-card group hover:-translate-y-2 transition-all duration-300 cursor-default"
            >
              <div className="text-4xl mb-4 group-hover:scale-125 transition-transform">
                {hobby.icon}
              </div>
              <h3 className="font-serif text-2xl italic text-brand-pink">
                {hobby.title}
              </h3>
              <p className="opacity-70 mt-2">{hobby.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-20 px-6 max-w-4xl mx-auto relative text-center"
      >
        <h2 className="section-heading">My Skills</h2>
        <div className="mt-16 text-left space-y-8">
          <SkillBar name="Java" progress={90} />
          <SkillBar name="HTML & CSS" progress={67} />
          <SkillBar name="UI/UX Design" progress={45} />
          <SkillBar name="Creativity" progress={95} />
          <SkillBar name="Communication" progress={80} />
          <SkillBar name="Teamwork" progress={92} />
        </div>
        <p className="font-hand text-3xl text-brand-pink mt-12 rotate-[-2deg]">
          still learning everyday ♡
        </p>
        <p className="font-hand text-2xl opacity-60 mt-2">
          growth over perfection duh~
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="section-heading">Projects</h2>
        <div className="mt-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="grid md:grid-cols-2 gap-12 items-center bg-white dark:bg-zinc-900 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-pink/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="space-y-6">
              <div className="inline-block px-4 py-1 bg-brand-pink text-white rounded-full text-xs font-bold uppercase tracking-widest">
                Academic Project
              </div>
              <h3 className="text-5xl font-serif">Liverary</h3>
              <p className="text-lg opacity-80 leading-relaxed">
                A beginner-friendly library management system created for
                academic purposes. Designed with organized interfaces and
                user-friendly navigation.
              </p>
              <div className="flex flex-wrap gap-4">
                {["Java", "NetBeans", "GUI"].map((tech) => (
                  <span
                    key={tech}
                    className="font-hand text-xl underline decoration-brand-pink underline-offset-4"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href="https://github.com/rachelodulio/Liverary"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-brand-pink font-bold group"
              >
                view project on GitHub
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-brand-pink/20 rounded-2xl transform rotate-3 scale-105 group-hover:rotate-6 transition-transform"></div>
              <img
                src="/LiveraryLogo.png"
                alt="Library Project"
                className="relative rounded-2xl w-full h-[250px] object-cover shadow-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Favorites Section */}
      <section id="favorites" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="section-heading">My Favorites</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          <div className="space-y-4">
            <h4 className="font-hand text-3xl text-brand-pink">Artists</h4>
            <div className="space-y-2">
              {["Ariana Grande", "Kehlani", "SZA", "Kiana Ledé"].map((a) => (
                <p
                  key={a}
                  className="font-serif italic border-b border-brand-pink/20 pb-1"
                >
                  {a}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-hand text-3xl text-brand-pink">Drinks</h4>
            <div className="space-y-2">
              {["oatmilk coffee", "ichigo matcha", "horchata"].map((d) => (
                <p
                  key={d}
                  className="font-serif italic border-b border-brand-pink/20 pb-1"
                >
                  {d}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-hand text-3xl text-brand-pink">Genres</h4>
            <div className="space-y-2">
              {["R&B", "Pop", "Jazz"].map((g) => (
                <p
                  key={g}
                  className="font-serif italic border-b border-brand-pink/20 pb-1"
                >
                  {g}
                </p>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="font-hand text-3xl text-brand-pink">Games</h4>
            <div className="space-y-2">
              {["Valorant", "Roblox", "Good Pizza"].map((g) => (
                <p
                  key={g}
                  className="font-serif italic border-b border-brand-pink/20 pb-1"
                >
                  {g}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Playlist Section */}
      <section id="playlist" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="section-heading">Mini Player</h2>
        <div className="flex flex-col md:flex-row items-center gap-12 mt-12 bg-[#1A1A1A] text-white rounded-[3rem] p-12 relative overflow-hidden shadow-2xl border border-gray-800">
          <div
            className="relative group cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              setIsPlaying(!isPlaying);
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-transparent pointer-events-none"></div>
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="w-64 h-64 bg-zinc-800 rounded-full flex items-center justify-center relative shadow-2xl border-[12px] border-zinc-900"
            >
              <div className="w-20 h-20 bg-pink-400 rounded-full border-4 border-white/20"></div>
              {/* Vinyl grooves */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute border border-white/5 rounded-full"
                  style={{ inset: `${i * 15}px` }}
                ></div>
              ))}
            </motion.div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 rounded-full">
              {isPlaying ? (
                <Pause size={48} className="text-pink-400" />
              ) : (
                <Play size={48} className="text-pink-400" />
              )}
            </div>
          </div>

          <div className="flex-1 space-y-4 w-full">
            <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-pink-400 mb-6">
              Now Spinning on Vinyl
            </p>
            {[
              {
                song: "Past Life",
                artist: "Ariana Grande",
                url: "https://www.youtube.com/watch?v=vPY97B24nC4",
              },
              {
                song: "On II U",
                artist: "Alex Isley",
                url: "https://www.youtube.com/watch?v=IRM4l6_9D7M&list=RDIRM4l6_9D7M&start_radio=1",
              },
              {
                song: "In Too Deep",
                artist: "Jacob Collier",
                url: "https://www.youtube.com/watch?v=e1kqcM2ywNM&list=RDe1kqcM2ywNM&start_radio=1",
              },
              {
                song: "Headphones On",
                artist: "Addison Rae",
                url: "https://www.youtube.com/watch?v=G0WFUDODpBc&list=RDG0WFUDODpBc&start_radio=1",
              },
            ].map((track, i) => (
              <motion.div
                key={i}
                onClick={() => window.open(track.url, "_blank")}
                whileHover={{
                  x: 10,
                  backgroundColor: "rgba(255,255,255,0.05)",
                }}
                className="flex items-center justify-between p-4 rounded-2xl transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-pink-400 group-hover:bg-pink-400 group-hover:text-white transition-colors">
                    <Music size={14} />
                  </div>
                  <div>
                    <h4 className="font-serif italic font-bold text-xl">
                      {track.song}
                    </h4>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500">
                      {track.artist}
                    </p>
                  </div>
                </div>
                <div className="text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <StarIcon size={16} fill="currentColor" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Dump */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="section-heading">Photo Dump</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-12">
          <Polaroid
            src="https://images.unsplash.com/photo-1541480601022-2308c0f02487?auto=format&fit=crop&q=80&w=300"
            className="rotate-2"
          />
          <Polaroid
            src="https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&q=80&w=300"
            className="-rotate-3 md:translate-y-8"
          />
          <Polaroid
            src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=300"
            className="rotate-[-6deg] z-10"
          />
          <Polaroid
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=300"
            className="rotate-2 md:-translate-y-4"
          />
          <Polaroid
            src="https://images.unsplash.com/photo-1492681290082-e932832941e6?auto=format&fit=crop&q=80&w=300"
            className="-rotate-2"
          />
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-32 px-6 text-center max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="font-hand text-4xl md:text-6xl text-brand-pink leading-relaxed italic"
        >
          “won't break, can't shake this fate, rewrite, deep breaths, tight
          chest, life, death, rewind”
        </motion.p>
        <p className="font-serif mt-6 opacity-60">
          — Ariana Grande, Eternal Sunshine
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 bg-pink-400 text-white rounded-[3rem] p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="space-y-10 relative z-10">
            <div className="space-y-4">
              <h2 className="font-serif italic text-6xl text-white">
                Let's connect
              </h2>
              <p className="text-pink-100 italic leading-relaxed text-lg">
                "I'm always open to new connections, collaborations, or just a
                chat about anything!"
              </p>
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                {/* Email */}
                <a
                  href="mailto:rachelodulio@gmail.com"
                  className="flex items-center gap-5 group"
                >
                  <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-white group-hover:text-pink-500 transition-all">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-pink-200">
                      Digital Mail
                    </p>
                    <p className="font-serif italic text-xl">
                      rachelodulio@gmail.com
                    </p>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/r444.che/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 group"
                >
                  <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-pink-500 group-hover:text-white transition-all">
                    <Instagram size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-pink-200">
                      Instagram Account
                    </p>
                    <p className="font-serif italic text-xl">@r444.che</p>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/rachelodulio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 group"
                >
                  <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-zinc-900 group-hover:text-white transition-all">
                    <Github size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-pink-200">
                      GitHub Account
                    </p>
                    <p className="font-serif italic text-xl">@rachelodulio</p>
                  </div>
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@rachodulio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-5 group"
                >
                  <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-red-500 group-hover:text-white transition-all">
                    {/* use react-icons OR lucide workaround */}
                    <Play size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-pink-200">
                      YouTube Channel
                    </p>
                    <p className="font-serif italic text-xl">@rachodulio</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <form
            className="space-y-6 relative z-10 bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20"
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          >
            <div className="space-y-2">
              <label className="text-[9px] uppercase font-bold tracking-[0.3em] text-pink-100 ml-2">
                your name
              </label>
              <input
                type="text"
                placeholder="Rachel Doe"
                className="w-full bg-white/20 border-b-2 border-white/30 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-all text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase font-bold tracking-[0.3em] text-pink-100 ml-2">
                your email
              </label>
              <input
                type="email"
                placeholder="rachel@digital.com"
                className="w-full bg-white/20 border-b-2 border-white/30 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-all text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase font-bold tracking-[0.3em] text-pink-100 ml-2">
                the tiny details
              </label>
              <textarea
                rows={3}
                placeholder="send a little message ♡"
                className="w-full bg-white/20 border-b-2 border-white/30 px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-white transition-all text-sm resize-none"
              ></textarea>
            </div>
            <button className="w-full py-4 bg-white text-pink-500 rounded-2xl font-bold uppercase tracking-widest text-[10px] shadow-lg hover:shadow-white/20 transition-all hover:-translate-y-1 active:scale-95">
              send message ♡
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-[11px] text-pink-300 font-bold uppercase tracking-[0.2em]">
        <div className="flex gap-8 mb-4 md:mb-0">
          <a href="#" className="hover:text-pink-500 transition-colors">
            IG / r444.che
          </a>
          <a href="#" className="hover:text-pink-500 transition-colors">
            GH / rachelodulio
          </a>
        </div>
        <div className="text-center md:text-right normal-case tracking-normal italic font-medium">
          made with coffee, music, and late-night motivation ♡
        </div>
      </footer>
    </div>
  );
}
