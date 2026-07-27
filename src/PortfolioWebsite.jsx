import React, { useState } from "react";

function ProjectCard({
  title,
  video,
  shortDescription,
  learnMore,
  tech,
  primaryButton,
  secondaryButton,
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md transition hover:border-cyan-300/30">

      {/* Video */}
      <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-black">
        <video
          autoPlay
          loop
          muted
          defaultMuted
          playsInline
          preload="auto"
          className={`w-full ${
          title === "Kayak Race"
            ? "aspect-video object-contain bg-black p-2"
            : "aspect-video object-cover"
          }`}
        >
          <source src={video} type="video/mp4" />
        </video>
      </div>

      {/* Title */}
      <h3 className="text-3xl font-bold text-white">
        {title}
      </h3>

      {/* Short Description */}
      <p className="mt-4 text-lg leading-8 text-slate-300">
        {shortDescription}
      </p>

      {/* Tech Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {tech.map((item) => (
          <span
            key={item}
            className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-6 flex flex-wrap gap-3">

        <button
          onClick={() => setExpanded(!expanded)}
          className="rounded-full bg-cyan-300 px-5 py-2 font-semibold text-black transition hover:scale-105 hover:bg-white"
        >
          {expanded ? "Hide Details" : "Learn More"}
        </button>

        {primaryButton && (
          <a
            href={primaryButton.link}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 bg-white/5 px-5 py-2 font-semibold text-white transition hover:border-cyan-300"
          >
            {primaryButton.text}
          </a>
        )}

        {secondaryButton && (
          <a
            href={secondaryButton.link}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/20 bg-white/5 px-5 py-2 font-semibold text-white transition hover:border-cyan-300"
          >
            {secondaryButton.text}
          </a>
        )}

      </div>

      {/* Expanded Section */}
      {expanded && (
        <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-6">
          <ul className="space-y-4 text-slate-300">
            {learnMore.map((item, index) => (
              <li
                key={index}
                className="flex gap-3 leading-7"
              >
                <span className="mt-2 h-2 w-2 rounded-full bg-cyan-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default function PortfolioWebsite() {

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-black text-white antialiased">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-8 py-5">

          <h1 className="text-2xl font-bold tracking-tight text-white">
            Noah Vu
          </h1>

          <div className="flex gap-8 text-sm text-slate-300">
            <a href="#about" className="transition hover:text-cyan-300">
              About
            </a>

            <a href="#projects" className="transition hover:text-cyan-300">
              Projects
            </a>

            <a href="#contact" className="transition hover:text-cyan-300">
              Contact
            </a>
          </div>

        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 min-h-screen overflow-hidden">

        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          defaultMuted
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/waves.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* Hero Content */}
        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] flex-col justify-center px-8">

          <p className="mb-4 text-sm uppercase tracking-[0.25em] text-cyan-300">
            Software Engineer • Game Developer
          </p>

          <h1 className="text-7xl font-black tracking-tight text-white sm:text-9xl">
            Noah Vu
          </h1>

          <h2 className="mt-6 max-w-6xl text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl">
            Building multiplayer games and interactive software.
          </h2>

          <p className="mt-8 max-w-3xl text-xl leading-8 text-slate-300">
            Computer Science student focused on multiplayer networking,
            backend systems, and real-time interactive experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="#projects"
              className="rounded-full bg-cyan-300 px-7 py-3 font-semibold text-black transition hover:scale-105 hover:bg-white"
            >
              View Projects
            </a>

            <a
              href="mailto:noahvee13@gmail.com"
              className="rounded-full border border-white/20 bg-white/5 px-7 py-3 font-semibold text-white backdrop-blur-sm transition hover:border-cyan-300"
            >
              Contact
            </a>

          </div>

        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="relative z-10 mx-auto w-full max-w-[1600px] px-8 py-24"
      >

        <h2 className="mb-10 text-5xl font-bold tracking-tight text-white">
          About
        </h2>

        <div className="grid gap-8 md:grid-cols-3">

          {/* SWE */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 backdrop-blur-md">

            <h3 className="mb-4 text-3xl font-bold">
              Software Engineering
            </h3>

            <p className="text-lg leading-8 text-slate-300">
              Experience building multiplayer networking systems,
              backend infrastructure, and full-stack applications
              using React, Flask, APIs, AWS, Photon Fusion, and PurrNet.
            </p>

          </div>

          {/* Game Dev */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 backdrop-blur-md">

            <h3 className="mb-4 text-3xl font-bold">
              Game Development
            </h3>

            <p className="text-lg leading-8 text-slate-300">
              Built 60+ gameplay, UI, and multiplayer systems across
              real-time Unity projects with experience in client prediction,
              server authority, and multiplayer architecture.
            </p>

          </div>

          {/* Content */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 backdrop-blur-md">

            <h3 className="mb-4 text-3xl font-bold">
              Content Creation
            </h3>

            <p className="text-lg leading-8 text-slate-300">
              Built audiences totaling 30K+ subscribers and 25M+ views
              across YouTube, TikTok, and Instagram through consistent
              content creation and analytics-driven iteration.
            </p>

          </div>

        </div>

      </section>

      {/* Projects */}
      <section
        id="projects"
        className="relative z-10 mx-auto w-full max-w-[1600px] px-8 py-24"
      >

        <h2 className="mb-10 text-5xl font-bold tracking-tight text-white">
          Projects
        </h2>

        <div className="grid gap-10 md:grid-cols-2">

          {/* Invoication */}
          <ProjectCard
            title="Invoication"
            video="/videos/invoication.mp4"
            shortDescription="Led development of the multiplayer and networking systems for a cooperative voice-activated dungeon crawler, implementing server-authoritative gameplay, combat synchronization, and multiplayer state management using PurrNet. Finalist for IEEE Game SIG 2026 and currently preparing for Steam release."
            tech={[
              "Unity",
              "C#",
              "PurrNet",
              "Networking",
              "Steam",
            ]}
            primaryButton={{
              text: "Watch Trailer",
              link: "https://youtu.be/KItAIIS_mCM",
            }}
            learnMore={[
              "Built multiplayer architecture from scratch using PurrNet.",
              "Implemented server-authoritative networking systems for combat, UI, VFX/SFX, and gameplay synchronization.",
              "Worked on a 4-person team and helped guide technical direction during development.",
              "Solved multiplayer synchronization and ownership issues across gameplay systems.",
              "Edited and produced the official gameplay trailer.",
              "Designed systems to support cooperative dungeon gameplay and voice-activated spellcasting.",
            ]}
          />

          {/* Kayak */}
          <ProjectCard
            title="Kayak Race"
            video="/videos/kayak.mp4"
            shortDescription="Served as the sole developer on a multiplayer iOS kayak racing game set in a stylized recreation of the Grand Canyon, building the networking infrastructure, gameplay systems, and multiplayer architecture while teaching myself client-server networking, multiplayer prediction, and AWS deployment during development. Helped bring the project to App Store-ready status with multiplayer support for up to 10 players."
            tech={[
              "Unity",
              "Photon Fusion",
              "AWS EC2",
              "iOS",
              "Networking",
            ]}
            learnMore={[
            "Served as the primary engineer responsible for gameplay, UI, and multiplayer system development throughout the project.",
            "Implemented multiplayer networking systems using Photon Fusion.",
            "Built client prediction and state synchronization systems.",
            "Deployed Linux multiplayer servers on AWS EC2.",
            "Developed race systems, checkpoints, lobbies, countdowns, and multiplayer UI.",
            "Solved latency, ownership, and server-authority issues during development.",
            "Worked on gameplay systems built around a stylized recreation of real Grand Canyon environments and river routes.",
            "Met biweekly with company leadership to present progress, receive feedback, and rapidly implement requested gameplay and design changes.",
            "Worked directly from high-level feature requests and independently translated them into working gameplay systems and multiplayer functionality.",
            "Built 60+ gameplay, networking, and UI systems throughout the project.",
          ]}
          />

          {/* PokerLedger */}
                    <ProjectCard
            title="Nohuh Poker Tracker"
            video="/videos/pokerledger.mp4"
            shortDescription="Designed and built a full-featured personal poker session tracker deployed live on the web. Tracks buy-ins, cash-outs, session duration, and location while computing lifetime stats including net profit, hourly rate, win/loss record, and win streaks in real time."
            tech={[
              "HTML",
              "CSS",
              "JavaScript",
              "Chart.js",
              "Vercel",
            ]}
            primaryButton={{
              text: "Live Site",
              link: "https://nohuhpoker.vercel.app",
            }}
            learnMore={[
              "Built entirely with vanilla HTML, CSS, and JavaScript — no frameworks or build tools.",
              "Persists all session data locally in the browser using localStorage with no backend required.",
              "Computes real-time stats including lifetime net, hourly rate, win/loss ratio with percentage, and current win streak.",
              "Supports a starting balance onboarding flow that carries over previous net, wins, losses, and win streak without distorting hourly rate calculations.",
              "Features a chip trail — a visual row of colored poker chips representing the last 14 sessions at a glance.",
              "Includes a togglable cumulative net-over-time line chart built with Chart.js.",
              "Integrated a unique visitor counter and a Formspree-powered contact form that delivers messages directly to email.",
              "Deployed via GitHub with automatic redeployment on push through Vercel.",
            ]}
          />
          {/* Emotify */}
          <ProjectCard
            title="Emotify"
            video="/videos/emotify.mp4"
            shortDescription="Developed the React frontend and helped resolve critical integration bugs for a real-time emotion-based Spotify playlist generator built during SacHacks 2023. Awarded 2nd Place Best Overall Hack."
            tech={[
              "React",
              "Flask",
              "Spotify API",
              "TypeScript",
              "Hackathon",
            ]}
            primaryButton={{
              text: "View Devpost",
              link: "https://devpost.com/software/emotify-a5hw4y",
            }}
              secondaryButton={{
              text: "GitHub",
              link: "https://github.com/TylerKay/Emotify",
            }}
            learnMore={[
              "Built frontend systems using React and TypeScript.",
              "Worked on frontend/backend integration under a 24-hour hackathon deadline.",
              "Helped debug and resolve critical issues shortly before final submission.",
              "Collaborated with a 4-person team during rapid development cycles.",
              "Integrated APIs for emotion analysis and Spotify playlist generation.",
              "Won 2nd Place Best Overall Hack at SacHacks 2023.",
            ]}
          />

        </div>

      </section>

      {/* Contact */}
      <section
        id="contact"
        className="relative z-10 mx-auto w-full max-w-[1200px] px-8 py-24 text-center"
      >

        <h2 className="text-5xl font-bold tracking-tight text-white">
          Contact
        </h2>

        <p className="mt-6 text-xl text-slate-300">
          noahvee13@gmail.com
        </p>

        <div className="mt-10 flex justify-center gap-4">

          <a
            href="https://www.linkedin.com/in/noah-vu/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-sm transition hover:border-cyan-300"
          >
            LinkedIn
          </a>

          <a
            href="https://nohuh-portfolio.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-sm transition hover:border-cyan-300"
          >
            Portfolio
          </a>

        </div>

      </section>

    </main>
  );
}