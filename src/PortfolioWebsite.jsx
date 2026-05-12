import React from "react";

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

        {/* Hero Background Video */}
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

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/55" />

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
            Graduating May 2026 with a B.S. in Computer Science, focused on multiplayer
            game systems, backend development, and real-time interactive experiences.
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

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 backdrop-blur-md">
            <h3 className="mb-4 text-3xl font-bold">
              Software Engineering
            </h3>

            <p className="text-lg leading-8 text-slate-300">
              Experience building full-stack applications, multiplayer networking systems,
              and backend infrastructure using React, Flask, APIs, AWS, and real-time networking frameworks.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 backdrop-blur-md">
            <h3 className="mb-4 text-3xl font-bold">
              Game Development
            </h3>

            <p className="text-lg leading-8 text-slate-300">
              Developed 60+ gameplay, UI, and networking systems across multiplayer Unity projects
              using Photon Fusion and PurrNet, including client prediction and server-authoritative architecture.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-10 backdrop-blur-md">
            <h3 className="mb-4 text-3xl font-bold">
              Content Creation
            </h3>

            <p className="text-lg leading-8 text-slate-300">
              Built audiences across YouTube, TikTok, and Instagram totaling
              30K+ subscribers, 25M+ views, and 450K+ hours watched through
              analytics-driven content iteration and audience optimization.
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
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md">
            <div className="mb-6 overflow-hidden rounded-2xl border border-white/10">
              <video
                autoPlay
                loop
                muted
                defaultMuted
                playsInline
                preload="auto"
                className="aspect-video w-full object-cover"
              >
                <source src="/videos/invoication.mp4" type="video/mp4" />
              </video>
            </div>

            <h3 className="text-3xl font-bold">
              Invoication
            </h3>

            <p className="mt-4 text-lg leading-8 text-slate-300">
              2026 IEEE GameSIG finalist multiplayer dungeon crawler featuring voice-activated
              spellcasting, cooperative gameplay, and server-authoritative real-time networking.
            </p>

          </div>

          {/* Kayak Race */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md">
            <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-black">
              <video
                autoPlay
                loop
                muted
                defaultMuted
                playsInline
                preload="auto"
                className="aspect-video w-full object-contain"
              >
                <source src="/videos/kayak.mp4" type="video/mp4" />
              </video>
            </div>

            <h3 className="text-3xl font-bold">
              Kayak Race
            </h3>

            <p className="mt-4 text-lg leading-8 text-slate-300">
              Multiplayer iOS kayak racing game built during a SWE internship featuring
              real-time networking, AWS-hosted servers, and gameplay systems supporting up to 10 players.
            </p>

          </div>

          {/* Gridlock */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md">
            <div className="mb-6 overflow-hidden rounded-2xl border border-white/10">
              <video
                autoPlay
                loop
                muted
                defaultMuted
                playsInline
                preload="auto"
                className="aspect-video w-full object-cover"
              >
                <source src="/videos/gridlock.mp4" type="video/mp4" />
              </video>
            </div>

            <h3 className="text-3xl font-bold">
              Gridlock
            </h3>

            <p className="mt-4 text-lg leading-8 text-slate-300">
            Developed an extraction horror game featuring 10+ gameplay systems and 30+ collectible items, including randomized spawning, timed capture objectives, bingo-based progression, player damage systems, and an X-ray vision mechanic.
            </p>

          </div>

          {/* Emotify */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md">
            <div className="mb-6 overflow-hidden rounded-2xl border border-white/10">
              <video
                autoPlay
                loop
                muted
                defaultMuted
                playsInline
                preload="auto"
                className="aspect-video w-full object-cover"
              >
                <source src="/videos/emotify.mp4" type="video/mp4" />
              </video>
            </div>

            <h3 className="text-3xl font-bold">
              Emotify
            </h3>

            <p className="mt-4 text-lg leading-8 text-slate-300">
              SacHacks 2nd place hackathon project built in under 24 hours by a team of 4,
              using AI emotion analysis and Spotify APIs to generate playlists from facial expressions.
            </p>

          </div>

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
            className="rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur-sm transition hover:border-cyan-300"
          >
            LinkedIn
          </a>
        </div>
      </section>

    </main>
  );
}