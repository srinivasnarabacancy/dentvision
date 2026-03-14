"use client";

import { useEffect, useRef, useState } from "react";

type ResourceVideo = {
  eyebrow: string;
  speaker: string;
  initials: string;
  title: string;
  description: string;
  videoSrc: string;
  gradient: string;
  storyGradient: string;
  accentColor: string;
  highlightColor: string;
  stats: Array<{
    label: string;
    value: string;
  }>;
  beats: string[];
};

const resourceVideos: ResourceVideo[] = [
  {
    eyebrow: "Publish Date: March 14, 2026",
    speaker: "Dr. Maya Patel, DDS",
    initials: "MP",
    title: "Testimonial: Dr. Maya Patel | Skyline Dental Group",
    description:
      "How one three-location team unified scheduling, billing, and patient messaging in one cloud workspace.",
    videoSrc: "/videos/clinic-demo.mp4",
    gradient: "from-[#b9dfe7] via-[#e9f3f7] to-[#f7fbfc]",
    storyGradient: "linear-gradient(135deg, #17396b 0%, #1d5f8b 48%, #34b4c5 100%)",
    accentColor: "#ff9a4a",
    highlightColor: "#e2f7ff",
    stats: [
      { value: "3", label: "locations aligned" },
      { value: "26%", label: "fewer no-shows" },
      { value: "1", label: "shared daily workflow" }
    ],
    beats: [
      "Unified chairside schedules and front-desk coordination",
      "Shared billing visibility across locations",
      "Patient reminders and secure messages in one workspace"
    ]
  },
  {
    eyebrow: "Publish Date: March 10, 2026",
    speaker: "Dr. Elena Brooks, DDS",
    initials: "EB",
    title: "Case Study: Better front-desk flow across two growing locations",
    description:
      "See how realtime schedules, waitlist recovery, and collections alerts can live in one daily command center.",
    videoSrc: "/videos/clinic-demo.mp4",
    gradient: "from-[#dae7f2] via-[#f4f7fb] to-[#ecf5f2]",
    storyGradient: "linear-gradient(135deg, #142f59 0%, #28507f 48%, #4db3a8 100%)",
    accentColor: "#f97316",
    highlightColor: "#edf8f1",
    stats: [
      { value: "2", label: "locations connected" },
      { value: "41%", label: "waitlist recovered" },
      { value: "Same-day", label: "ops visibility" }
    ],
    beats: [
      "Realtime appointment changes without phone-chain confusion",
      "Collections alerts surfaced in the dashboard before end of day",
      "Waitlist openings offered automatically to the right patients"
    ]
  },
  {
    eyebrow: "Publish Date: March 5, 2026",
    speaker: "Dr. Lucas Moreno, DDS",
    initials: "LM",
    title: "Why modern patient messaging improves collections and retention",
    description:
      "Digital billing reminders, secure communication, and follow-up workflows that feel patient-friendly and operationally dependable.",
    videoSrc: "/videos/clinic-demo.mp4",
    gradient: "from-[#d9edf4] via-[#f6f9fb] to-[#eef6ef]",
    storyGradient: "linear-gradient(135deg, #1f3057 0%, #305b87 46%, #5cc4d1 100%)",
    accentColor: "#ffb067",
    highlightColor: "#eff8ff",
    stats: [
      { value: "Automated", label: "follow-up touchpoints" },
      { value: "18%", label: "faster collections" },
      { value: "Higher", label: "patient retention" }
    ],
    beats: [
      "Patients receive billing updates and reminders without extra front-desk calls",
      "Reminder workflows reduce missed follow-up care opportunities",
      "Secure messaging keeps administrative work organized and traceable"
    ]
  }
];

type ResourceStoryPreviewProps = {
  resource: ResourceVideo;
  instanceKey: number;
};

