import ContactDetails from '@/components/contact/ContactDetail';
import ContactForm from '@/components/contact/ContactForm';

export default function ContactPage() {
	return (
		<main className="mx-auto max-w-6xl px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-10 lg:pb-28">
			<div className="max-w-2xl">
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">Contact</p>
				<h1 className="mt-3 text-4xl font-semibold tracking-[-0.05em] text-slate-950 sm:text-5xl dark:text-white">Have something in mind?</h1>
				<p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">Tell me a little about it and I&apos;ll get back to you.</p>
			</div>
			<div className="mt-9 grid items-start gap-5 lg:grid-cols-[1.2fr_0.8fr]">
				<ContactForm />
				<ContactDetails />
			</div>
		</main>
	);
}
