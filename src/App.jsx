/**
 * @file App.jsx
 * @description ClanWars - Cinematic Noir & Liquid Motion Awwwards Edition
 * @author Cleanlystudio
 * @version 5.0.0
 */
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const teamsData = [
  { name: "Oggh", points: 27, matches: 3, members: ["OGGHWASHED", "naktastycroustyy", "Oxiozzz", "haribc", "karxmel", "Yami2027", "0__f", "hunterarthur2013", "iScortz_", "xLgm", "Mzthys"] },
  { name: "Eventually", points: 17, matches: 2, members: ["Baackk", "banzi07", "Sxkurajima", "Moutxrdos", "Azerdium", "maskapa", "gimages", "loukman", "Baston", "SoyzV2", "86nab"] },
  { name: "France de Vichy", points: 13, matches: 2, members: ["neyzehh", "GonFreec", "docteurcharly", "Zollowvlk", "Nathook", "bardellapvp08", "FrozenVVS", "DEXYO", "CHEATmaxxx", "daislylhc", "Turkas", "Deffensive", "Wiesey", "veyrode"] },
  { name: "Azuria", points: 17, matches: 4, members: ["ZeYkow", "un_mex", "noxuuzou_", "_Nexyt87", "Comezanzibar", "KryosW", "wekyuzura", "agentad", "Frxch", "Miilaan", "Ayxnooo", "1Kenzooo", "_Olaff", "_Luzzofy"] },
  { name: "RoyalFlush", points: 20, matches: 3, members: ["BogenTV", "Maikizwergihq", "Maikiim", "X_sus", "Kyuden_", "Latzerus", "Hotkeygod", "Rodspm", "myuo", "ajstyls", "Tschougl", "Reii", "qVarious", "SmOkeyinsallah", "BOgeninsallah"] },
  { name: "Blatt", points: 11, matches: 2, members: ["UHCWorld", "Opatate", "77Yanis", "yoounsito", "WshUzzzi", "Flashezd", "DB41", "_sixela", "Cookixgoat", "By7h00m4s", "WshElias", "Ipsyse", "FRXCHE2025"] },
  { name: "Dwc", points: 19, matches: 4, members: ["loputislavikeu", "SamXDDDDD", "BestWWDucky", "Jircraftplaystv", "Diegzcrpl", "ColorfulDrugs", "naosin", "davidkli", "RealFrosters", "InschOhneHose", "catisbetter", "Pavel67522", "PurdnezZz"] },
  { name: "Capone", points: 10, matches: 2, members: ["EDERMILITA0", "0bx", "Aurity", "Vinc_6", "npepe", "SoupyyyDE", "elias7capone", "TiwP", "SminoPro3500", "sholny", "krild", "Tayomo", "inschhd"] },
  { name: "Wolf", points: 10, matches: 3, members: ["Luxemburger", "Javix01", "Liiinex", "bluwish", "402", "PrayToCyrinox", "xBeastPlayzZz", "LujkYyYyYyYyYyYy", "wayxolkujow", "InschOhneHose", "elias7capone"] },
  { name: "Ahlazlar", points: 3, matches: 3, members: ["vhuzi", "kaurend", "asaprxcky", "morneth", "aneksu", "mochyra", "swornyravend"] },
];

const sortedTeams = [...teamsData].sort((a, b) => {
  if (b.points !== a.points) return b.points - a.points;
  return a.matches - b.matches;
});

const getHeadUrl = (username) => `https://mc-heads.net/avatar/${username}/100`;

