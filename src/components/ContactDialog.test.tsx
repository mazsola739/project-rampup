import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axios from 'axios';
import { describe, expect, it, vi } from 'vitest';
import { ContactDialog } from './ContactDialog';

async function fillAndSend() {
	const user = userEvent.setup();
	render(<ContactDialog />);
	await user.click(screen.getByRole('button', { name: 'Contact me' }));
	await user.type(screen.getByLabelText('Name'), 'Rika');
	await user.type(screen.getByLabelText('E-mail'), 'rika@example.com');
	await user.type(screen.getByLabelText('Message'), 'Hello from the awesome site!');
	await user.click(screen.getByRole('button', { name: 'Send message' }));
}

describe('ContactDialog', () => {
	it('opens with its title and intro', async () => {
		render(<ContactDialog />);
		await userEvent.click(screen.getByRole('button', { name: 'Contact me' }));

		expect(screen.getByRole('dialog', { name: 'Drop me a line' })).toBeInTheDocument();
		expect(
			screen.getByText("A question, an idea or just a hello – my inbox isn't picky."),
		).toBeInTheDocument();
	});

	it('sends the message through Web3Forms and thanks for it', async () => {
		const post = vi.spyOn(axios, 'post').mockResolvedValue({ data: { success: true } });

		await fillAndSend();

		expect(await screen.findByText(/Your message is on its way/)).toBeInTheDocument();
		expect(post).toHaveBeenCalledWith(
			'https://api.web3forms.com/submit',
			expect.objectContaining({
				name: 'Rika',
				email: 'rika@example.com',
				subject: 'Awesome site: a message from Rika',
			}),
		);
	});

	it('says so when the message could not be sent', async () => {
		vi.spyOn(axios, 'post').mockRejectedValue(new Error('offline'));

		await fillAndSend();

		expect(await screen.findByText(/couldn't be sent/)).toBeInTheDocument();
	});
});
