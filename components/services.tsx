import type { ReactNode } from 'react';
import Link from 'next/link';
import { BASE, CRM_READY } from '@/lib/settings';
import { Clip } from './media';
import { AdCard } from './sample';

const Service = ({ name, text, children }: { name: string; text: string; children: ReactNode }) => <article className="service"><h3>{name}</h3><p>{text}</p>{children}</article>;
const Head = ({ name }: { name: string }) => <div className="card-head"><b>{name}</b><span>Example</span></div>;
const Shot = ({ img, when, what }: { img: string; when: string; what: string }) => <li><img src={`${BASE}/m/${img}.jpg`} alt="" loading="lazy" /><div><span>{when}</span><b>{what}</b></div></li>;
const Lead = ({ name, want, tag, tone }: { name: string; want: string; tag: string; tone: string }) => <li><div><b>{name}</b><span>{want}</span></div><em className={tone}>{tag}</em></li>;
const wave = [8, 16, 24, 12, 20, 28, 14, 8, 18, 26, 30, 16, 10, 22, 28, 18, 12, 24, 14, 8];

export function Services() {
  return (
    <section className="wrap block">
      <h2>Running your business is already a full-time job.</h2>
      <p className="lead">So your page goes quiet. We take that work off your hands.</p>
      <div className="services three">
        <Service name="Reel scripting" text="We write the idea, the script and the shots before we come.">
          <div className="card script"><Head name="Script: new saree reel" />
            <ul><Shot img="s0" when="First second" what="She turns, the saree opens" /><Shot img="s1" when="Middle" what="Show the border and the fall" /><Shot img="s3" when="End" what="She smiles. Text: “Now in store”" /></ul></div>
        </Service>
        <Service name="Professional shoot" text="Professional cameras, lights and mics, at your place.">
          <div className="camera"><Clip src={`${BASE}/m/shoot.mp4`} poster={`${BASE}/m/shoot.jpg`} label="A professional camera on a stabiliser" /></div>
        </Service>
        <Service name="Editing and design" text="Reels edited and posts designed to match your brand.">
          <div className="edit" aria-hidden="true">
            <div className="edit-reel"><Clip src={`${BASE}/m/reel1.mp4`} poster={`${BASE}/m/reel1.jpg`} /><span>Now in store</span></div>
            <div className="edit-rows">
              <div>Clips<div className="edit-clips">{['s0', 's0', 's1', 's1', 's3'].map((s, i) => <img key={i} src={`${BASE}/m/${s}.jpg`} alt="" loading="lazy" />)}</div></div>
              <div>Text<div className="edit-text">Now in store</div></div>
              <div>Music<div className="edit-wave">{wave.map((h, i) => <i key={i} style={{ height: h }} />)}</div></div>
            </div>
          </div>
        </Service>
      </div>

      <div className="services split">
        <div className="group"><h2>We promote</h2><p>Put your business in front of more people.</p></div>
        <Service name="Regular posting" text="Your page stays active while you run your business.">
          <div className="card week" aria-hidden="true">{[['cake', 'Monday'], ['day', 'Wednesday'], ['cookies', 'Friday']].map(([k, day]) => <div key={k}><img src={`${BASE}/m/${k}-s.webp`} alt="" loading="lazy" /><b>{day}</b><span>Posted</span></div>)}</div>
        </Service>
        <Service name="Meta ads" text="Reach new people in your area, on Instagram and Facebook. You set the budget and pay Meta directly."><AdCard /></Service>
      </div>

      <div className={'services ' + (CRM_READY ? 'three' : 'split')}>
        <div className="group">{CRM_READY ? <h2>We follow up</h2> : <h2>We help you reply</h2>}<p>Because every enquiry deserves a reply.</p></div>
        <Service name="Instant first reply" text="A new customer messages at midnight? Your page says hello right away. Then you or your team take over.">
          <div className="card chat" aria-hidden="true">
            <div className="small-line"><span>Karan, 11:40 at night</span><span>Example</span></div>
            <p className="them">Hi, I need 40 cakes for my office.</p>
            <span className="small-line end">Your page, one moment later</span>
            <p className="us">Hi, thank you for your message! We are open from 10 to 8. Please send your order and the date you need it.</p>
          </div>
        </Service>
        {CRM_READY && <>
          <Service name="CRM system" text="Your enquiries in one place, with your own login. See who asked, and what they want.">
            <div className="card leads"><Head name="Your customers" /><ul><Lead name="Karan" want="40 cakes for his office" tag="Call today" tone="gold" /><Lead name="Riya" want="Birthday cake, 1 kg" tag="New" tone="teal" /><Lead name="Meera" want="Cake for Saturday" tag="Ordered" tone="green" /></ul></div>
          </Service>
          <Service name="Follow-up reminders" text="Know who to call today, before they forget you.">
            <div className="remind" aria-hidden="true"><div className="card-head"><b>Call Karan today</b><span>Example</span></div><p>He asked for 40 cakes yesterday.</p><div><span>Call</span><span>WhatsApp</span></div></div>
          </Service>
        </>}
      </div>
      <p className="which">Ads and the instant first reply are not in every plan. <Link className="text-link" href="/plans">See what each plan includes</Link></p>
    </section>
  );
}
