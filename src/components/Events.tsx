import { motion } from 'framer-motion';
import { INSTAGRAM, WHATSAPP } from '../links';

// The upcoming card hides itself once the run is over. Update this for each new run.
const nextRun = {
  title: 'RunRiot × 1Shot',
  date: 'Saturday, 26 December 2026 · 6:30 AM',
  place: 'In front of Soil Cafe, Kite Beach',
  desc: '5K, good company, exciting challenges and a complimentary One Shot drink for everyone.',
  register: 'https://docs.google.com/forms/d/e/1FAIpQLSfB8NiHR81ri5X9I018B9kVmNpSysIr9TKtubR1KEWGdbfDLA/viewform',
  endsAt: new Date('2026-12-26T12:00:00+04:00').getTime(),
};

const pastEvents = [
  { when: '19 Dec 2026', title: 'Mara × RunRiot 5K', desc: 'A morning run at Marsa Boulevard.', post: 'Dg8H_SGjVyx' },
  { when: 'Dec 2026', title: 'Spartan Trail Run', desc: 'Team RunRiot took on the Spartan Trail Run Dubai.', post: 'DgnYoQ2DZue' },
  { when: 'Nov 2026', title: '80s Retro Run', desc: 'Dubai travelled back to the 80s, with Dubai80s and ERA.', post: 'DfnHJzdjRLM' },
  { when: 'Oct 2026', title: 'Clubhouse25', desc: 'Bringing a little RunRiot energy to Clubhouse25.', post: 'DeG5drPEw3R' },
  { when: 'Sep 2026', title: 'Hybrid Training', desc: 'Giving it our all at Graft Dubai.', post: 'DdmV21NDYi-' },
];

const isUpcoming = Date.now() < nextRun.endsAt;

export default function Events() {
  return (
    <section id="events" className="section-padding relative overflow-hidden">
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-riot-red font-inter text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
            Events
          </span>
          <h2 className="font-syne text-[clamp(2.5rem,5vw,4.5rem)] font-bold tracking-tight leading-[0.9]">
            WHAT'S <span className="text-gradient">HAPPENING</span>
          </h2>
        </div>

        {isUpcoming && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-2xl p-8 md:p-12 mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-8"
          >
            <div>
              <p className="text-riot-red text-xs font-semibold tracking-[0.3em] uppercase mb-3">Next Run</p>
              <h3 className="font-syne text-2xl md:text-4xl font-extrabold uppercase mb-3">{nextRun.title}</h3>
              <p className="text-riot-white font-semibold">{nextRun.date}</p>
              <p className="text-riot-light-gray">{nextRun.place}</p>
              <p className="text-riot-light-gray text-sm mt-3 max-w-xl">{nextRun.desc}</p>
            </div>
            <a
              href={nextRun.register}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-riot-red hover:bg-riot-orange text-white text-sm font-semibold tracking-wider uppercase rounded-full text-center shrink-0 transition-colors"
            >
              Register
            </a>
          </motion.div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pastEvents.map((event) => (
            <a
              key={event.post}
              href={`${INSTAGRAM}p/${event.post}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-8 block hover:border-riot-red/30 transition-colors"
            >
              <p className="text-riot-red text-xs font-semibold tracking-[0.2em] uppercase mb-3">{event.when}</p>
              <h3 className="font-syne text-lg font-extrabold uppercase mb-3">{event.title}</h3>
              <p className="text-riot-light-gray text-sm leading-relaxed">{event.desc}</p>
            </a>
          ))}
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-2xl p-8 flex flex-col justify-center hover:border-riot-red/30 transition-colors"
          >
            <h3 className="font-syne text-lg font-extrabold uppercase mb-3 text-gradient">Join the WhatsApp community →</h3>
            <p className="text-riot-light-gray text-sm leading-relaxed">Hear about every Saturday run first.</p>
          </a>
        </div>
      </div>
    </section>
  );
}
