'use client';

import emailjs from '@emailjs/browser';
import { FormEvent, useState } from 'react';
import { FiSend } from 'react-icons/fi';

type FormValues = { name: string; email: string; subject: string; message: string };
const emptyForm: FormValues = { name: '', email: '', subject: '', message: '' };
const fieldClass = 'mt-2 w-full rounded-xl border border-border bg-background px-4 py-4 text-base leading-[1.65] text-text outline-none transition placeholder:text-muted focus:border-accent';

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
		<form onSubmit={onSubmit} className="rounded-xl border border-border bg-surface p-6">
			<div className="mb-6">
				<p className="font-mono text-xs uppercase tracking-[0.12em] text-accent">Contact</p>
				<h3 className="mt-2 font-heading text-2xl font-semibold text-text">Tell me what you&apos;re working on</h3>
			</div>
			<div className="grid gap-4 sm:grid-cols-2">
			<label className="text-sm font-medium text-text">
					Your name
					<input className={fieldClass} type="text" name="name" autoComplete="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
				</label>
			<label className="text-sm font-medium text-text">
					Email address
					<input className={fieldClass} type="email" name="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
				</label>
			</div>
			<label className="mt-4 block text-sm font-medium text-text">
				Subject
				<input className={fieldClass} type="text" name="subject" placeholder="What would you like to talk about?" value={formData.subject} onChange={handleChange} required />
			</label>
			<label className="mt-4 block text-sm font-medium text-text">
				Message
				<textarea className={`${fieldClass} min-h-36 resize-y`} name="message" rows={5} placeholder="A little context about your project..." value={formData.message} onChange={handleChange} required />
			</label>
			{status && <p role="status" className={`mt-4 text-sm ${status.type === 'success' ? 'text-accent' : 'text-muted'}`}>{status.message}</p>}
			<button type="submit" disabled={sending} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-4 text-sm font-semibold text-background transition-opacity hover:opacity-85 disabled:cursor-wait disabled:opacity-60">
				{sending ? 'Sending...' : 'Send message'} {!sending && <FiSend aria-hidden="true" />}
			</button>
		</form>
	);
}
