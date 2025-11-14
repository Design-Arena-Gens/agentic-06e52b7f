export default function Home() {
  const differentiators = [
    {
      title: "Sleep-First Storytelling",
      body:
        "Blend Panchatantra-style morals with ASMR pacing, binaural ambience, and guided breathing cues so listeners switch from daytime learning to bedtime calm within the first 90 seconds.",
    },
    {
      title: "Trust Through Rituals",
      body:
        "Open every episode with the same 20-second mantra, gratitude reminder, and chime so parents and kids develop a nightly habit anchored to your brand identity.",
    },
    {
      title: "Ultra-Consistent Visual Identity",
      body:
        "Use a single Midjourney prompt pack and motion graphics template so thumbnails, shorts, community posts, and channel art instantly signal \"sleepy moral tales\" in the feed.",
    },
  ];

  const contentFormats = [
    {
      label: "Signature Series",
      title: "\"Sukh-Nidra Kathayein\" (20-25 min)",
      description:
        "Long-form, slow-pace tales with soft sitar pads, low-frequency EQ, and a moral recap whisper. Aim for 2 per week.",
    },
    {
      label: "Evergreen Loopers",
      title: "\"Mitti Ki Kahaniyan\" (60 min mix)",
      description:
        "Compilation of three stories stitched with gentle rain and tanpura drones. Premiere monthly and pin for watch time.",
    },
    {
      label: "Shorts Hooks",
      title: "\"90-Second Moral Seeds\"",
      description:
        "Hook-led vertical shorts teasing the dilemma + uplifting moral. Drive to long-form with end screen playlists.",
    },
    {
      label: "Community ASMR Drops",
      title: "\"Raatri Ki Fisfisaahat\" (audio only)",
      description:
        "Members-only weekly whisper affirmations to nurture superfans and encourage paid channel memberships.",
    },
  ];

  const pipeline = [
    {
      title: "Research Stack",
      items: [
        "Mine YouTube, Spotify, PocketFM for top Hindi sleep stories; log hooks, AVD, keywords in Airtable.",
        "Use AlsoAsked & AnswerThePublic (Hindi filter) to find moral questions parents type at night.",
        "Create weekly \"story sparks\" doc mixing traditional folklore, modern dilemmas, and gratitude themes.",
      ],
    },
    {
      title: "Script & Voice",
      items: [
        "Draft outline in Notion template (hook -> scene beats -> moral -> lullaby outro).",
        "Pass through ElevenLabs custom Hindi voice with calm delivery; manually smooth transitions in Descript.",
        "Layer with 528hz pads, tabla brushes, and nature ambience (Endel, Epidemic Sound).",
      ],
    },
    {
      title: "Visual Engine",
      items: [
        "Generate 4K watercolor frames via Midjourney prompt bank; upscale and denoise in Topaz Video AI.",
        "Animate slow ken-burns and parallax in After Effects template; export 16:9 + 9:16 variants.",
        "Auto-caption in Kapwing (Hindi Devanagari + transliteration) to widen reach.",
      ],
    },
    {
      title: "Publishing & Distribution",
      items: [
        "Schedule via YouTube Studio; apply metadata macros (title formulas, Hindi + English tags).",
        "Auto-post to community tab and WhatsApp broadcast list with calming CTA.",
        "Repurpose audio for Spotify/Apple Podcasts; embed on simple landing page with email capture.",
      ],
    },
  ];

  const roadmap = [
    {
      phase: "Weeks 1-2 - Foundation Sprint",
      goals: [
        "Define channel manifesto, archetype, and target listener personas (parents, young professionals, seniors).",
        "Set up brand kit (logo, colour palette, thumbnail PSD) and motion template library.",
        "Record 3 pilot stories and run closed beta with 20 families for feedback on pacing and moral resonance.",
      ],
    },
    {
      phase: "Weeks 3-4 - Content Vault",
      goals: [
        "Batch write 10 scripts using research stack; store in Notion with revision history.",
        "Finalize audio pipeline, noise profiles, and mastering presets inside DaVinci Fairlight.",
        "Design 15 thumbnail variations; A/B test via TubeBuddy to lock best contrast ratio.",
      ],
    },
    {
      phase: "Weeks 5-8 - Launch & Iteration",
      goals: [
        "Launch with 6 long-form stories + 12 shorts; cluster releases over two weeks for algorithmic traction.",
        "Run YouTube search ads (INR 500/day) targeting Hindi sleep keywords to seed data.",
        "Collect analytics daily (retention heat maps, CTR, RPM) and adapt scripts after each drop.",
      ],
    },
    {
      phase: "Weeks 9-12 - Scale Systems",
      goals: [
        "Introduce memberships with bonus \"family meditation\" streams and bedtime checklists.",
        "Partner with Hindi parenting bloggers and sleep coaches for playlist swaps and backlinks.",
        "Automate reporting via Looker Studio dashboard + Google Sheets, track lifetime value per subscriber.",
      ],
    },
  ];

  const growthSystems = [
    {
      title: "Search & SEO",
      points: [
        "Use Hindi Devanagari + transliterated titles (e.g., \"Neend Ki Kahani: The Giving Banyan Tree\").",
        "Front-load keywords like \"soothing\", \"ratri\", \"desi moral\" within first 150 characters.",
        "Add chapters at 3-minute marks; YouTube indexes chapter titles for long-tail discovery.",
      ],
    },
    {
      title: "Engagement Flywheel",
      points: [
        "Pin a calming journal prompt under every video; ask viewers to answer in comments before sleeping.",
        "Reply to first 50 comments within 12 hours using brand voice to train loyal conversation loops.",
        "Drop surprise live \"good night\" sessions weekly to spike watch time and chat interaction.",
      ],
    },
    {
      title: "Retention Mechanics",
      points: [
        "Group related stories into autoplay playlists (gratitude, courage, kindness).",
        "Use end screens pointing to longer compilations; keep session time above 14 minutes.",
        "Send weekly newsletter with \"bedtime ritual\" and embed newest video to drive return viewers.",
      ],
    },
  ];

  const monetization = [
    {
      title: "Month 3",
      body:
        "Activate channel memberships (INR 89 / INR 199 tiers) with exclusive lullaby drops, printable moral worksheets, and monthly live story time.",
    },
    {
      title: "Month 4",
      body:
        "Launch \"Sleep Stories\" mobile web app (Next.js + Supabase) collecting emails via magic links; upsell to premium archive.",
    },
    {
      title: "Month 6",
      body:
        "Negotiate sponsorship bundles with kids bedding brands, meditation apps, and Ayurvedic tea companies. Offer integrated storytelling spots.",
    },
  ];

  const metrics = [
    {
      label: "Story Resonance",
      kpis: ["Average view duration >= 45%", "Like-to-view ratio >= 6%", "Positive sentiment >= 85%"],
    },
    {
      label: "Habit Formation",
      kpis: ["Returning viewers +30% MoM", "Community post CTR >= 12%", "Email open rate >= 40%"],
    },
    {
      label: "Revenue Health",
      kpis: ["Monthly RPM >= INR 120", "Membership conversion >= 3.5%", "Sponsor fill rate >= 80%"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#06070b] text-[#f4f4f5]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,#2b2f80_0%,#0a0c17_40%,#05060b_70%)]" />
      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-32 pt-20 sm:px-10 lg:px-12">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-10 shadow-[0_30px_120px_-40px_rgba(59,130,246,0.6)] backdrop-blur lg:p-16">
          <p className="text-sm uppercase tracking-[0.4em] text-blue-200/80">YouTube Domination Blueprint</p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Build the #1 Hindi Moral Sleep Story Channel--fast, calm, and impossible to ignore.
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-blue-50/80 sm:text-xl">
            Use this operational playbook to outpace competitors with heartfelt storytelling, cinematic sonic design,
            and data-backed consistency. Follow the roadmap, deploy the tooling stack, and transform nightly family
            rituals into a devoted audience.
          </p>
        </section>

        <section className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-white">Channel Mission & POV</h2>
            <p className="text-blue-50/80">
              Anchor the brand around soft power: uplifting values, slow storytelling, and Hindi culture pride.
              Position the channel as the nightly guardian that tucks listeners into purposeful rest. Consistency,
              warmth, and cultural nostalgia will separate you from generic AI storytellers.
            </p>
            <p className="text-blue-50/80">
              Use a two-voice format--narrator + whisper guide--to keep attention curves smooth. Close each episode with
              a ritual phrase (e.g., &quot;Aaj ki seekh, kal ki udaan&quot;) to reinforce moral takeaways.
            </p>
          </div>
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold text-white">Audience Archetypes</h3>
            <ul className="space-y-3 text-blue-50/80">
              <li>
                <span className="font-medium text-white">Calming Parents:</span> Need safe, values-driven stories to ease kids into sleep.
              </li>
              <li>
                <span className="font-medium text-white">Stressed Professionals:</span> Seek gentle Hindi narratives to transition from work to rest.
              </li>
              <li>
                <span className="font-medium text-white">Seniors & Caregivers:</span> Value nostalgia, simplicity, and compassionate moral lessons.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex items-center justify-between gap-6">
            <h2 className="text-3xl font-semibold text-white">Differentiators to Own the Niche</h2>
            <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-1 text-sm uppercase tracking-[0.4em] text-blue-200/70">
              Signature Edge
            </span>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {differentiators.map((item) => (
              <article key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-lg shadow-blue-500/5">
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-blue-50/80">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">High-Impact Content Formats</h2>
              <p className="mt-2 max-w-3xl text-blue-50/80">
                Plan every upload inside a content lattice so the algorithm sees coherent themes while viewers enjoy
                variety. Pair each long-form story with two shorts and a community post for a self-contained release
                bubble.
              </p>
            </div>
            <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-emerald-200/70">
              Format Stack
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {contentFormats.map((format) => (
              <article key={format.title} className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-8">
                <p className="text-xs uppercase tracking-[0.3em] text-blue-200/70">{format.label}</p>
                <h3 className="mt-4 text-2xl font-semibold text-white">{format.title}</h3>
                <p className="mt-4 text-blue-50/80">{format.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">Repeatable Production Pipeline</h2>
              <p className="mt-3 max-w-3xl text-blue-50/80">
                Build a pipeline that runs like a calm studio: predictable, automated, and ready for delegation once you
                grow. Document each step so freelancers can jump in without diluting quality.
              </p>
            </div>
            <div className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-purple-200/80">
              System Design
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {pipeline.map((stage) => (
              <article key={stage.title} className="flex flex-col rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-xl font-semibold text-white">{stage.title}</h3>
                <ul className="mt-4 space-y-3 text-blue-50/80">
                  {stage.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-blue-400/70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex items-center justify-between gap-6">
            <h2 className="text-3xl font-semibold text-white">12-Week Launch Roadmap</h2>
            <div className="rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-orange-200/70">
              Sprint Plan
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {roadmap.map((block) => (
              <article key={block.phase} className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-transparent to-transparent p-8">
                <h3 className="text-lg font-semibold text-white">{block.phase}</h3>
                <ul className="mt-4 space-y-3 text-blue-50/80">
                  {block.goals.map((goal) => (
                    <li key={goal} className="flex gap-3">
                      <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-sm bg-white/70" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex items-center justify-between gap-6">
            <h2 className="text-3xl font-semibold text-white">Growth Systems</h2>
            <div className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-cyan-200/70">
              Flywheels
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {growthSystems.map((system) => (
              <article key={system.title} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-lg font-semibold text-white">{system.title}</h3>
                <ul className="mt-4 space-y-3 text-blue-50/80">
                  {system.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-cyan-300/80" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8 rounded-3xl border border-white/10 bg-white/5 p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-semibold text-white">Monetization Expansion</h2>
              <p className="mt-3 max-w-3xl text-blue-50/80">
                Layer monetization slowly to protect trust. Focus on meaningful value exchanges that still align with
                restful evenings and family bonding time.
              </p>
            </div>
            <div className="rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-amber-200/70">
              Revenue Stack
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {monetization.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/20 to-transparent p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-amber-200/70">{item.title}</p>
                <p className="mt-4 text-blue-50/80">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-10">
          <h2 className="text-3xl font-semibold text-white">Impact Metrics Dashboard</h2>
          <p className="max-w-3xl text-blue-50/80">
            Review this scorecard every Monday. If a KPI dips for two consecutive weeks, run a lightweight retro: diagnose
            the content inputs, tighten your scripting cues, and test a new hook in the next upload cycle.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {metrics.map((metric) => (
              <article key={metric.label} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                <h3 className="text-lg font-semibold text-white">{metric.label}</h3>
                <ul className="mt-4 space-y-3 text-blue-50/80">
                  {metric.kpis.map((kpi) => (
                    <li key={kpi} className="flex gap-3">
                      <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-emerald-300/80" />
                      <span>{kpi}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-6 rounded-3xl border border-white/10 bg-gradient-to-br from-blue-500/15 via-transparent to-transparent p-10">
          <h2 className="text-3xl font-semibold text-white">Daily Ritual Checklist</h2>
          <ul className="grid gap-4 md:grid-cols-2">
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6 text-blue-50/80">
              <span className="font-semibold text-white">Morning (15 min):</span> Review analytics, highlight one insight, and
              log the next story tweak.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6 text-blue-50/80">
              <span className="font-semibold text-white">Afternoon (60 min):</span> Write or refine scripts; run AI visuals batch.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6 text-blue-50/80">
              <span className="font-semibold text-white">Evening (30 min):</span> Engage with community comments in soothing tone.
            </li>
            <li className="rounded-2xl border border-white/10 bg-white/5 p-6 text-blue-50/80">
              <span className="font-semibold text-white">Night (15 min):</span> Visualize next day&apos;s release, schedule assets,
              and note moral lesson for social teasers.
            </li>
          </ul>
        </section>

        <section className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-10">
          <h2 className="text-3xl font-semibold text-white">Automation & Tools Stack</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-blue-50/80">
              <h3 className="text-lg font-semibold text-white">Creative</h3>
              <ul className="mt-3 space-y-2">
                <li>Notion story bible + templates</li>
                <li>ElevenLabs Hindi voice + Descript cleanup</li>
                <li>Midjourney (watercolor prompt pack) + Topaz</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-blue-50/80">
              <h3 className="text-lg font-semibold text-white">Distribution</h3>
              <ul className="mt-3 space-y-2">
                <li>TubeBuddy metadata macros</li>
                <li>Later.com for Instagram & Shorts scheduling</li>
                <li>Beehiiv bedtime newsletter automation</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-blue-50/80">
              <h3 className="text-lg font-semibold text-white">Intelligence</h3>
              <ul className="mt-3 space-y-2">
                <li>vidIQ keyword alerts (Hindi filters)</li>
                <li>Looker Studio + Google Sheets API reporting</li>
                <li>Otter.ai to extract moral lessons for social copy</li>
              </ul>
            </div>
          </div>
        </section>

        <footer className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center text-blue-50/70">
          <h2 className="text-2xl font-semibold text-white">Own the bedtime routine.</h2>
          <p className="mt-3">
            Track your metrics weekly, ship stories relentlessly, and let compassion be the loudest differentiator.
          </p>
          <p className="mt-2 text-sm text-blue-100/60">
            &quot;Har raat ki kahani, har subah ki jagruti.&quot; -- make families fall asleep smiling, every single night.
          </p>
        </footer>
      </main>
    </div>
  );
}
