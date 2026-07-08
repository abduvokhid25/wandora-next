'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { useQuery, useMutation, useReactiveVar } from '@apollo/client';
import { userVar } from '../../../apollo/store';
import decodeJWT from 'jwt-decode';
import { getJwtToken, updateUserInfo } from '../../auth';
import { MemberType } from '../../enums/member.enum';
import { CustomJwtPayload } from '../../types/customJwtPayload';
import { REACT_APP_API_URL } from '../../config';
import AgentSidebar from './AgentSidebar';
import { GET_CONVERSATIONS, GET_MESSAGES } from '../../../apollo/agent/query';
import { SEND_MESSAGE, MARK_CONVERSATION_READ } from '../../../apollo/agent/mutation';
import { useSocket } from '../../hooks/useSocket';
import SendRoundedIcon from '@mui/icons-material/SendRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';

const formatTime = (iso: string) => {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffDays === 0) return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  if (diffDays === 1) return 'Yesterday';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function AgentMessagesPage() {
  const router = useRouter();
  const user = useReactiveVar(userVar);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [localMessages, setLocalMessages] = useState<any[]>([]);
  const [localConvs, setLocalConvs] = useState<any[]>([]);
  const [searchQ, setSearchQ] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const jwt = getJwtToken();
    if (!jwt) { void router.replace('/login'); return; }
    const claims = decodeJWT<CustomJwtPayload>(jwt);
    if (claims.memberType !== MemberType.GUIDE) { void router.replace('/'); return; }
    updateUserInfo(jwt);
  }, [router]);

  const { data: convsData, refetch: refetchConvs } = useQuery(GET_CONVERSATIONS, {
    variables: { input: { page: 1, limit: 30 } },
    fetchPolicy: 'network-only',
    onCompleted: (d) => setLocalConvs(d?.getConversations?.list ?? []),
  });

  const { data: msgsData, refetch: refetchMessages } = useQuery(GET_MESSAGES, {
    variables: { input: { conversationId: activeConvId, page: 1, limit: 50 } },
    skip: !activeConvId,
    fetchPolicy: 'network-only',
    onCompleted: (d) => setLocalMessages((d?.getMessages?.list ?? []).slice().reverse()),
  });

  const [sendMessage, { loading: sending }] = useMutation(SEND_MESSAGE, {
    onCompleted: (d) => {
      setLocalMessages(prev => [...prev, d.sendMessage]);
      setText('');
      refetchConvs();
    },
  });

  const [markRead] = useMutation(MARK_CONVERSATION_READ);

  useSocket((data) => {
    // data is the notification payload — messages come as a separate WS event
    // handled by refetch on focus; real-time handled via notification system
    refetchConvs();
  });

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [localMessages]);

  const handleSelectConv = async (conv: any) => {
    setActiveConvId(conv._id);
    setLocalMessages([]);
    if (conv.unreadCount > 0) {
      await markRead({ variables: { conversationId: conv._id } });
      setLocalConvs(prev => prev.map(c => c._id === conv._id ? { ...c, unreadCount: 0 } : c));
    }
  };

  const handleSend = async () => {
    const trimmed = text.trim();
    if (!trimmed || !activeConvId) return;
    const activeConv = localConvs.find(c => c._id === activeConvId);
    const receiverId = activeConv?.customerId === user?._id ? activeConv?.agentId : activeConv?.customerId;
    await sendMessage({ variables: { input: { conversationId: activeConvId, receiverId: receiverId?.toString(), text: trimmed } } });
  };

  const activeConv = localConvs.find(c => c._id === activeConvId);
  const otherPerson = activeConv
    ? (activeConv.agentId?.toString() === user?._id?.toString() ? activeConv.customerData : activeConv.agentData)
    : null;

  const filteredConvs = localConvs.filter(c => {
    const name = (c.customerData?.memberFullName || c.customerData?.memberNick || '').toLowerCase();
    return name.includes(searchQ.toLowerCase());
  });

  const agentUser = user
    ? { fullName: user.memberFullName || user.memberNick || 'Agent', nick: user.memberNick || '', avatarUrl: user.memberImage ? `${REACT_APP_API_URL}/${user.memberImage}` : undefined, memberType: user.memberType }
    : undefined;

  const totalUnread = localConvs.reduce((s, c) => s + (c.unreadCount ?? 0), 0);

  return (
    <div className="apShell">
      <AgentSidebar activeId="messages" user={agentUser} unreadMessages={totalUnread} />

      <main className="apMain apMain--messages">
        <div className="apMsgLayout">
          {/* Conversations list */}
          <div className="apConvList">
            <div className="apConvList__header">
              <h2 className="apConvList__title">Conversations</h2>
            </div>
            <div className="apConvList__search">
              <SearchRoundedIcon sx={{ fontSize: 16, color: '#9ca3af' }} />
              <input
                placeholder="Search conversations..."
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                className="apConvList__searchInput"
              />
            </div>
            <div className="apConvList__items">
              {filteredConvs.map(conv => {
                const other = conv.agentId?.toString() === user?._id?.toString() ? conv.customerData : conv.agentData;
                return (
                  <div
                    key={conv._id}
                    className={`apConvItem${activeConvId === conv._id ? ' apConvItem--active' : ''}`}
                    onClick={() => handleSelectConv(conv)}
                  >
                    <div
                      className="apConvItem__avatar"
                      style={{ backgroundImage: other?.memberImage ? `url(${REACT_APP_API_URL}/${other.memberImage})` : 'url(/img/profile/defaultUser.svg)' }}
                    />
                    <div className="apConvItem__body">
                      <div className="apConvItem__top">
                        <span className="apConvItem__name">{other?.memberFullName || other?.memberNick || 'Customer'}</span>
                        {conv.lastMessageAt && (
                          <span className="apConvItem__time">{formatTime(conv.lastMessageAt)}</span>
                        )}
                      </div>
                      <p className="apConvItem__last">{conv.lastMessage || 'No messages yet'}</p>
                    </div>
                    {conv.unreadCount > 0 && (
                      <span className="apConvItem__badge">{conv.unreadCount}</span>
                    )}
                  </div>
                );
              })}
              {filteredConvs.length === 0 && (
                <p className="apEmpty" style={{ padding: '24px 16px' }}>No conversations yet.</p>
              )}
            </div>
          </div>

          {/* Message area */}
          {activeConvId ? (
            <div className="apMsgArea">
              <div className="apMsgArea__header">
                <div
                  className="apMsgArea__avatar"
                  style={{ backgroundImage: otherPerson?.memberImage ? `url(${REACT_APP_API_URL}/${otherPerson.memberImage})` : 'url(/img/profile/defaultUser.svg)' }}
                />
                <div>
                  <p className="apMsgArea__name">{otherPerson?.memberFullName || otherPerson?.memberNick || 'Customer'}</p>
                  <span className="apMsgArea__status">Active</span>
                </div>
              </div>

              <div className="apMsgArea__messages">
                {localMessages.map((msg: any) => {
                  const isMine = msg.senderId?.toString() === user?._id?.toString();
                  return (
                    <div key={msg._id} className={`apMsg${isMine ? ' apMsg--mine' : ''}`}>
                      {!isMine && (
                        <div
                          className="apMsg__avatar"
                          style={{ backgroundImage: otherPerson?.memberImage ? `url(${REACT_APP_API_URL}/${otherPerson.memberImage})` : 'url(/img/profile/defaultUser.svg)' }}
                        />
                      )}
                      <div className="apMsg__bubble">
                        <p>{msg.text}</p>
                        <span className="apMsg__time">{formatTime(msg.createdAt)}</span>
                      </div>
                    </div>
                  );
                })}
                <div ref={bottomRef} />
              </div>

              <div className="apMsgArea__input">
                <input
                  className="apMsgArea__textInput"
                  placeholder="Type your message..."
                  value={text}
                  onChange={e => setText(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                />
                <button className="apMsgArea__send" onClick={handleSend} disabled={sending || !text.trim()}>
                  <SendRoundedIcon sx={{ fontSize: 18 }} />
                  Send
                </button>
              </div>
            </div>
          ) : (
            <div className="apMsgArea apMsgArea--empty">
              <div className="apMsgArea__emptyState">
                <span className="apMsgArea__emptyIcon">💬</span>
                <p>Select a conversation to start messaging</p>
              </div>
            </div>
          )}

          {/* Customer details (right panel) */}
          {activeConv && otherPerson && (
            <div className="apCustomerPanel">
              <h3 className="apCustomerPanel__title">Customer Details</h3>
              <div className="apCustomerPanel__profile">
                <div
                  className="apCustomerPanel__avatar"
                  style={{ backgroundImage: otherPerson.memberImage ? `url(${REACT_APP_API_URL}/${otherPerson.memberImage})` : 'url(/img/profile/defaultUser.svg)' }}
                />
                <p className="apCustomerPanel__name">{otherPerson.memberFullName || otherPerson.memberNick}</p>
                <p className="apCustomerPanel__phone">{otherPerson.memberPhone || ''}</p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
