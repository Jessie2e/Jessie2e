import { useEffect, useRef, useState } from 'react';
import PageMetadata from './PageMetadata';
import StudioFooter from './StudioFooter';
import './BusinessSolutions.css';
import './BusinessSolutionsVideo.css';

const services = [
  ['01', 'Business process & workflow automation', 'Turn the steps you repeat every week into a dependable flow, with a person still in control where it matters.'],
  ['02', 'Custom business management software', 'Bring the work you track across spreadsheets, notes, and tabs into a tool shaped around your actual process.'],
  ['03', 'Dashboards & automated reporting', 'See what needs attention and get useful updates without rebuilding the same report by hand.'],
  ['04', 'Customer management & intake systems', 'Collect the right details once, organize the next steps, and make follow-up easier for you and your customers.'],
  ['05', 'Connecting existing tools & platforms', 'Help the tools you already use share the right information, instead of asking you to copy it between them.'],
  ['06', 'Practical AI integrations', 'Use AI for a specific, reviewable task such as sorting or drafting, where it saves time and makes sense for the work.'],
  ['07', 'Website & business system integrations', 'Connect the action a visitor takes on your website to the process that starts behind the scenes.'],
];

function DemoVideo({ src, poster, windowLabel, durationLabel, description, width, height }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const disclosure = video?.closest('details');
    if (!video || !disclosure) return undefined;
    const syncPlayback = () => {
      if (!disclosure.open) {
        video.pause();
        video.currentTime = 0;
      } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.play().catch(() => setIsPlaying(false));
      }
    };
    disclosure.addEventListener('toggle', syncPlayback);
    syncPlayback();
    return () => {
      disclosure.removeEventListener('toggle', syncPlayback);
      video.pause();
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setIsPlaying(false));
    else video.pause();
  };

  return <div className="bs-demo-player">
    <div className="bs-window-top"><span>{windowLabel}</span><span className="bs-window-dots" aria-hidden="true">● ● ●</span></div>
    <video ref={videoRef} src={src} poster={poster} width={width} height={height} muted loop playsInline preload="none" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} aria-label={description} />
    <div className="bs-demo-controls"><span>{durationLabel} · no sound</span><div><button type="button" onClick={togglePlayback}>{isPlaying ? 'Pause' : 'Play'} video <span aria-hidden="true">{isPlaying ? 'Ⅱ' : '▶'}</span></button><a href={src} target="_blank" rel="noreferrer">Open full-size video <span aria-hidden="true">↗</span></a></div></div>
  </div>;
}

function StudioDemo() {
  return <DemoVideo src="/studio-os-demo.mp4" poster="/studio-os-demo-poster.jpg" windowLabel="Studio OS / recorded walkthrough" durationLabel="Sample workspace · 36 second loop" description="Studio OS demo workspace walkthrough with fictional names and figures" width={1196} height={698} />;
}

function MoonDemo() {
  return <>
    <DemoVideo src="/moon-moss-events-demo.mp4" poster="/moon-moss-events-poster.jpg" windowLabel="Moon & Moss / sheet to website" durationLabel="Event update · 20 second loop" description="Moon and Moss event is marked Published in a spreadsheet and then appears in the website event list" width={1116} height={454} />
    <div className="bs-moon-payoff"><div><strong>Update it once.</strong><p>The team adds or changes event details in a familiar Google Sheet. Published events then appear on the website automatically.</p></div><div><strong>Keep it in your hands.</strong><p>The team can keep its event list current on its own, without waiting for a website edit each time. Draft events stay off the site until they are ready.</p></div></div>
  </>;
}

const examples = [
  { number: '01', name: 'Studio OS', label: 'Private internal tool · recorded demo', description: 'This walkthrough of my own Studio OS shows how a custom business dashboard can bring project status, tasks, maintenance, and sample finances into one view. It illustrates how custom business software can make scattered updates easier to see and act on. All names and figures in the recording are fictional.', Demo: StudioDemo },
  { number: '02', name: 'Moon & Moss', label: 'Recorded event workflow', description: 'This recorded Google Sheets integration shows a team member marking an event Published in a sheet. The event then appears in the website’s Upcoming Events list. It is a simple example of workflow automation that lets the team manage its own listings.', Demo: MoonDemo },
];
// Example 03 is reserved for Embody Yoga. Add it when a public demo or project page is ready.

