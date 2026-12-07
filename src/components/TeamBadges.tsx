import React from "react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  photoUrl?: string;
}

interface TeamBadgesProps {
  team: TeamMember[];
}

export function TeamBadges({ team }: TeamBadgesProps) {
  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {team.map((member, idx) => {
        const initials = member.name
          .split(" ")
          .map((part) => part[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();

        const isPlumTone = idx % 2 === 0;

        return (
          <article
            key={member.id}
            className="group overflow-hidden rounded-3xl border border-[#3E206D]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#6B3BB3]/40 shadow-[0_10px_30px_rgba(36,17,66,0.05)]"
          >
            {/* Square Visual Portrait Area */}
            <div
              className={`relative aspect-square w-full overflow-hidden ${
                isPlumTone
                  ? "bg-gradient-to-br from-[#3E206D] via-[#4F2A8D] to-[#6B3BB3] text-white"
                  : "bg-gradient-to-br from-[#F3EAF9] to-[#E6D6F5] text-[#3E206D]"
              }`}
            >
              {member.photoUrl ? (
                <img
                  src={member.photoUrl}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center relative">
                  <span
                    aria-hidden="true"
                    className={`font-display text-[68px] font-semibold tracking-tight select-none transition-transform duration-500 group-hover:scale-105 ${
                      isPlumTone ? "text-white/90" : "text-[#3E206D]/85"
                    }`}
                  >
                    {initials}
                  </span>
                </div>
              )}

              {/* Specialty tag pill */}
              <span
                className={`absolute bottom-3.5 left-3.5 rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${
                  member.photoUrl
                    ? "bg-[#190A30]/75 text-white"
                    : isPlumTone
                    ? "bg-white/15 text-white"
                    : "bg-white/85 text-[#3E206D]"
                }`}
              >
                {member.specialty}
              </span>
            </div>

            {/* Clean Footer Info */}
            <div className="p-5 sm:p-6">
              <h3 className="text-[20px] font-semibold text-[#241142]">
                {member.name}
              </h3>
              <p className="mt-0.5 text-[14px] font-medium text-[#6B3BB3]">
                {member.role}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
