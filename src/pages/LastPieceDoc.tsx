import { useEffect, type ReactNode } from 'react';
import SiteFooter from '../components/site/SiteFooter';
import SiteHeader from '../components/site/SiteHeader';
import { LINKS } from '../components/site/links';
import { ArrowIcon, Container, Eyebrow } from '../components/site/ui';

// The full Last Piece offer doc, word for word, at superhumanlab.fit/the-last-piece.
// The homepage's program section links here with "Read the full doc".

const backstory = [
  'Most of the time I’m rational and motivated, and I know exactly what to do.',
  'But at the end of a hard day or a long week, no matter how good I’ve been, all that logic disappears.',
  'I end up convincing myself to eat the junk food, skip my workouts or let my habits slide.',
  'Every time I go off track, I’m aware that I’m going off track, but I still can’t stop it.',
  'I start strong every time, but three or four weeks in, one rest day becomes two, and then I’m out.',
  'I’ve been telling myself I’ll live in a lean, toned body for a long time now. When I look back, it’s been months, maybe even years.',
  'Every plan I’ve tried was exhausting, and it felt like it shouldn’t be this mechanical.',
  'My arms are skinny, but the stubborn belly fat never goes away.',
  'I don’t look at myself properly in the mirror anymore.',
  'I get anxious every time I’m photographed, hoping it was the right angle.',
  'I spend more time thinking about how people perceive me than being present in the moment.',
  'I’m winning socially, financially and in my career, but my body doesn’t match the image.',
  'For everything I’ve achieved, I can’t own the room the way I’d imagine.',
  'I carry a lot of guilt and shame around my body.',
  'I feel the pressure of running out of time, and I’m losing my best years.',
  'I don’t feel comfortable in my own skin, and there’s a sense of ease missing from my life.',
];

const whatYouGet: [string, string][] = [
  ['An onboarding call with me.', 'We map out your exact goals and your vision, and chart your roadmap around the obstacles we can see coming.'],
  ['Your training.', 'It is built for your goals on the Superhuman training system.'],
  ['Technique reviews every two weeks.', 'You get a call and a review of your technique, tempo and execution.'],
  ['Weekly strength tracking.', 'Your habits development coach tracks your strength every week and guides your progressions.'],
  ['The Superhuman Tracker.', 'It is our own app, built in house to build your food awareness.'],
  ['Personal cookbooks.', 'You get these if you need them.'],
  [
    'A private group with your team.',
    'Your habits development coach works with you day to day on your training and nutrition habits. I’m in the group as your program architect, designing your program and overseeing your progress. You have unlimited access to the group.',
  ],
  ['A community.', 'You join like minded people who are on the same journey.'],
  ['Weekly group calls with me.', 'Every week we go deeper into understanding your nervous system.'],
];

const forYouIf = [
  'You’ve built the career and the life, and your body is the last piece of the puzzle.',
  'You’re tired of starting every Monday again.',
  'You’re willing to be completely honest about yourself and your journey.',
  'You’re ready to start now, not when things settle down.',
  'You’re ready to invest in yourself the way you’ve invested in everything else.',
];

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-5 mt-16 border-t border-line pt-10 font-display text-[clamp(1.6rem,4vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.022em] text-ink">
      {children}
    </h2>
  );
}

