import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Globe,
  HeartHandshake,
  MapPin,
  Users,
} from 'lucide-react';
import {
  CHAMPIONS_BANNER_MANDATE,
  IMPACT_METRICS,
  VISION_POINTS,
} from '../data/initialData';

interface AboutPageProps {
  onBackHome: () => void;
  onNavigateMinistries: () => void;
  onPlanVisit: () => void;
}

const MANDATE_PILLARS = [
  {
    number: '01',
    title: 'Bring Them In',
    description:
      'Welcoming families, students from UCT, CPUT, and UWC, and neighbours across the Mother City into warm, Christ-centred Sunday worship and community care.',
  },
  {
    number: '02',
    title: 'Train Them',
    description:
      'Equipping believers through systematic Scripture teaching, midweek prayer, leadership cohorts, and age-specific fellowships that anchor daily household faith.',
  },
  {
    number: '03',
    title: 'Release Them',
    description:
      'Empowering grounded men, women, youth, and children to serve Cape Town workplaces, campuses, and communities as resilient ambassadors of Christ.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({
  onBackHome,
  onNavigateMinistries,
  onPlanVisit,
}) => {
  return (
    <div id="about">
      {/* Editorial Header Banner */}
      <section className="bg-gradient-to-br from-[#071A36] via-[#0B234A] to-[#1E3A8A] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/85 hover:text-white mb-6 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <p className="text-xs font-semibold tracking-wider uppercase text-[#F87171] mb-2.5">
            {CHAMPIONS_BANNER_MANDATE.title} · {CHAMPIONS_BANNER_MANDATE.scripture}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-balance max-w-3xl">
            Building faith, family, and posterity in Cape Town.
          </h1>
          <p className="text-base sm:text-lg text-white/90 mt-4 max-w-2xl leading-relaxed">
            {CHAMPIONS_BANNER_MANDATE.statement}
          </p>
          <p className="text-sm sm:text-base text-white/80 mt-3 max-w-2xl leading-relaxed">
            Champions World Assembly is a thriving Faith in God Ministries International,
            part of Australasia regional branches dedicated to raising strong homes and
            servant leaders across Southern Africa.
          </p>
        </div>
      </section>

      {/* Global-to-Local 4-Metric Impact Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:shadow-md"
            >
              <div className="font-display font-mono-tabular text-3xl sm:text-4xl font-extrabold text-[#1E3A8A] tracking-tight">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-[#4B5563] mt-2">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* Vision Points Grid (Full Width, No Banner Image) */}
        <div className="pb-16 border-b border-[#E5E7EB]">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
              Our Vision Points · {CHAMPIONS_BANNER_MANDATE.scripture}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#111827] tracking-tight text-balance">
              A prophetic house raising champions and unlocking potential within through God&apos;s Word.
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] mt-3 max-w-2xl leading-relaxed">
              Six biblical convictions anchor our worship, discipleship, church planting,
              marketplace empowerment, community compassion, and standard of excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {VISION_POINTS.map((point) => (
              <article
                key={point.number}
                className="bg-white border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:shadow-md"
              >
                <div>
                  <span className="font-mono-tabular text-xs font-bold text-[#DC2626]">
                    {point.number}.
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#111827] mt-1.5 mb-2 leading-snug">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    {point.description}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#1E3A8A] pt-4 mt-4 border-t border-[#E5E7EB]">
                  {point.scriptures}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Our Story & Global HQ Connection */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start py-16 border-b border-[#E5E7EB]">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
              Our Heritage &amp; Assembly
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight text-balance">
              Connected to Global HQ in Harare, rooted in the Mother City.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-base text-[#4B5563] leading-relaxed">
            <p>
              Faith in God Ministries International (FIG) is a global Christian ministry
              serving families, young people, communities, and nations through worship,
              discipleship, missions, humanitarian outreach, and leadership development.
            </p>
            <p>
              Our Cape Town assembly brings together households from Maitland, Woodstock,
              Bellville, the Southern Suburbs, and the Cape Flats—alongside students
              studying across UCT, CPUT, and UWC—creating a vibrant multi-generational church
              home grounded in Biblical truth.
            </p>
          </div>
        </div>

        {/* Three-Fold Mandate */}
        <div className="py-16 border-b border-[#E5E7EB]">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#DC2626] mb-2">
              Our Mandate
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] tracking-tight">
              Bring them in, train them, and release them.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MANDATE_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#1E3A8A]/40 hover:shadow-md"
              >
                <span className="font-mono-tabular text-xs font-bold text-[#DC2626]">
                  {pillar.number}.
                </span>
                <h3 className="font-display text-xl font-bold text-[#111827] mt-2 mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership & Cape Town Sanctuary Info */}
        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
              <Users className="w-4 h-4 text-[#DC2626]" />
              <span>Cape Town Leadership</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#111827]">
              Pastor Simba &amp; Grace Moyo
            </h3>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Leading Champions World Assembly — Cape Town with a pastoral heart for
              strong marriages, grounded children, marketplace integrity, and campus revival
              across the Western Cape.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-[#4B5563]">
              <Globe className="w-4 h-4 text-[#1E3A8A] shrink-0" />
              <span>Part of Faith in God Ministries International · 7 Global Regions</span>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1E3A8A]">
              <HeartHandshake className="w-4 h-4 text-[#DC2626]" />
              <span>Sanctuary &amp; Weekly Gatherings</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#111827]">
              Join Us This Week in Maitland
            </h3>
            <div className="space-y-2.5 text-sm text-[#4B5563]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DC2626] mt-0.5 shrink-0" />
                <span>13 8th Avenue, Maitland, Cape Town, 7405, South Africa</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#1E3A8A] mt-0.5 shrink-0" />
                <span>
                  <strong className="text-[#111827]">Sundays:</strong> 09:30 SAST (Arrow
                  Kids Check-in from 09:00) ·{' '}
                  <strong className="text-[#111827]">Wednesdays:</strong> 18:30 SAST Midweek
                  Word
                </span>
              </p>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onPlanVisit}
                className="px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Plan Your Visit
              </button>
              <button
                type="button"
                onClick={onNavigateMinistries}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[#1E3A8A] border border-[#E5E7EB] hover:bg-[#FAF9F6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Core Ministries</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
