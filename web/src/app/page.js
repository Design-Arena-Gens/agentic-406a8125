const students = [
  {
    id: "amina",
    topStack: "left-[3%] bottom-[16%]",
    robe: "from-teal-200 via-emerald-200 to-emerald-300",
    hijab: "bg-gradient-to-br from-emerald-200 via-emerald-100 to-white",
    carpet: "radial-gradient(circle at center, rgba(36, 140, 126, 0.45), rgba(255, 255, 255, 0.55))",
    chantTilt: "-rotate-2",
  },
  {
    id: "yusuf",
    topStack: "left-1/2 bottom-[12%] -translate-x-1/2",
    robe: "from-amber-200 via-orange-200 to-amber-300",
    hijab: "bg-gradient-to-br from-white via-yellow-100 to-amber-50",
    carpet: "radial-gradient(circle at center, rgba(235, 195, 52, 0.45), rgba(255, 255, 255, 0.65))",
    chantTilt: "rotate-1",
  },
  {
    id: "fatimah",
    topStack: "right-[6%] bottom-[18%]",
    robe: "from-sky-200 via-indigo-200 to-sky-300",
    hijab: "bg-gradient-to-br from-indigo-200 via-indigo-100 to-white",
    carpet: "radial-gradient(circle at center, rgba(129, 140, 248, 0.45), rgba(255, 255, 255, 0.55))",
    chantTilt: "-rotate-1",
  },
];

const Student = ({ topStack, robe, hijab, carpet, chantTilt }) => {
  return (
    <div className={`absolute ${topStack} flex flex-col items-center text-center`}>      
      <div
        className={`relative flex h-36 w-28 items-end justify-center rounded-[38%_38%_50%_50%/56%_56%_44%_44%] bg-gradient-to-br ${robe} px-4 pb-6 plate-shadow`}
        style={{ transform: "perspective(600px) rotateX(12deg)" }}
      >
        <div className="absolute -top-10 flex h-16 w-16 items-center justify-center">
          <div className="relative h-16 w-16 rounded-full bg-gradient-to-b from-amber-50 via-amber-100 to-amber-200 noor-glow">
            <span className="absolute top-[26%] left-1/2 h-2 w-10 -translate-x-1/2 rounded-full bg-emerald-300/70" />
            <span className="absolute top-[43%] left-1/2 h-2 w-9 -translate-x-1/2 rounded-full bg-emerald-400/70" />
            <span className="absolute top-[30%] left-[28%] h-2 w-2 rounded-full bg-emerald-500/70" />
            <span className="absolute top-[30%] right-[28%] h-2 w-2 rounded-full bg-emerald-500/70" />
            <span className="absolute top-[52%] left-1/2 h-[10px] w-[24px] -translate-x-1/2 rounded-b-full bg-rose-300/60" />
          </div>
          <div
            className={`absolute inset-0 rounded-full ${hijab}`}
            style={{
              clipPath: "ellipse(60% 50% at 50% 50%)",
              mixBlendMode: "multiply",
            }}
          />
        </div>

        <div className="absolute bottom-3 left-1/2 h-5 w-16 -translate-x-1/2 rounded-full bg-white/85 shadow-inner" />
        <div className="absolute bottom-6 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-emerald-900/30" />
        <div className="absolute -bottom-10 left-1/2 h-16 w-32 -translate-x-1/2 rounded-full opacity-80 blur-[3px]" style={{ background: "rgba(34, 94, 90, 0.35)" }} />
      </div>

      <div
        className={`relative mt-4 flex w-32 items-center justify-center rounded-full px-4 py-2 text-sm font-semibold text-emerald-900/90 shadow-lg ${chantTilt}`}
        style={{
          background: "linear-gradient(135deg, rgba(255,245,209,0.92) 0%, rgba(247,233,208,0.85) 100%)",
          boxShadow: "0 12px 30px -15px rgba(34, 84, 67, 0.6)",
        }}
      >
        “Allah Allah”
      </div>

      <div
        className="mt-2 h-16 w-32 rounded-full border border-emerald-200/60"
        style={{
          background: carpet,
          transform: "perspective(700px) rotateX(60deg)",
          boxShadow: "0 16px 40px -25px rgba(24, 59, 44, 0.8)",
        }}
      />
    </div>
  );
};