function P({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={className}>{children}</p>;
}

function Lead({ children }: { children: ReactNode }) {
  return <p className="font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.015em] text-ink">{children}</p>;
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[0.7em] h-1.5 w-1.5 flex-none rounded-full bg-accent" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function InstagramLink() {
  return (
    <a
      href={LINKS.satyaInstagram}
      target="_blank"
      rel="noopener noreferrer"
      className="rounded font-medium text-accent underline underline-offset-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
    >
      @satyajitkumthekar
    </a>
  );
}

function BackLink() {
  return (
    <a
      href="/#program"
      className="inline-flex items-center gap-2 rounded font-display text-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <ArrowIcon direction="left" />
      Back to the homepage
    </a>
  );
}

export default function LastPieceDoc() {
  useEffect(() => {
    const before = document.title;
    document.title = 'The Last Piece — Superhuman Lab';
    return () => {
      document.title = before;
    };
  }, []);

  return (
    <div id="top" className="min-h-screen bg-canvas font-body text-ink antialiased">
      <SiteHeader homeHref="/" />
      <main>
        <Container className="pb-20 pt-8 sm:pt-12">
          <article className="mx-auto max-w-[68ch]">
            <BackLink />

            <header className="mb-10 mt-10">
              <Eyebrow>The program</Eyebrow>
              <h1 className="mb-4 font-display text-[clamp(2.2rem,9vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.025em]">
                The Last Piece
              </h1>
              <p className="flex flex-wrap gap-x-3 gap-y-1 font-label text-xs tracking-[0.04em] text-muted">
                <span>By Satya, founder of Superhuman Lab</span>
                <span>A 10 minute read. A 2 minute decision.</span>
              </p>
            </header>

            <div className="grid gap-5 text-[1.0625rem] leading-[1.75] text-ink/85">
              <H2>Backstory</H2>
              <P>Take a second and ask yourself how you feel about your body right now.</P>
              <P>It probably sounds something like this.</P>
              <Bullets items={backstory} />
              <Lead>It’s not because you lack discipline. Not even close.</Lead>
              <P>
                It’s just because you’ve spent years in a dysregulated state, and looking after your body has been reduced
                to something completely mechanical.
              </P>
              <P>At the end of a hard day, you’re dysregulated. You’re stressed, wired and drained.</P>
              <P>In that moment, you don’t really want the food. You want to feel good.</P>
              <P>You want to escape the day, get a release, feel some comfort and feel free for a minute.</P>
              <P>Food is the fastest way to get there. So is scrolling your phone, a drink or a cigarette.</P>
              <P>It’s never really about the food. It’s about the dopamine hit.</P>
              <P>Over the years, that’s how you’ve trained your nervous system. It’s the only way you know to feel good.</P>
              <P>It has become the solution, and now it’s almost reactive.</P>
              <P>
                On top of that, looking after your body has been turned into a checklist, instead of a way to connect with
                yourself, ground yourself and push your boundaries.
              </P>
              <P>Hit your macros, finish your sets, follow the plan.</P>
              <P>But your body is the vessel you live in. It’s one of the biggest parts of your life.</P>
              <P>When caring for it gets reduced to something this menial, no wonder it feels like a chore.</P>
              <P>So every week feels like living in the same loop.</P>
              <P>As a result, you’ve started to believe the problem is you.</P>
              <P>
                Since September 2026, I’ve personally been on over 30 calls with founders, consultants, engineers and
                product managers, and almost all of them told me they feel the exact same way.
              </P>
              <P>
                Their careers are growing and their salaries are growing, but with that come longer days, more pressure
                and a body that doesn’t match the rest of their life.
              </P>
              <P>They’re winning on paper, but they still don’t love the person they see in the mirror.</P>

              <H2>So, what is The Last Piece?</H2>
              <P>The Last Piece is my coaching program, designed to:</P>
              <ol className="grid list-decimal gap-2.5 pl-6 marker:font-label marker:text-accent">
                <li>
                  Give you certainty, with one clear path you can trust and simply follow, knowing your time, energy and
                  money will actually get you results.
                </li>
                <li>
                  Take you from a reactive state to a far less reactive one, so a hard day stops deciding what you eat and
                  whether you train.
                </li>
                <li>Help you live in a lean, toned body that feels effortless to keep.</li>
              </ol>
              <P>
                If you just want a meal plan and a workout split to follow, with someone looking over your shoulder just so
                that you feel accountable, this isn’t for you.
              </P>
              <P>There are plenty of coaches who can help with that, but not me.</P>
              <P>
                In 2023, I was working a Silicon Valley tech job and buying a new vape every two weeks. Domino’s was pinned
                to my home screen.
              </P>
              <P>
                And I would get excited for that one Saturday night with the boys, where I could finally let go and have a
                couple of beers.
              </P>
              <P>All this while, I was still going to the gym and lifting heavy.</P>
              <P>At every point, I knew exactly what I needed to stop and what I needed to do to live in my dream body.</P>
              <P>And that’s very common. Knowing what to do was never the problem.</P>
              <P>It only changed when I accepted that my fitness is much more than working out and eating clean.</P>
              <P>It’s deeply linked to my nervous system, my life and my state of being.</P>
              <Lead>So here’s what The Last Piece does differently.</Lead>
              <P>
                Rather than handing you a stricter plan and hoping you hold on, we raise your baseline level of regulation.
              </P>
              <P>
                Being regulated isn’t about managing your nervous system once you’re already dysregulated. It means you can
                endure more without reacting or giving in.
              </P>
              <P>It’s a combination of two things.</P>
              <P>You build awareness of your emotional and mental state, so you can see your reactions coming from a mile away.</P>
              <P>And you regulate yourself, so the same hard day doesn’t hit as hard.</P>
              <P>When you’re not as dysregulated in the first place, you don’t feel as reactive.</P>
              <P>
                You can hold your mental slop, your emotions and your negative thought patterns at a slight distance from
                you.
              </P>
              <P>You don’t feel as compelled to act on them just to make yourself feel good.</P>
              <P>At the same time, training and food stop being a checklist.</P>
              <P>The gym becomes a way to ground yourself, connect with your body and push your limits.</P>
              <P>
                With food, you build awareness of calories, protein and your own hunger, so you can eat the foods you love
                and still make progress.
              </P>
              <P>I can tell you from experience that this is much easier than forcing it.</P>
              <P>Right now, I live in my dream body without any effort.</P>
              <P>
                It’s not because I have the best systems or the most optimised plan in the world. It’s because I genuinely
                want to follow through on the habits that keep me here.
              </P>
              <P>I don’t feel like I have to do any of it. I want to. That’s why it’s effortless.</P>
              <P>The habits are the same as on any other plan. The state you do them from is completely different.</P>

              <H2>How it works</H2>
              <P>
                Most programs give you a training plan, form checks, a diet plan and a coach who holds you accountable.
              </P>
              <P>The way I look at it, that’s brute force.</P>
              <P>
                Accountability and willpower mean being strict enough to force yourself through something you don’t want to
                do.
              </P>
              <P>So your success depends entirely on how long you can keep forcing it.</P>
              <P>Even if you’re accountable, and even if you have willpower, it’s just a matter of when you run out.</P>
              <P>And the funny part is what happens when the program ends.</P>
              <P>
                The accountability goes away, you stop forcing, and you’re back to square one, because you never learned how
                to internalise that accountability.
              </P>
              <P>The Last Piece is built to reverse this. Instead of brute force, we remove the obstacles.</P>
              <P>You’re thinking about a fitness program because you want to get fit. Nobody is forcing you.</P>
              <P>Deep down, you really want this. So why force anything?</P>
              <P>Two things get in the way.</P>
              <P>
                The first is your state. It’s the frustration, the stress, the emotions and the thoughts you get sucked into,
                where you’re stuck in a hole in your mind and can’t get out.
              </P>
              <P>
                When you’re dysregulated, your mind either chases dopamine or refuses to do a hard thing, because it’s
                already in a hard place.
              </P>
              <P>
                The second is your system. The training and food system most programs give you is built for the
                “transformation.”
              </P>
              <P>It is not a way of living, where you internalise the fundamentals of fitness and work from them.</P>
              <P>
                So other than regulation, you also need a training and food system that you can internalise as yours.
              </P>
              <P>
                It needs a clear structure, it needs to bend as your life demands more out of you, and you need to be able
                to carry it ahead with you.
              </P>
              <P>Here’s what you build.</P>
              <div className="grid gap-4">
                {[
                  [
                    'Aware, Regulate, Reflect.',
                    'You become far less reactive. You start seeing your triggers and your patterns coming from a mile away, and the same emotions and thoughts stop hitting you with the same intensity. A hard day stops deciding what you eat and whether you train. And the new patterns you create get reinforced until they become a part of you.',
                  ],
                  [
                    'No Meal Plans.',
                    'Food stops being a test of willpower. Every decision becomes yours, not something a PDF told you to eat. You start from where you are and take the easiest path to where you need to be. That can be a few swaps or, if you’re far off, fixing a couple of meals. You learn to build anchor meals, a base of one or two small, consistent meals that lets you eat basically whatever you like for the rest of your meals. You learn to listen to your body and eat by your hunger. And in the end, you don’t need to track your food at all.',
                  ],
                  [
                    'No Workout Plans.',
                    'You don’t get a workout plan. You walk away with a training system that is yours, shaped around your goals, that you can run for the rest of your life. It builds muscle and strength, and it bends to your life instead of you bending to a routine. When life is calm, you grow. When life is at peak chaos, you maintain. You never have to start again.',
                  ],
                ].map(([title, text]) => (
                  <div key={title} className="rounded-card border border-line bg-surface p-5 sm:p-6">
                    <p>
                      <b className="font-display font-semibold text-ink">{title}</b> {text}
                    </p>
                  </div>
                ))}
              </div>
              <P>Here’s what that looks like.</P>

              <H2>What do I get?</H2>
              <P>Here is everything inside The Last Piece.</P>
              <Bullets
                items={whatYouGet.map(([title, text]) => (
                  <>
                    <b className="font-display font-semibold text-ink">{title}</b> {text}
                  </>
                ))}
              />

              <H2>Will this work for me?</H2>
              <P>I don’t hand you a method. Most people follow rigid, arbitrary methods that were built for someone else’s life.</P>
              <P>I teach you the principles two levels up, so you can build a method that fits yours.</P>
              <P>That is why it works across completely different lives.</P>
              <P>It works for people working twelve hour days and for people who travel every other week.</P>
              <P>It works for people with a cook at home and for people who have never cooked anything.</P>
              <P>
                You can see the results and testimonials from my clients on Instagram at{' '}
                <a
                  href={LINKS.resultsInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded font-medium text-accent underline underline-offset-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                >
                  @superhumanlab.fit
                </a>
                .
              </P>

              <H2>How do I join?</H2>
              <P>We’ve covered a lot, so here’s the short version. This is for you if all of these are true.</P>
              <Bullets items={forYouIf} />
              <h3 className="mt-6 font-display text-[1.3rem] font-semibold tracking-[-0.015em] text-ink">How to get started</h3>
              <P>
                DM me SUPERHUMAN on Instagram: <InstagramLink /> and let’s see if we are a good fit to work together.
              </P>

              <div className="mt-8 grid gap-2 border-t border-line pt-8 italic">
                <P>You don’t have to manage these problems for the rest of your life.</P>
                <P>You can finish them, and then spend everything you have on the things that actually matter to you.</P>
                <P>See you on the inside.</P>
                <P className="not-italic font-display font-semibold text-ink">Satya</P>
                <P className="not-italic">
                  Instagram: <InstagramLink />
                </P>
              </div>

              <div className="mt-10">
                <BackLink />
              </div>
            </div>
          </article>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