function ResourceStoryPreview({ resource, instanceKey }: ResourceStoryPreviewProps) {
  return (
    <div
      key={instanceKey}
      className="relative aspect-video overflow-hidden rounded-[2rem] border border-white/10"
      style={{ background: resource.storyGradient }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.16),transparent_20%)]" />
      <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute right-10 top-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

      <div
        className="absolute left-6 top-6 rounded-full px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-slate-950"
        style={{ backgroundColor: resource.highlightColor }}
      >
        Video Story
      </div>

      <div className="resource-video-slide" style={{ animationDelay: "0s" }}>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            SmartDent Resource
          </p>
          <h3 className="mt-5 text-4xl font-extrabold leading-tight tracking-[-0.05em] text-white md:text-5xl">
            {resource.title}
          </h3>
          <div className="mt-7 flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-sm font-bold text-[#243248] shadow-sm">
              {resource.initials}
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-white/68">
                Featured Speaker
              </p>
              <p className="mt-1 text-xl font-semibold text-white">{resource.speaker}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="resource-video-slide" style={{ animationDelay: "4s" }}>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Results Snapshot
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {resource.stats.map((stat) => (
              <article key={stat.label} className="rounded-[1.5rem] bg-white/12 p-5 text-white">
                <p className="text-3xl font-extrabold tracking-[-0.05em]">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-white/76">{stat.label}</p>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="resource-video-slide" style={{ animationDelay: "8s" }}>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/70">
            Workflow Highlights
          </p>
          <div className="mt-6 grid gap-3">
            {resource.beats.map((beat) => (
              <div key={beat} className="rounded-[1.45rem] border border-white/12 bg-white/10 px-5 py-4">
                <p className="text-base leading-7 text-white/92">{beat}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex gap-2 px-6 pb-5">
        {[0, 1, 2].map((index) => (
          <div key={index} className="resource-video-progress">
            <div
              className="resource-video-progress-fill"
              style={{
                animationDelay: `${index * 4}s`,
                backgroundColor: resource.accentColor
              }}
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .resource-video-slide {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          padding: 5.5rem 2.25rem 4.75rem;
          opacity: 0;
          transform: translateY(26px) scale(0.98);
          animation: slideCycle 12s ease-in-out infinite;
        }

        .resource-video-progress {
          height: 0.45rem;
          flex: 1;
          overflow: hidden;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.16);
        }

        .resource-video-progress-fill {
          height: 100%;
          width: 0%;
          border-radius: 999px;
          animation: progressCycle 12s linear infinite;
        }

        @keyframes slideCycle {
          0% {
            opacity: 0;
            transform: translateY(26px) scale(0.98);
          }

          8%,
          26% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }

          33%,
          100% {
            opacity: 0;
            transform: translateY(-26px) scale(1.01);
          }
        }

        @keyframes progressCycle {
          0%,
          100% {
            width: 0%;
            opacity: 0;
          }

          7% {
            opacity: 1;
          }

          8%,
          33% {
            width: 100%;
            opacity: 1;
          }

          34%,
          100% {
            width: 100%;
            opacity: 0;
          }
        }

        @media (min-width: 768px) {
          .resource-video-slide {
            padding: 5.5rem 3rem 4.75rem;
          }
        }
      `}</style>
    </div>
  );
}

export function ResourceVideoGallery() {
  const [activeResource, setActiveResource] = useState<ResourceVideo | null>(null);
  const [playerKey, setPlayerKey] = useState(0);
  const [isVideoReady, setIsVideoReady] = useState(false);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!activeResource) {
      return;
    }

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveResource(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeResource]);

  const openResource = (resource: ResourceVideo) => {
    setActiveResource(resource);
    setPlayerKey((current) => current + 1);
    setIsVideoReady(false);
    setHasVideoError(false);
    setIsVideoPlaying(false);
  };

  const handleVideoLoaded = async () => {
    setIsVideoReady(true);

    if (!videoRef.current) {
      return;
    }

    try {
      await videoRef.current.play();
      setIsVideoPlaying(true);
    } catch {
      setIsVideoPlaying(false);
    }
  };

  const handleReplay = async () => {
    if (hasVideoError) {
      setPlayerKey((current) => current + 1);
      return;
    }

    if (!videoRef.current) {
      return;
    }

    videoRef.current.currentTime = 0;

    try {
      await videoRef.current.play();
      setIsVideoPlaying(true);
    } catch {
      setIsVideoPlaying(false);
    }
  };

  const handleToggleVideoPlayback = async () => {
    if (!videoRef.current) {
      return;
    }

    if (videoRef.current.paused) {
      try {
        await videoRef.current.play();
        setIsVideoPlaying(true);
      } catch {
        setIsVideoPlaying(false);
      }

      return;
    }

    videoRef.current.pause();
    setIsVideoPlaying(false);
  };

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {resourceVideos.map((resource) => (
          <button
            key={resource.title}
            type="button"
            onClick={() => openResource(resource)}
            aria-label={`Watch resource video: ${resource.title}`}
            className="group overflow-hidden rounded-[2rem] border border-[#d5dfdd] bg-white text-left shadow-[0_24px_64px_-42px_rgba(34,43,59,0.35)] transition hover:-translate-y-1 hover:shadow-[0_32px_70px_-40px_rgba(34,43,59,0.38)]"
          >
            <div className={`relative h-52 bg-gradient-to-br ${resource.gradient}`}>
              <div className="absolute inset-5 rounded-[1.5rem] border border-white/80 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.18),transparent_22%),linear-gradient(135deg,rgba(57,114,187,0.08),rgba(255,255,255,0.72))]" />
              <div className="absolute left-6 top-6 rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#5c697b]">
                Resource Video
              </div>
              <div className="absolute bottom-5 left-5 flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-white text-sm font-bold text-[#243248] shadow-sm">
                  {resource.initials}
                </div>
                <div className="text-sm font-semibold text-[#243248]">{resource.speaker}</div>
              </div>
              <div className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#f97316] text-lg font-semibold text-white shadow-lg transition group-hover:scale-105">
                ▶
              </div>
            </div>

            <div className="p-6">
              <p className="text-sm font-medium text-[#5d697c]">{resource.eyebrow}</p>
              <h3 className="mt-3 text-[1.75rem] font-semibold leading-tight text-[#233147]">
                {resource.title}
              </h3>
              <p className="mt-4 text-base leading-7 text-[#5f6d7e]">{resource.description}</p>
              <span className="mt-6 inline-flex items-center rounded-full border border-[#d5dfdd] px-4 py-2 text-sm font-semibold text-[#243248] transition group-hover:border-[#f7c7a0] group-hover:bg-[#fff4eb]">
                Watch video
              </span>
            </div>
          </button>
        ))}
      </div>

      {activeResource ? (
        <div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-[#07152d]/72 px-4 py-6 backdrop-blur-sm md:items-center"
          onClick={() => setActiveResource(null)}
        >
          <div
            className="w-full max-w-6xl overflow-hidden rounded-[2.3rem] border border-white/10 bg-white shadow-[0_40px_120px_-45px_rgba(7,21,45,0.8)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e4eaed] px-6 py-4 md:px-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
                  Resource Video
                </p>
                <h3 className="mt-1 text-xl font-extrabold tracking-[-0.03em] text-[#243248] md:text-2xl">
                  {activeResource.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveResource(null)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#d7dfe3] text-[#5f6d7e] transition hover:bg-[#f5f7fa] hover:text-[#243248]"
                aria-label="Close video"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>

            <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="bg-[#09172d] p-4 md:p-6">
                <div className="relative aspect-video overflow-hidden rounded-[2rem] border border-white/10 bg-black">
                  {hasVideoError ? (
                    <ResourceStoryPreview resource={activeResource} instanceKey={playerKey} />
                  ) : (
                    <>
                      <video
                        ref={videoRef}
                        key={activeResource.videoSrc}
                        className="h-full w-full object-cover"
                        autoPlay
                        controls
                        playsInline
                        preload="auto"
                        muted
                        onLoadedData={handleVideoLoaded}
                        onPlay={() => setIsVideoPlaying(true)}
                        onPause={() => setIsVideoPlaying(false)}
                        onEnded={() => setIsVideoPlaying(false)}
                        onError={() => {
                          setHasVideoError(true);
                          setIsVideoReady(false);
                          setIsVideoPlaying(false);
                        }}
                      >
                        <source src={activeResource.videoSrc} type="video/mp4" />
                      </video>

                      {!isVideoReady ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-[#09172d]/70">
                          <div className="rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold text-white">
                            Loading video...
                          </div>
                        </div>
                      ) : null}

                      {isVideoReady && !isVideoPlaying ? (
                        <button
                          type="button"
                          onClick={handleToggleVideoPlayback}
                          className="absolute inset-0 flex items-center justify-center bg-[#07152d]/18 transition hover:bg-[#07152d]/26"
                          aria-label="Play video"
                        >
                          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/88 text-[#243248] shadow-[0_16px_36px_-18px_rgba(7,21,45,0.8)]">
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              className="ml-1 h-8 w-8"
                              fill="currentColor"
                            >
                              <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                            </svg>
                          </span>
                        </button>
                      ) : null}
                    </>
                  )}
                </div>
              </div>

              <aside className="flex flex-col justify-between bg-[#fbfcfd] p-6 md:p-8">
                <div>
                  <p className="text-sm font-medium text-[#5d697c]">{activeResource.eyebrow}</p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-full bg-[#243248] text-sm font-bold text-white">
                      {activeResource.initials}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
                        Speaker
                      </p>
                      <p className="mt-1 text-lg font-semibold text-[#243248]">
                        {activeResource.speaker}
                      </p>
                    </div>
                  </div>

                  <p className="mt-6 text-base leading-7 text-[#5f6d7e]">
                    {activeResource.description}
                  </p>

                  <div className="mt-6 rounded-[1.4rem] border border-[#d8e1e6] bg-white px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f97316]">
                      Playback
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#5f6d7e]">
                      {hasVideoError
                        ? "The remote video could not load in this browser session, so a branded story preview is shown instead."
                        : "The video opens with native playback controls. Use play, pause, scrub, and unmute directly in the player."}
                    </p>
                  </div>

                  <div className="mt-8 grid gap-3">
                    {activeResource.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-[1.4rem] border border-[#d8e1e6] bg-white px-4 py-4"
                      >
                        <p className="text-2xl font-extrabold tracking-[-0.04em] text-[#243248]">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-[#5f6d7e]">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex rounded-full border border-[#d7dfe3] px-5 py-3 text-sm font-semibold text-[#243248] transition hover:bg-white"
                  >
                    {hasVideoError ? "Replay preview" : "Replay video"}
                  </button>
                  {!hasVideoError ? (
                    <button
                      type="button"
                      onClick={handleToggleVideoPlayback}
                      className="inline-flex rounded-full border border-[#d7dfe3] px-5 py-3 text-sm font-semibold text-[#243248] transition hover:bg-white"
                    >
                      {isVideoPlaying ? "Pause video" : "Play video"}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => window.open(activeResource.videoSrc, "_blank", "noopener,noreferrer")}
                    className="inline-flex rounded-full border border-[#d7dfe3] px-5 py-3 text-sm font-semibold text-[#243248] transition hover:bg-white"
                  >
                    Open source
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveResource(null)}
                    className="inline-flex rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-[#fb8c3c]"
                  >
                    Close
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
