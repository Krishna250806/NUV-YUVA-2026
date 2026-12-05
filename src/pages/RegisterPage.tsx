import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowUpRight, CheckCircle2, Sparkles } from "lucide-react";
import { REGISTER_COPY } from "@/data/fest";
import { usePageMeta } from "@/hooks/usePageMeta";
import { TicketStub } from "@/components/ui/TicketStub";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CompactCountdown } from "@/components/sections/CompactCountdown";
import { MagneticWrap } from "@/components/effects/MagneticWrap";
import { SparkBurst } from "@/components/effects/SparkBurst";
import { CrosshairReticle, GlintStar } from "@/components/ornaments";
import { cn } from "@/lib/utils";

const guestListSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name (at least 2 characters)."),
  email: z.string().trim().email("Enter a valid email address."),
  college: z.string().trim().min(2, "Enter your college or department."),
  interest: z.string().min(1, "Pick an arena."),
});

type GuestListValues = z.infer<typeof guestListSchema>;

/**
 * Register Page (/register):
 * - Velvet-rope & perforated COMING SOON ticket-stub composition
 * - "Get on the guest list" notify-me form with react-hook-form + zod
 * - UI-only success state with safe flash & SparkBurst radial burst
 * - Compact midnight countdown & setlist-style "What to expect" list
 */