export default function BusinessSolutions() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const targets = document.querySelectorAll('.bs-reveal');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(target => target.classList.add('bs-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('bs-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return <div className="business-solutions">
    <PageMetadata title="Small Business Automation & Custom Software | 2e Studio" description="Small business automation, custom business software, dashboards, and connected websites built around real workflows. Explore practical 2e Studio demos." path="/business-solutions/" image="/business-solutions-social-v1.png" imageAlt="2e Studio Business Solutions social card with the words Less busywork. More business. and a bird carrying an inquiry to its next step." />
    <a className="bs-skip" href="#bs-main">Skip to content</a>
    <header className="bs-nav"><a className="bs-brand" href="/"><img src="/2elogo.svg" alt="" />2e Studio</a><button className="bs-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="bs-nav-links" onClick={() => setMenuOpen(value => !value)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '×' : '+'}</span></button><nav id="bs-nav-links" className={menuOpen ? 'bs-nav-links bs-open' : 'bs-nav-links'} aria-label="Main navigation"><a href="/#portfolio">Work</a><a href="/alabama-website-design/">Web Design</a><a href="/business-solutions/" aria-current="page">Business Solutions</a><a href="/resources/">Resources</a><a href="/#about">About</a><a className="bs-nav-cta" href="/#contact">Get Started ↗</a></nav></header>
    <main id="bs-main">
      <section className="bs-hero"><div className="bs-hero-copy bs-reveal"><p className="bs-kicker">2E STUDIO / BUSINESS SOLUTIONS</p><h1>Less busywork.<br /><em>More business.</em></h1><p className="bs-lead">I help small businesses reduce repeat work with practical business automation, custom software, useful dashboards, and connected websites. Each solution starts with how your business runs and gives you a clearer, easier way to keep it moving.</p><div className="bs-hero-actions"><a className="bs-button" href="#possibilities">See what’s possible <span aria-hidden="true">↘</span></a><a className="bs-text-link" href="/#contact">Tell me what’s slowing you down ↗</a></div></div><div className="bs-hero-art bs-reveal" aria-label="Illustration of an inquiry moving through an organized workflow"><div className="bs-art-top"><img src="/2elogo.svg" alt="" /><span>2e Studio / behind the scenes</span></div><div className="bs-art-steps"><div className="bs-art-card"><small>NEW INQUIRY</small><strong>Details arrive once</strong><span>From your website or form</span></div><div className="bs-art-route"><img src="/2elogo.svg" alt="" /><span aria-hidden="true">·······················</span></div><div className="bs-art-card bs-art-card-done"><small>READY FOR YOU</small><strong><span aria-hidden="true">✓ </span>Next step is clear</strong><span>Organized and in view</span></div></div><p>One example of a smoother handoff. Every business has its own version.</p></div></section>
      <section className="bs-intro bs-reveal"><p className="bs-kicker">THE POINT IS A BETTER WORKDAY</p><h2>Start with the problem.<br /><em>Build what helps.</em></h2><div><p>Maybe inquiries get copied into three places. Maybe a weekly report takes a whole afternoon. Maybe customers keep answering the same questions, or your team can’t see what happens next.</p><p>With a background in <strong>operations management, data analytics, process improvement, and web development</strong>, I look at both the customer experience and the work behind it. Then we choose a useful next step that fits your business.</p></div></section>
      <section className="bs-services" id="services"><div className="bs-section-heading bs-reveal"><p className="bs-kicker">WAYS I CAN HELP</p><h2>Make the work<br /><em>work better.</em></h2><p>Sometimes the fix is one clean connection. Sometimes it is a custom tool. The goal is a process people can actually use.</p></div><div className="bs-service-grid">{services.map(([number, name, description]) => <article className="bs-service bs-reveal" key={number}><span>{number}</span><h3>{name}</h3><p>{description}</p></article>)}</div></section>
      <section className="bs-possibilities" id="possibilities"><div className="bs-section-heading bs-reveal"><p className="bs-kicker">SEE WHAT’S POSSIBLE</p><h2>See the work<br /><em>in motion.</em></h2><p>Open a walkthrough to see how a business process can become simpler. These recordings do not connect this page to live business systems, and this collection can grow as more public examples are ready.</p></div><div className="bs-example-list">{examples.map(({ number, name, label, description, Demo }) => <details className="bs-example bs-example-video" key={name} open={number === '01'}><summary><span className="bs-example-number">{number}</span><span className="bs-example-title"><strong>{name}</strong><small>{label}</small></span><span className="bs-example-plus" aria-hidden="true">+</span></summary><div className="bs-example-body"><p>{description}</p><Demo /></div></details>)}</div></section>
      <section className="bs-approach bs-reveal"><img src="/2elogo.svg" alt="" /><div><p className="bs-kicker">SMALL STEPS, REAL USE</p><h2>Built around your business,<br /><em>not the other way around.</em></h2></div><p>We can begin with one frustrating handoff, one repeat task, or one report you wish made more sense. I’ll help map what happens now, design a practical improvement, and make sure it works for the people using it.</p></section>
      <section className="bs-cta bs-reveal"><p className="bs-kicker">LET’S MAKE IT EASIER</p><h2>What’s the most frustrating or time-consuming part of running your business?</h2><p>Tell me about the part you wish worked better. We can start there.</p><a className="bs-button" href="/#contact">Start a conversation <span aria-hidden="true">↗</span></a><p className="bs-cta-note">You’ll use the same 2e Studio inquiry form on the homepage.</p></section>
    </main><StudioFooter />
  </div>;
}
