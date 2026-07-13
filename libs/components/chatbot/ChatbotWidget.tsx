import React, { useEffect, useRef, useState } from 'react';
import { useMutation } from '@apollo/client';
import { IconButton, CircularProgress } from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import SmartToyRoundedIcon from '@mui/icons-material/SmartToyRounded';
import { SEND_MESSAGE } from '../../../apollo/user/mutation';

interface Message {
	role: 'user' | 'ai';
	message: string;
}

interface ConversationTurn {
	role: string;
	content: string;
}

const INITIAL_MESSAGE: Message = {
	role: 'ai',
	message: "Hi! I'm Ventura AI Assistant. How can I help you plan your trip today? ✈️",
};

const ChatbotWidget = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
	const [input, setInput] = useState('');
	const [loading, setLoading] = useState(false);
	const [conversationHistory, setConversationHistory] = useState<ConversationTurn[]>([]);
	const messagesEndRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLInputElement>(null);

	const [sendMessage] = useMutation(SEND_MESSAGE);

	useEffect(() => {
		if (isOpen) {
			setTimeout(() => inputRef.current?.focus(), 150);
		}
	}, [isOpen]);

	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages, loading]);

	const handleSend = async () => {
		const text = input.trim();
		if (!text || loading) return;

		const userMessage: Message = { role: 'user', message: text };
		setMessages((prev) => [...prev, userMessage]);
		setInput('');
		setLoading(true);

		const updatedHistory: ConversationTurn[] = [
			...conversationHistory,
			{ role: 'USER', content: text },
		];

		try {
			const { data } = await sendMessage({
				variables: {
					input: {
						message: text,
						conversationHistory: updatedHistory,
					},
				},
			});

			const aiReply: string = data?.sendMessage?.message ?? 'Sorry, I could not process your request.';
			const aiMessage: Message = { role: 'ai', message: aiReply };
			setMessages((prev) => [...prev, aiMessage]);
			setConversationHistory([...updatedHistory, { role: 'AI', content: aiReply }]);
		} catch {
			setMessages((prev) => [
				...prev,
				{ role: 'ai', message: 'Something went wrong. Please try again.' },
			]);
		} finally {
			setLoading(false);
		}
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	};

	return (
		<div className="chatbot-widget">
			{isOpen && (
				<div className="chatbot-window">
					<div className="chatbot-header">
						<div className="chatbot-header__info">
							<SmartToyRoundedIcon />
							<div>
								<strong>Ventura AI Assistant</strong>
								<span>Always here to help</span>
							</div>
						</div>
						<IconButton className="chatbot-header__close" onClick={() => setIsOpen(false)} aria-label="Close chat">
							<CloseRoundedIcon />
						</IconButton>
					</div>

					<div className="chatbot-messages">
						{messages.map((msg, index) => (
							<div key={index} className={`chatbot-message chatbot-message--${msg.role}`}>
								{msg.role === 'ai' && (
									<div className="chatbot-message__avatar">
										<SmartToyRoundedIcon />
									</div>
								)}
								<div className="chatbot-message__bubble">{msg.message}</div>
							</div>
						))}
						{loading && (
							<div className="chatbot-message chatbot-message--ai">
								<div className="chatbot-message__avatar">
									<SmartToyRoundedIcon />
								</div>
								<div className="chatbot-message__bubble chatbot-message__bubble--typing">
									<span />
									<span />
									<span />
								</div>
							</div>
						)}
						<div ref={messagesEndRef} />
					</div>

					<div className="chatbot-input-area">
						<input
							ref={inputRef}
							type="text"
							placeholder="Ask about destinations, tours..."
							value={input}
							onChange={(e) => setInput(e.target.value)}
							onKeyDown={handleKeyDown}
							disabled={loading}
						/>
						<button
							className="chatbot-send"
							onClick={handleSend}
							disabled={!input.trim() || loading}
							aria-label="Send message"
						>
							{loading ? <CircularProgress size={18} /> : <SendRoundedIcon />}
						</button>
					</div>
				</div>
			)}

			<button
				className={`chatbot-toggle${isOpen ? ' chatbot-toggle--open' : ''}`}
				onClick={() => setIsOpen((prev) => !prev)}
				aria-label={isOpen ? 'Close chat' : 'Open chat'}
			>
				{isOpen ? <CloseRoundedIcon /> : <SmartToyRoundedIcon />}
			</button>
		</div>
	);
};

export default ChatbotWidget;
