import { copy } from '@/content/copy';
import { HeroScene } from './HeroScene';
import { WalkingAdvocate } from './WalkingAdvocate';

export function Hero() {
  const split = copy.home.title.lastIndexOf(' ') + 1;

  return (
    <section className="hero-arcade">
      <HeroScene />
      <WalkingAdvocate />
      <div className="wrap hcopy">
        <p className="text-[14px] font-bold tracking-[0.1em] text-gold-soft">{copy.home.eyebrow}</p>
        <h1 className="hh">
          {copy.home.title.slice(0, split)}
          <span className="brk">{copy.home.title.slice(split)}</span>
        </h1>
        <p className="serif text-[clamp(25px,2.8vw,40px)] leading-[1.2]">{copy.home.practice}</p>
        <p className="max-w-[520px] border-t border-gold pt-6 text-[17px]">{copy.home.statement}</p>
      </div>
    </section>
  );
}
