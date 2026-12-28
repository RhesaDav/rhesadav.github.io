import ContactDetails from '@/components/contact/ContactDetail';
import ContactForm from '@/components/contact/ContactForm';

export default function ContactPage() {
	return (
		<main className="mx-auto max-w-7xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-28">
			<div className="max-w-2xl">
				<p className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300">Communications / uplink</p>
				<h1 className="mt-3 text-4xl font-black uppercase tracking-[-0.05em] text-white sm:text-5xl">Open comms</h1>
				<p className="mt-4 text-base leading-7 text-slate-400">Send a mission brief or reach me through a direct channel.</p>
			</div>
			<div className="mt-9 grid items-start gap-5 lg:grid-cols-[1.2fr_0.8fr]">
				<ContactForm />
				<ContactDetails />
			</div>
		</main>
	);
}
