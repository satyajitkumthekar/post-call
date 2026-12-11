import { LINKS } from './links';
import { ArrowIcon, Container, Eyebrow } from './ui';

// The Last Piece in short, in the words of the offer doc. The full doc lives at /the-last-piece,
// so this section only gives the idea and the three parts, then sends people there for the deep dive.

const intro = [
  'It’s because you’ve spent years in a dysregulated state, and looking after your body has been reduced to something completely mechanical.',
  'The Last Piece is built to reverse this. Instead of brute force, we remove the obstacles. Two things get in the way: your state and your system.',
];

const pillars = [
  {
    tag: 'Your state',
    title: 'Aware, Regulate, Reflect',
    text: 'You become far less reactive. A hard day stops deciding what you eat and whether you train.',
  },
  {
    tag: 'Your system: food',
    title: 'No meal plans',
    text: 'Food stops being a test of willpower. Every decision becomes yours, not something a PDF told you to eat.',
  },
  {
    tag: 'Your system: training',
    title: 'No workout plans',
    text: 'When life is calm, you grow. When life is at peak chaos, you maintain. You never have to start again.',
  },
];

export default function ProgramSection() {
  return (
    <section id="program" aria-labelledby="program-title" className="bg-ink text-paper">
      <Container className="py-16 sm:py-24">
        <Eyebrow dark>The program</Eyebrow>
        <h2
          id="program-title"
          className="mb-4 font-display text-[clamp(1.9rem,8.4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.022em]"
        >
          The Last Piece
        </h2>
        <p className="mb-10 flex flex-wrap gap-x-3 gap-y-1 font-label text-xs tracking-[0.04em] text-paper-muted">
          <span>By Satya, founder of Superhuman Lab</span>
          <a
            href={LINKS.myStory}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded text-paper-soft underline underline-offset-[3px] hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
          >
            Read &ldquo;My Story&rdquo;
          </a>
        </p>

        <h3 className="mb-5 max-w-[18ch] font-display text-[clamp(1.75rem,4vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.022em]">
          It&rsquo;s not because you lack discipline.
        </h3>
        <div className="mb-12 grid max-w-[62ch] gap-4 leading-[1.72] text-paper-soft">
          {intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((p) => (
            <article key={p.tag} className="rounded-card border border-paper/15 p-5 sm:p-6">
              <h4 className="mb-3 font-display text-[1.25rem] font-semibold leading-tight tracking-[-0.02em]">
                <span className="mb-1.5 block font-label text-xs font-normal uppercase tracking-[0.1em] text-volt">{p.tag}</span>
                {p.title}
              </h4>
              <p className="leading-[1.65] text-paper-soft">{p.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="/the-last-piece"
            className="inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3 font-display text-sm font-semibold text-ink transition-colors hover:bg-volt-hi focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            Read the full Last Piece doc
            <ArrowIcon />
          </a>
          <p className="mt-3 font-label text-xs tracking-[0.04em] text-paper-muted">
            The backstory, how the program works and who it&rsquo;s for. A 10 minute read.
          </p>
        </div>
      </Container>
    </section>
  );
}
