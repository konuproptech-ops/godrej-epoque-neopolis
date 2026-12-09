import {IMAGES} from '../data/epoqueData';
import {ArtDecoCorners, ArtDecoDivider} from './ArtDecoDetail';
import {Reveal} from './Reveal';
import {SafeImage} from './SafeImage';

const STORY_PILLARS = [
  {
    numeral: 'I',
    title: 'Art Deco Inspiration',
    desc: 'Bold geometry, fluted bronze detailing, and timeless symmetry.',
    indent: 'lg:ml-0',
  },
  {
    numeral: 'II',
    title: 'Golden Age Influence',
    desc: 'Warm ambient illumination and celebratory arrival volumes.',
    indent: 'lg:ml-8',
  },
  {
    numeral: 'III',
    title: 'Contemporary Living',
    desc: 'Expansive, light-filled layouts tailored for modern families.',
    indent: 'lg:ml-16',
  },
];

export function StorySection() {
  return (
    <section
      id="story"
      className="py-14 sm:py-16 lg:py-section-lg surface-espresso-deco text-[#F5EAD5] border-t border-[#C79F52]/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col gap-gutter-lg sm:gap-gutter-xl">
        {/* Centered Art Deco Monogram Header */}
        <Reveal className="max-w-3xl mx-auto text-center flex flex-col items-center gap-gutter-md">
          <span className="font-label text-label-lg text-[#E2BF73] uppercase tracking-[0.22em] sm:tracking-[0.26em]">
            The Art of Living Beautifully
          </span>
          <h2 className="font-display text-display-md-mobile lg:text-display-md text-[#FBF3E4] text-engraved text-balance">
            Where classic Art Deco meets modern living.
          </h2>
          <ArtDecoDivider tone="gold" className="w-44 sm:w-64" />
          <p className="font-body text-[15px] sm:text-body-lg text-[#DFC8A6] text-pretty">
            Inspired by the Golden Age, Godrej Epoque brings timeless Art Deco architecture and
            modern family comfort together in Neopolis, Kokapet—offering luxury 3 &amp; 4 BHK flats
            in Hyderabad built for light, space, and everyday ease.
          </p>
        </Reveal>

        {/* Asymmetric Espresso Editorial Pairing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal delayMs={80} className="lg:col-span-6">
            <div className="group relative p-2.5 sm:p-3 border border-[#C79F52]/40 bg-[#140C08] rounded-sm shadow-[0_24px_48px_-14px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-[#E2BF73]/70">
              <ArtDecoCorners tone="gold" />
              <div className="overflow-hidden rounded-sm bg-[#140C08]">
                <SafeImage
                  src={IMAGES.grandSalon}
                  alt="Art Deco evening salon with gilded arches and live piano at Godrej Epoque Kokapet"
                  width={1400}
                  height={1046}
                  className="w-full aspect-[1400/1046] lg:aspect-auto lg:h-[460px] object-contain lg:object-cover transition-transform duration-image-reveal group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-gutter-lg">
            {STORY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.numeral} delayMs={120 + idx * 90}>
                <div
                  className={`${pillar.indent} border-b border-[#C79F52]/25 pb-5 sm:pb-gutter-lg last:border-b-0 last:pb-0 flex items-start gap-4 sm:gap-5`}
                >
                  <span className="font-display text-[30px] sm:text-[38px] leading-none text-[#E2BF73] w-8 sm:w-10 shrink-0">
                    {pillar.numeral}
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-headline text-headline-sm text-[#FBF3E4]">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-body-md text-[#DFC8A6]">{pillar.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