const CinematicBackground = () => (
  <div className="fixed inset-0 z-0 bg-[#050505] pointer-events-none">
    <div className="absolute inset-0 opacity-[0.12] mix-blend-overlay">
      <svg className="w-full h-full">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </div>
    <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-gradient-to-t from-[#0a0a0a] to-transparent" />
  </div>
);

function Spotlight({ children, className = "" }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={cn(
        "group relative border border-white/5 bg-neutral-900/30 overflow-hidden",
        className
      )}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.1),
              transparent 80%
            )
          `,
        }}
      />
      {children}
    </div>
  );
}

const TeamRow = ({ team, index, onSelect }) => {
  return (
    <motion.div
      layoutId={`card-${team.name}`}
      onClick={onSelect}
      className="group relative w-full cursor-pointer mb-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Spotlight className="rounded-xl backdrop-blur-sm transition-colors hover:bg-white/[0.02]">
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-8 z-10">
            <span
              className={cn(
                "text-4xl font-black italic tracking-tighter w-16 opacity-30 group-hover:opacity-100 transition-opacity duration-500",
                index === 0 ? "text-white" : "text-neutral-500"
              )}
            >
              {index + 1 < 10 ? `0${index + 1}` : index + 1}
            </span>

            <div className="flex flex-col">
              <motion.h3
                layoutId={`title-${team.name}`}
                className="text-2xl font-bold text-white tracking-tight group-hover:tracking-wide transition-all duration-500"
              >
                {team.name}
              </motion.h3>
              <motion.span
                layoutId={`subtitle-${team.name}`}
                className="text-xs text-neutral-500 uppercase tracking-widest font-mono mt-1"
              >
                {team.members.length} OPS &bull; {team.matches} MATCHS
              </motion.span>
            </div>
          </div>

          <div className="flex items-center gap-6 z-10">
            <div className="text-right">
              <span className="block text-3xl font-bold text-white tabular-nums tracking-tight">
                {team.points}
              </span>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform group-hover:rotate-45">
              <ArrowUpRight size={18} className="text-white" />
            </div>
          </div>
        </div>
      </Spotlight>
    </motion.div>
  );
};

const TeamDetails = ({ team, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.div
        layoutId={`card-${team.name}`}
        className="relative w-full max-w-4xl bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[85vh]"
      >
        <div className="relative p-10 border-b border-white/5 bg-gradient-to-b from-white/5 to-transparent">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors z-20"
          >
            <X size={20} className="text-white/50 hover:text-white" />
          </button>

          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="px-3 py-1 bg-white text-black text-[10px] font-black uppercase tracking-wider rounded-sm">
                RANK #{sortedTeams.findIndex((t) => t.name === team.name) + 1}
              </div>
              {team.points >= 17 && (
                <div className="px-3 py-1 border border-yellow-500/30 text-yellow-500 text-[10px] font-bold uppercase tracking-wider rounded-sm">
                  ELITE TIER
                </div>
              )}
            </div>

            <motion.h2
              layoutId={`title-${team.name}`}
              className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/20 tracking-tighter uppercase"
            >
              {team.name}
            </motion.h2>

            <motion.div
              layoutId={`subtitle-${team.name}`}
              className="flex flex-wrap gap-8 text-neutral-400 font-mono text-sm border-t border-white/5 pt-6"
            >
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-neutral-600 mb-1">Total Points</span>
                <span className="text-2xl text-white font-bold">{team.points}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-neutral-600 mb-1">Matchs Jou&eacute;s</span>
                <span className="text-2xl text-white font-bold">{team.matches}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase text-neutral-600 mb-1">Ratio (Pts/M)</span>
                <span className="text-2xl text-white font-bold">
                  {(team.points / team.matches).toFixed(1)}
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-10 bg-[#050505]">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {team.members.map((member, idx) => (
              <motion.div
                key={member}
                initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.1 + idx * 0.04, duration: 0.4 }}
                className="group/player flex flex-col gap-3"
              >
                <div className="relative aspect-square overflow-hidden rounded-lg bg-neutral-900 border border-white/5 group-hover/player:border-white/20 transition-colors">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                  <img
                    src={getHeadUrl(member)}
                    alt={member}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover/player:scale-110"
                  />
                </div>
                <span className="text-xs font-medium text-neutral-400 group-hover/player:text-white transition-colors truncate">
                  {member}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState(null);

  useEffect(() => {
    if (selectedTeam) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
  }, [selectedTeam]);

  return (
    <div className="min-h-screen font-sans text-white selection:bg-white selection:text-black">
      <CinematicBackground />

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, filter: "blur(20px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1 }}
          className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6"
        >
          <div>
            <h1 className="text-7xl font-bold tracking-tighter text-white mb-2">CLAN WARS</h1>
            <p className="text-neutral-500 font-mono text-sm tracking-widest uppercase">
              Official Season 01 &bull; Standings
            </p>
          </div>
          <div className="text-right hidden md:block">
            <div className="text-xs text-neutral-600 uppercase mb-1">Status</div>
            <div className="flex items-center justify-end gap-2 text-green-400 text-sm font-bold animate-pulse">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              LIVE
            </div>
          </div>
        </motion.div>

        <div className="space-y-4">
          <div className="flex justify-between px-6 text-[10px] font-mono uppercase text-neutral-600 tracking-widest mb-4">
            <span>Rank / Team / Roster</span>
            <span>Total Score</span>
          </div>

          {sortedTeams.map((team, index) => (
            <TeamRow
              key={team.name}
              team={team}
              index={index}
              onSelect={() => setSelectedTeam(team)}
            />
          ))}
        </div>

        <footer className="mt-32 text-center font-mono uppercase tracking-widest">
          <div className="text-neutral-500 text-xs tracking-[0.3em] mb-6">3v3 Ranked Soon</div>
          <div className="text-sm">
            <span className="text-neutral-800">Crafted by </span>
            <a href="https://cleanlystudio.pro/" target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-white transition-colors duration-300">Cleanlystudio</a>
            <span className="text-neutral-800"> &bull; 2026</span>
          </div>
        </footer>
      </div>

      <AnimatePresence>
        {selectedTeam && (
          <TeamDetails team={selectedTeam} onClose={() => setSelectedTeam(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
