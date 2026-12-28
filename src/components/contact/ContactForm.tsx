'use client';

import emailjs from '@emailjs/browser';
import { FormEvent, useState } from 'react';
import { FiSend } from 'react-icons/fi';

type FormValues = { name: string; email: string; subject: string; message: string };
const emptyForm: FormValues = { name: '', email: '', subject: '', message: '' };
const fieldClass = 'mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:border-indigo-400/60 dark:focus:bg-white/[0.07] dark:focus:ring-indigo-400/10';

export default function ContactForm() {
	const [formData, setFormData] = useState<FormValues>(emptyForm);
	const [sending, setSending] = useState(false);
	const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

	function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
		const { name, value } = event.target;
		setFormData((previous) => ({ ...previous, [name]: value }));
	}

	async function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setSending(true);
		setStatus(null);

		try {
			await emailjs.send(
				process.env.NEXT_PUBLIC_SERVICE_ID as string,
				process.env.NEXT_PUBLIC_TEMPLATE_ID as string,
				formData,
				{ publicKey: process.env.NEXT_PUBLIC_PUBLIC_KEY as string }
			);
			setFormData(emptyForm);
			setStatus({ type: 'success', message: 'Thanks for reaching out. Your message has been sent.' });
		} catch {
			setStatus({ type: 'error', message: 'The message could not be sent right now. Please email me directly instead.' });
		} finally {
			setSending(false);
		}
	}

	return (
		<form onSubmit={onSubmit} className="rounded-[1.5rem] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-7 dark:border-white/10 dark:bg-[#191a24]">
			<div className="mb-6">
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">Send a message</p>
				<h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 dark:text-white">Tell me what you&apos;re working on</h2>
			</div>
			<div className="grid gap-4 sm:grid-cols-2">
				<label className="text-sm font-medium text-slate-700 dark:text-slate-200">
					Your name
					<input className={fieldClass} type="text" name="name" autoComplete="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
				</label>
				<label className="text-sm font-medium text-slate-700 dark:text-slate-200">
					Email address
					<input className={fieldClass} type="email" name="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
				</label>
			</div>
			<label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-200">
				Subject
				<input className={fieldClass} type="text" name="subject" placeholder="What would you like to talk about?" value={formData.subject} onChange={handleChange} required />
			</label>
			<label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-200">
				Message
				<textarea className={`${fieldClass} min-h-36 resize-y`} name="message" rows={5} placeholder="A little context about your project..." value={formData.message} onChange={handleChange} required />
			</label>
			{status && <p role="status" className={`mt-4 text-sm ${status.type === 'success' ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-600 dark:text-rose-300'}`}>{status.message}</p>}
			<button type="submit" disabled={sending} className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-wait disabled:opacity-60 dark:bg-indigo-500 dark:hover:bg-indigo-400">
				{sending ? 'Sending...' : 'Send message'} {!sending && <FiSend aria-hidden="true" />}
			</button>
		</form>
	);
}