export function RegisterPage() {
  usePageMeta({
    title: REGISTER_COPY.pageTitle,
    description: REGISTER_COPY.pageDescription,
  });

  const [submittedGuest, setSubmittedGuest] = useState<GuestListValues | null>(null);
  const [sparkKey, setSparkKey] = useState(0);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GuestListValues>({
    resolver: zodResolver(guestListSchema),
    defaultValues: {
      fullName: "",
      email: "",
      college: "",
      interest: REGISTER_COPY.form.interests[4],
    },
  });

  const selectedInterest = watch("interest");

  const onSubmit = (values: GuestListValues) => {
    setSubmittedGuest(values);
    setSparkKey((k) => k + 1);
  };

  const handleReset = () => {
    setSubmittedGuest(null);
    reset();
  };

  return (
    <main className="min-h-[100dvh] bg-void text-chrome pt-28 pb-24 texture-haze texture-grain overflow-x-clip">
      <div className="container-fest relative z-10">
        {/* Header + Velvet Rope Motif */}
        <header className="pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="label-track text-accent">{REGISTER_COPY.kicker}</span>
            <Badge variant="stamp">{REGISTER_COPY.ticketStub.dateStamp}</Badge>
          </div>

          <h1 className="font-condensed text-[clamp(3.75rem,12vw,9rem)] font-black uppercase leading-[0.86] chrome-text">
            {REGISTER_COPY.headline}
          </h1>
          <p className="text-body text-silver mt-4">{REGISTER_COPY.subcopy}</p>

          {/* Velvet-rope stanchion divider */}
          <div aria-hidden="true" className="mt-10 flex items-center gap-0">
            <span className="w-4 h-7 rounded-t-sm bg-chrome border border-void shadow-glow-chrome shrink-0" />
            <div className="flex-1 h-[6px] mx-1 rounded-full bg-gradient-to-b from-laser-alt via-[#8f1d09] to-void border-y border-chrome/25 translate-y-1.5" />
            <span className="w-4 h-7 rounded-t-sm bg-chrome border border-void shadow-glow-chrome shrink-0" />
            <div className="flex-1 h-[6px] mx-1 rounded-full bg-gradient-to-b from-laser-alt via-[#8f1d09] to-void border-y border-chrome/25 translate-y-1.5" />
            <span className="w-4 h-7 rounded-t-sm bg-chrome border border-void shadow-glow-chrome shrink-0" />
          </div>
        </header>

        {/* Main Split Composition */}
        <div className="grid lg:grid-cols-12 gap-10 items-start pt-4">
          {/* Left column: COMING SOON ticket stub + compact countdown + setlist */}
          <div className="lg:col-span-6 space-y-8">
            <TicketStub {...REGISTER_COPY.ticketStub} />

            <CompactCountdown />

            {/* Setlist-style What to Expect */}
            <section
              aria-labelledby="setlist-heading"
              className="edge-lit bg-charcoal/80 p-6 rounded-card texture-halftone-dark"
            >
              <div className="flex items-center justify-between gap-2 mb-5">
                <h2 id="setlist-heading" className="label-track text-accent">
                  {REGISTER_COPY.setlistTitle}
                </h2>
                <GlintStar size={16} className="text-accent" />
              </div>

              <ol className="divide-y divide-chrome/15">
                {REGISTER_COPY.setlist.map((item) => (
                  <li key={item.track} className="py-3.5 flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-3.5 min-w-0">
                      <span className="font-stamp text-xs text-accent shrink-0">
                        {item.track}
                      </span>
                      <span className="font-condensed text-2xl sm:text-3xl font-black uppercase leading-none text-chrome truncate">
                        {item.title}
                      </span>
                    </div>
                    <span className="font-stamp text-[10px] tracking-[0.12em] text-muted uppercase shrink-0 hidden sm:inline">
                      {item.note}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* Right column: Notify-me Guest List Form */}
          <section
            aria-labelledby="guestlist-heading"
            className="lg:col-span-6 edge-lit bg-charcoal p-6 sm:p-8 lg:p-10 rounded-card relative overflow-hidden"
          >
            <SparkBurst triggerKey={sparkKey} />

            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="label-track text-accent mb-1">PRIORITY DROP ALERT</p>
                <h2
                  id="guestlist-heading"
                  className="font-condensed text-4xl sm:text-5xl font-black uppercase leading-[0.9] chrome-text"
                >
                  {REGISTER_COPY.form.title}
                </h2>
                <p className="text-xs text-muted mt-2">{REGISTER_COPY.form.subtitle}</p>
              </div>
              <CrosshairReticle size={26} className="text-accent/70 shrink-0" />
            </div>

            {submittedGuest ? (
              <div
                role="status"
                aria-live="polite"
                className="bg-void/90 border border-accent p-6 rounded-card space-y-5 shadow-glow-accent"
              >
                <div className="flex items-center gap-3 text-accent">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <span className="font-condensed text-3xl sm:text-4xl font-black uppercase leading-none">
                    {REGISTER_COPY.form.successTitle}
                  </span>
                </div>

                <p className="text-sm text-silver">{REGISTER_COPY.form.successBody}</p>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-chrome/15 text-xs">
                  <div>
                    <dt className="label-track text-muted">GUEST</dt>
                    <dd className="text-chrome font-semibold mt-0.5">
                      {submittedGuest.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="label-track text-muted">ARENA</dt>
                    <dd className="text-accent font-semibold mt-0.5">
                      {submittedGuest.interest}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="label-track text-muted">ALERT EMAIL</dt>
                    <dd className="text-chrome font-stamp mt-0.5">{submittedGuest.email}</dd>
                  </div>
                </dl>

                <Button type="button" variant="chrome" onClick={handleReset}>
                  {REGISTER_COPY.form.resetLabel}
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div>
                  <label htmlFor="guest-name" className="block label-track text-silver mb-2">
                    {REGISTER_COPY.form.nameLabel}
                  </label>
                  <Input
                    id="guest-name"
                    placeholder={REGISTER_COPY.form.namePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "guest-name-err" : undefined}
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p id="guest-name-err" role="alert" className="text-xs text-danger mt-1.5">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="guest-email" className="block label-track text-silver mb-2">
                    {REGISTER_COPY.form.emailLabel}
                  </label>
                  <Input
                    id="guest-email"
                    type="email"
                    placeholder={REGISTER_COPY.form.emailPlaceholder}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "guest-email-err" : undefined}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p id="guest-email-err" role="alert" className="text-xs text-danger mt-1.5">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="guest-college" className="block label-track text-silver mb-2">
                    {REGISTER_COPY.form.collegeLabel}
                  </label>
                  <Input
                    id="guest-college"
                    placeholder={REGISTER_COPY.form.collegePlaceholder}
                    aria-invalid={Boolean(errors.college)}
                    aria-describedby={errors.college ? "guest-college-err" : undefined}
                    {...register("college")}
                  />
                  {errors.college && (
                    <p
                      id="guest-college-err"
                      role="alert"
                      className="text-xs text-danger mt-1.5"
                    >
                      {errors.college.message}
                    </p>
                  )}
                </div>

                <div>
                  <span className="block label-track text-silver mb-2">
                    {REGISTER_COPY.form.interestLabel}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {REGISTER_COPY.form.interests.map((arena) => {
                      const active = selectedInterest === arena;
                      return (
                        <button
                          key={arena}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setValue("interest", arena, { shouldValidate: true })}
                          className={cn(
                            "inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-band border text-xs font-semibold uppercase tracking-wider transition-colors duration-fast",
                            active
                              ? "bg-accent text-void border-accent shadow-glow-accent"
                              : "bg-void text-silver border-chrome/25 hover:border-accent/65 hover:text-chrome",
                          )}
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>{arena}</span>
                        </button>
                      );
                    })}
                  </div>
                  <input type="hidden" {...register("interest")} />
                </div>

                <div className="pt-2">
                  <MagneticWrap className="w-full sm:w-auto">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto"
                    >
                      {REGISTER_COPY.form.submitLabel}
                      <ArrowUpRight className="w-4 h-4" />
                    </Button>
                  </MagneticWrap>
                </div>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
