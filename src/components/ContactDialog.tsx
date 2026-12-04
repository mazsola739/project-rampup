import axios from 'axios';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Button } from './ui';
import './ContactDialog.scss';

// Web3Forms (https://web3forms.com) sends the message to me by e-mail. The key is public: it can
// only send messages to my own inbox. The same form is on my other project pages.
const CONTACT_KEY = '8674bf2a-c248-426a-aed4-379fa983cb34';
const CONTACT_URL = 'https://api.web3forms.com/submit';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const STATUS_TEXT: Record<Status, string> = {
	idle: '',
	sending: '',
	sent: "Thank you! Your message is on its way, I'll write back soon.",
	failed: "Sorry, the message couldn't be sent. Please try again a bit later.",
};

/** The "Contact me" link of the footer and its window with a short message form. */
export function ContactDialog() {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const [isOpen, setIsOpen] = useState(false);
	const [status, setStatus] = useState<Status>('idle');

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;
		if (isOpen && !dialog.open) {
			// happy-dom (the tests) has no showModal: the dialog is then simply open.
			if (typeof dialog.showModal === 'function') dialog.showModal();
			else dialog.setAttribute('open', '');
		}
		if (!isOpen && dialog.open) dialog.close();
	}, [isOpen]);

	const send = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		const form = event.currentTarget;
		const message = Object.fromEntries(new FormData(form));
		setStatus('sending');
		try {
			const { data } = await axios.post<{ success?: boolean }>(CONTACT_URL, {
				...message,
				access_key: CONTACT_KEY,
				subject: `Awesome site: a message from ${String(message.name)}`,
				from_name: 'Awesome site contact form',
			});
			if (!data.success) throw new Error('Not sent');
			form.reset();
			setStatus('sent');
		} catch {
			setStatus('failed');
		}
	};

	return (
		<>
			<button
				type="button"
				onClick={() => {
					setStatus('idle');
					setIsOpen(true);
				}}
				className="contact__open"
			>
				Contact me
			</button>

			<dialog
				ref={dialogRef}
				aria-labelledby="contact-title"
				onClose={() => setIsOpen(false)}
				// A click on the backdrop lands on the dialog itself, not on its content.
				onClick={(event) => event.target === event.currentTarget && setIsOpen(false)}
				className="contact"
			>
				<div className="contact__top">
					<div>
						<h2 id="contact-title" className="contact__title">
							Drop me a line
						</h2>
						<p className="contact__lead">
							A question, an idea or just a hello – my inbox isn't picky.
						</p>
					</div>
					<Button aria-label="Close" onClick={() => setIsOpen(false)} className="contact__close">
						✕
					</Button>
				</div>
				<form onSubmit={send} className="contact__form">
					<label className="contact__field">
						Name
						<input
							name="name"
							required
							maxLength={100}
							autoComplete="name"
							className="contact__input"
						/>
					</label>
					<label className="contact__field">
						E-mail
						<input
							name="email"
							type="email"
							required
							maxLength={200}
							autoComplete="email"
							className="contact__input"
						/>
					</label>
					<label className="contact__field contact__field--grow">
						Message
						<textarea
							name="message"
							required
							maxLength={5000}
							rows={5}
							className="contact__input contact__message"
						/>
					</label>
					{/* People don't see it, spam bots tick it. */}
					<input
						type="checkbox"
						name="botcheck"
						tabIndex={-1}
						autoComplete="off"
						aria-hidden="true"
						hidden
					/>
					{/* The Send button sits on the right, its status message to the left of it. */}
					<div className="contact__actions">
						<p role="status" className="contact__status">
							{STATUS_TEXT[status]}
						</p>
						<Button type="submit" disabled={status === 'sending'} className="contact__send">
							{status === 'sending' ? 'Sending…' : 'Send message'}
						</Button>
					</div>
					<p className="contact__note">
						Your message reaches me through Web3Forms. I only use your name and e-mail address to
						reply.
					</p>
				</form>
			</dialog>
		</>
	);
}