const Teacher = () => {
  return (
    <div className="relative mx-auto flex w-40 flex-col items-center">
      <div
        className="absolute -top-20 left-1/2 h-28 w-28 -translate-x-1/2 rounded-full bg-gradient-to-b from-amber-100 via-white to-amber-200 noor-glow"
        style={{ boxShadow: "0 0 45px rgba(255, 240, 189, 0.8)" }}
      >
        <span className="absolute top-[22%] left-[24%] h-3 w-3 rounded-full bg-emerald-600/80" />
        <span className="absolute top-[22%] right-[24%] h-3 w-3 rounded-full bg-emerald-600/80" />
        <span className="absolute top-[34%] left-1/2 h-3 w-16 -translate-x-1/2 rounded-full bg-emerald-500/70" />
        <span className="absolute top-[55%] left-1/2 h-6 w-16 -translate-x-1/2 rounded-full bg-rose-200/70" />
        <span className="absolute top-[65%] left-1/2 h-4 w-12 -translate-x-1/2 rounded-b-full bg-amber-800/60" />
        <span className="absolute top-[70%] left-1/2 h-6 w-[72px] -translate-x-1/2 rounded-full bg-emerald-200/80" style={{ transform: "translate(-50%, 0)" }} />
      </div>

      <div
        className="relative mt-12 flex h-44 w-40 flex-col items-center justify-end rounded-[40%_40%_45%_45%/50%_50%_50%_50%] bg-gradient-to-br from-emerald-200 via-emerald-300 to-emerald-400 px-8 pb-8 text-center text-lg font-semibold text-emerald-900/90 plate-shadow"
        style={{ transform: "perspective(600px) rotateX(12deg)" }}
      >
        <div className="absolute top-4 left-1/2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/60" />
        <div className="absolute bottom-16 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-white/12" />
        <div className="absolute bottom-5 left-1/2 h-5 w-20 -translate-x-1/2 rounded-full bg-emerald-900/20" />
        <div className="absolute -bottom-14 left-1/2 h-24 w-40 -translate-x-1/2" style={{
          background: "radial-gradient(circle at center, rgba(31, 81, 69, 0.5), transparent 70%)",
          filter: "blur(2px)",
          transform: "perspective(600px) rotateX(60deg)",
        }}
        />
        <div className="relative z-10 rounded-lg bg-gradient-to-tr from-emerald-50 via-white to-emerald-100 px-6 py-4 text-base font-medium text-emerald-900 shadow-xl">
          “Recite in the name of your Lord who created.”
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-12 md:px-12 lg:px-16">
        <div className="relative overflow-hidden rounded-[40px] bg-white/70 p-8 shadow-[0_32px_120px_-45px_rgba(15,64,55,0.4)] backdrop-blur-xl md:p-12">
          <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-amber-50/40 to-emerald-50/30" />
          <div className="absolute -top-24 right-10 h-44 w-44 rounded-full bg-amber-200/45 blur-3xl" />
          <div
            className="absolute top-16 right-16 text-4xl font-bold leading-[1.2] text-emerald-800/70 calligraphy-blur"
            style={{ fontFamily: "var(--font-calligraphy)" }}
          >
            بسم الله الرحمن الرحيم
          </div>
          <div
            className="absolute bottom-16 left-10 text-2xl font-semibold text-emerald-700/70"
            style={{
              writingMode: "vertical-rl",
              letterSpacing: "0.4rem",
              fontFamily: "var(--font-script)",
            }}
          >
            النور
          </div>

          <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <section className="relative flex flex-col justify-center gap-6 text-emerald-950">
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-100/80 px-4 py-2 text-sm font-medium text-emerald-700 shadow-sm">
                Peaceful Madrasa Gathering
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-emerald-950 sm:text-5xl">
                Gentle teachings, glowing hearts, and the melody of “Allah Allah”.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-emerald-900/80">
                Sunlight spills through tall windows onto soft woven carpets where joyful children sit with their Qurans. Their voices rise together, pure and melodic, guided by an ustad whose smile radiates calm devotion. The room shimmers with Noor, and the air feels golden and serene.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-emerald-900/70">
                <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">Soft golden lighting</span>
                <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">Warm sunlight</span>
                <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">Spiritual serenity</span>
              </div>
            </section>

            <section className="relative flex items-center justify-center">
              <div className="relative h-[520px] w-full max-w-[480px]">
                <div className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-emerald-100/80 via-white/90 to-amber-100/70" />
                <div className="absolute inset-x-6 top-8 h-36 rounded-3xl bg-white/75 shadow-2xl" style={{
                  backgroundImage: "radial-gradient(circle at top left, rgba(255,255,255,0.95), rgba(255,233,181,0.55))",
                  border: "1px solid rgba(255,255,255,0.55)",
                }} />
                <div className="absolute inset-x-12 top-12 flex justify-between text-emerald-800/80">
                  <div className="flex h-24 w-24 flex-col items-center justify-end rounded-full bg-gradient-to-br from-white via-amber-50 to-emerald-50 shadow-lg">
                    <div className="h-1/2 w-full rounded-t-full bg-gradient-to-b from-white via-amber-100 to-amber-200" />
                    <div className="h-1/2 w-full rounded-b-full bg-emerald-100/60" />
                  </div>
                  <div className="flex h-24 w-24 flex-col items-center justify-end rounded-full bg-gradient-to-br from-white via-amber-50 to-emerald-50 shadow-lg">
                    <div className="h-1/2 w-full rounded-t-full bg-gradient-to-b from-white via-amber-100 to-amber-200" />
                    <div className="h-1/2 w-full rounded-b-full bg-emerald-100/60" />
                  </div>
                </div>

                <div className="absolute inset-0 rounded-[38px] border border-white/60" />
                <div className="absolute inset-x-10 bottom-20 h-3 rounded-full bg-emerald-900/10" />

                <Teacher />

                {students.map((student) => (
                  <Student key={student.id} {...student} />
                ))}

                <div className="absolute bottom-6 left-1/2 flex w-3/4 -translate-x-1/2 justify-between text-xs font-semibold uppercase tracking-[0.3em] text-emerald-700/70">
                  <span>Quran</span>
                  <span>Nursery</span>
                  <span>Harmony</span>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
