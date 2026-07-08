import { useEffect, useRef, useCallback } from 'react';

const WS_URL = process.env.NEXT_PUBLIC_WS_URL ?? 'ws://localhost:4000';

export const useSocket = (onNotification?: (data: any) => void) => {
	const wsRef = useRef<WebSocket | null>(null);
	const onNotifRef = useRef(onNotification);
	onNotifRef.current = onNotification;

	useEffect(() => {
		if (typeof window === 'undefined') return;
		const token = localStorage.getItem('accessToken');
		if (!token) return;

		const ws = new WebSocket(`${WS_URL}?token=${token}`);
		wsRef.current = ws;

		ws.onmessage = (e) => {
			try {
				const msg = JSON.parse(e.data);
				if (msg.event === 'notification' && onNotifRef.current) {
					onNotifRef.current(msg.data);
				}
			} catch {}
		};

		ws.onerror = () => {};

		return () => {
			ws.close();
			wsRef.current = null;
		};
	}, []);

	const send = useCallback((event: string, data: any) => {
		if (wsRef.current?.readyState === WebSocket.OPEN) {
			wsRef.current.send(JSON.stringify({ event, data }));
		}
	}, []);

	return { send };
};
