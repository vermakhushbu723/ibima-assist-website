import React from 'react';
import Section, { SectionHeading } from '../components/ui/Section';
import PageHero, { HeroPill } from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import Icon from '../components/ui/Icon';
import Img from '../components/ui/Img';
import SectionBanner from '../components/ui/SectionBanner';
import CTABand from '../components/ui/CTABand';
import { Spotlight } from '../components/ui/Motion';
import usePageMeta from '../hooks/usePageMeta';
import { PHOTOS } from '../data/images';
import { TEAM_CAPABILITIES, TEAM_PROFILES } from '../data/content';

/** One team member: round photo, name, role, licence number, experience and a short description. */
const ProfileCard = ({ person, index }) => (
    <Reveal delay={index * 100} from="up">
        <div className="card card-hover group h-full overflow-hidden text-center">
            <div className="relative bg-gradient-to-br from-brand-600 via-brand-700 to-[#3b1fa8] px-6 pb-7 pt-8">
                {person.experience ? (
                    <span className="absolute left-3 top-3 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-950 shadow">
                        {person.experience}
                    </span>
                ) : null}
                {person.image ? (
                    <img
                        src={person.image}
                        alt={person.name}
                        loading="lazy"
                        className="mx-auto h-40 w-40 rounded-full object-cover shadow-xl ring-4 ring-white/90 transition-transform duration-500 group-hover:scale-105 sm:h-44 sm:w-44"
                    />
                ) : (
                    <span className="mx-auto grid h-40 w-40 place-items-center rounded-full bg-white text-slate-300 ring-4 ring-white/90">
                        <Icon name="user" className="h-12 w-12" strokeWidth={1.4} />
                    </span>
                )}
            </div>

            <div className="p-6">
                {person.license ? (
                    <span className="inline-block rounded-md bg-amber-100 px-2.5 py-1 text-[12px] font-bold tracking-wide text-amber-900">
                        {person.license}
                    </span>
                ) : null}
                <h3 className="mt-3 text-lg font-bold text-ink">{person.name}</h3>
                <p className="mt-1 text-sm font-semibold text-brand-600">{person.role}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-slate-600">{person.bio}</p>
            </div>
        </div>
    </Reveal>
);

