import { usePortfolio } from '../hooks/usePortfolio'

export default function Avatar() {
  const { profile } = usePortfolio()

  return (
    <div className="relative animate-float">

      {/* Outer glow */}
      <div className="absolute -inset-5 rounded-full bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 opacity-30 blur-2xl" />

      {/* Avatar frame */}
      <div className="relative rounded-full bg-gradient-to-br from-sky-400 via-purple-500 to-pink-500 p-[4px] shadow-[0_0_70px_rgba(139,92,246,0.35)]">

        <div className="h-64 w-64 overflow-hidden rounded-full border-4 border-[#15151d] bg-[#171323] sm:h-80 sm:w-80 lg:h-96 lg:w-96">

          {profile.avatarImage ? (
            <img
              src={profile.avatarImage}
              alt={profile.fullName}
              className="h-full w-full object-cover"
            />
          ) : (
            <svg
              viewBox="0 0 300 300"
              role="img"
              aria-label="Stylized professional female developer avatar"
              className="h-full w-full"
            >
              <defs>
                <linearGradient id="avatarBg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#263B65" />
                  <stop offset="50%" stopColor="#282044" />
                  <stop offset="100%" stopColor="#111827" />
                </linearGradient>

                <linearGradient id="avatarDress" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#9333EA" />
                </linearGradient>

                <linearGradient id="avatarSkin" x1="0" y1="0" x2="0.8" y2="1">
                  <stop offset="0%" stopColor="#F7D1B5" />
                  <stop offset="100%" stopColor="#DDA58D" />
                </linearGradient>

                <radialGradient id="avatarLight">
                  <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
                </radialGradient>
              </defs>

              <rect width="300" height="300" fill="url(#avatarBg)" />
              <circle cx="150" cy="120" r="120" fill="url(#avatarLight)" />

              {/* Hair behind shoulders */}
              <path
                d="M83 100 Q65 30 150 35 Q235 30 217 125 L224 230 L75 230 Z"
                fill="#24182F"
              />

              {/* Neck */}
              <rect x="130" y="172" width="40" height="55" rx="18" fill="url(#avatarSkin)" />

              {/* Outfit */}
              <path
                d="M45 300 Q50 220 115 210 L150 230 L185 210 Q250 220 255 300 Z"
                fill="url(#avatarDress)"
              />

              <path
                d="M115 210 L150 250 L185 210"
                fill="none"
                stroke="#D8C5FF"
                strokeWidth="4"
                opacity="0.7"
              />

              {/* Face */}
              <ellipse cx="150" cy="125" rx="59" ry="72" fill="url(#avatarSkin)" />

              {/* Hair front */}
              <path
                d="M91 112 Q78 38 150 45 Q222 38 209 112 Q193 75 170 72 Q130 60 91 112 Z"
                fill="#24182F"
              />

              <path
                d="M94 105 Q85 160 104 183"
                stroke="#24182F"
                strokeWidth="15"
                fill="none"
                strokeLinecap="round"
              />

              <path
                d="M206 105 Q215 160 196 183"
                stroke="#24182F"
                strokeWidth="15"
                fill="none"
                strokeLinecap="round"
              />

              {/* Eyes */}
              <ellipse cx="128" cy="130" rx="5" ry="7" fill="#29212A" />
              <ellipse cx="172" cy="130" rx="5" ry="7" fill="#29212A" />

              {/* Smile */}
              <path
                d="M136 157 Q150 168 164 157"
                fill="none"
                stroke="#A65D62"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Decorative highlights */}
              <circle cx="45" cy="65" r="3" fill="#93C5FD" />
              <circle cx="250" cy="105" r="4" fill="#C4B5FD" />
              <circle cx="235" cy="225" r="3" fill="#F0ABFC" />
            </svg>
          )}
        </div>
      </div>

      {/* Floating decorative dots */}
      <div className="absolute right-2 top-8 h-4 w-4 rounded-full bg-sky-400 shadow-[0_0_20px_#38BDF8]" />
      <div className="absolute bottom-8 left-0 h-3 w-3 rounded-full bg-purple-400 shadow-[0_0_20px_#A78BFA]" />

    </div>
  )
}