const TeamPage = () => {
    usePageMeta(
        'Our Team',
        'Claims professionals, licensed surveyors, computer-vision engineers and product teams — the people behind the iBima Assist platform.',
    );

    return (
        <>
            <PageHero
                eyebrow="Our team"
                title="Claims people and engineers, in the same room"
                lead="Insurance software fails when it is written by people who have never had to close a file. Ours is specified by claims professionals and built by engineers who sit next to them."
                photo={PHOTOS.officeCollab}
                breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Our Team' }]}
            >
                <div className="mt-8 flex flex-wrap gap-2.5">
                    <HeroPill>Licensed surveyors</HeroPill>
                    <HeroPill>Computer vision</HeroPill>
                    <HeroPill>In-house product</HeroPill>
                </div>
            </PageHero>

            {/* Capabilities — the honest, publishable part */}
            <Section tone="light">
                <SectionHeading
                    eyebrow="How the team is built"
                    title="Four disciplines, one product"
                    lead="Each of these has veto over its own area, which is why the workflow matches how claims really move and the AI does not overreach."
                />

                <SectionBanner
                    name="capabilities"
                    caption="Claims people and engineers, at the same desk"
                    sub="Insurance software fails when it is written by people who have never had to close a file."
                    ratio="aspect-[16/10] xs:aspect-[21/9] sm:aspect-[16/5]"
                    className="mt-10"
                    delay={100}
                />

                <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5">
                    {TEAM_CAPABILITIES.map((c, i) => (
                        <Reveal key={c.title} delay={(i % 2) * 100} from={i % 2 === 0 ? 'left' : 'right'}>
                            <div className="card card-hover group flex h-full gap-4 p-5 sm:gap-5 sm:p-7">
                                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_12px_26px_-12px_rgba(1,160,254,0.9)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                    <Icon name={c.icon} className="h-5.5 w-5.5" strokeWidth={1.75} />
                                </span>
                                <div>
                                    <h3 className="text-h3 font-bold text-ink">{c.title}</h3>
                                    <p className="mt-2 text-[13px] leading-relaxed text-slate-600 sm:text-sm">
                                        {c.detail}
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Field + desk, side by side */}
                <div className="mt-4 grid gap-4 xs:grid-cols-2 sm:mt-8">
                    {[
                        {
                            base: PHOTOS.technician,
                            alt: 'Technician working under a bonnet in a workshop',
                            caption: 'In the field, with the surveyors',
                        },
                        {
                            base: PHOTOS.office,
                            alt: 'Open-plan office with people at desks',
                            caption: 'And back at the desk, shipping the fix',
                        },
                    ].map((p, i) => (
                        <Reveal key={p.caption} delay={i * 110} from="up">
                            <div className="group overflow-hidden rounded-2xl">
                                <Img base={p.base} alt={p.alt} ratio="aspect-[16/10]" zoom>
                                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
                                    <p className="absolute inset-x-0 bottom-0 p-5 text-sm font-semibold text-white">
                                        {p.caption}
                                    </p>
                                </Img>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </Section>

            {/* Team members */}
            <Section tone="muted">
                <SectionHeading
                    eyebrow="Our experts"
                    title="The surveyors behind every assessment"
                    lead="IRDA-licensed surveyors and loss assessors with years of motor and non-motor claim experience."
                />

                <div className="mx-auto mt-10 grid max-w-5xl gap-5 xs:grid-cols-2 sm:mt-12 lg:grid-cols-3">
                    {TEAM_PROFILES.map((p, i) => (
                        <ProfileCard key={p.name} person={p} index={i} />
                    ))}
                </div>
            </Section>

            {/* Working with us */}
            <Section tone="deep">
                <div className="grid gap-10 md:gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
                    <div className="lg:col-span-5">
                        <SectionHeading
                            tone="deep"
                            align="left"
                            eyebrow="Working with us"
                            title="You get the people who built it"
                            lead="Onboarding is run by the same team that writes the product, not handed to a separate implementation vendor."
                        />

                        <Reveal delay={120} from="left" className="mt-8">
                            <div className="group overflow-hidden rounded-2xl ring-1 ring-white/10">
                                <Img
                                    base={PHOTOS.handshake}
                                    alt="Two people shaking hands to start work together"
                                    ratio="aspect-[16/10]"
                                    zoom
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-transparent" />
                                    <p className="absolute inset-x-0 bottom-0 p-5 text-sm font-semibold text-white">
                                        One team, from the first call to live claim traffic
                                    </p>
                                </Img>
                            </div>
                        </Reveal>
                    </div>

                    <div className="grid gap-4 xs:grid-cols-2 lg:col-span-7">
                        {[
                            { title: 'Scoping', detail: 'We look at your current claim journey and agree where the platform starts.', icon: 'clipboard' },
                            { title: 'Configuration', detail: 'Partners, roles, checklists and report formats set up against your book.', icon: 'workflow' },
                            { title: 'Training', detail: 'Sessions for surveyor, workshop and handler teams — in the field, not just on a call.', icon: 'expertise' },
                            { title: 'Ongoing support', detail: 'A support desk for live claim traffic, with the engineering team behind it.', icon: 'support' },
                        ].map((s, i) => (
                            <Reveal key={s.title} delay={i * 90} from="up">
                                <Spotlight className="h-full rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur transition-transform duration-500 hover:-translate-y-1">
                                    <span className="relative z-10 grid h-10 w-10 place-items-center rounded-lg bg-brand-500/20 text-brand-300 ring-1 ring-brand-400/30">
                                        <Icon name={s.icon} className="h-4.5 w-4.5" strokeWidth={1.8} />
                                    </span>
                                    <h3 className="relative z-10 mt-4 text-base font-bold text-white">{s.title}</h3>
                                    <p className="relative z-10 mt-1.5 text-sm leading-relaxed text-slate-400">
                                        {s.detail}
                                    </p>
                                </Spotlight>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </Section>

            <CTABand
                eyebrow="Get in touch"
                title="Talk to the team directly"
                lead="No call centre, no gatekeeping. Tell us what you are trying to fix and you will get someone who can actually answer."
                secondaryLabel="About the company"
                secondaryTo="/about"
            />
        </>
    );
};

export default TeamPage;
