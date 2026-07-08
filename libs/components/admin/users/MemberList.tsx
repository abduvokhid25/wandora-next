import React from 'react';
import Link from 'next/link';
import {
	Avatar, Box, Chip, IconButton, Menu, MenuItem, Table, TableBody,
	TableCell, TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Member } from '../../../types/member/member';
import { REACT_APP_API_URL } from '../../../config';
import { MemberStatus, MemberType } from '../../../enums/member.enum';

const ROLE_STYLE: Record<string, { label: string; bg: string; color: string }> = {
	[MemberType.USER]:  { label: 'Traveler', bg: '#ede9fe', color: '#7c3aed' },
	[MemberType.GUIDE]: { label: 'Guide',    bg: '#d1fae5', color: '#059669' },
	[MemberType.ADMIN]: { label: 'Admin',    bg: '#1e293b', color: '#f8fafc' },
};

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
	[MemberStatus.ACTIVE]: { bg: '#d1fae5', color: '#059669' },
	[MemberStatus.BLOCK]:  { bg: '#fef3c7', color: '#d97706' },
	[MemberStatus.DELETE]: { bg: '#fee2e2', color: '#dc2626' },
};

const FLAG_MAP: Record<string, string> = {
	'United States': '🇺🇸',
	'United Kingdom': '🇬🇧',
	'Australia': '🇦🇺',
	'Canada': '🇨🇦',
	'Germany': '🇩🇪',
};

interface MemberPanelListType {
	members: Member[];
	anchorEl: any;
	menuIconClickHandler: (e: any, id: string) => void;
	menuIconCloseHandler: () => void;
	updateMemberHandler: (data: any) => void;
}

export const MemberPanelList = ({
	members,
	anchorEl,
	menuIconClickHandler,
	menuIconCloseHandler,
	updateMemberHandler,
}: MemberPanelListType) => {
	return (
		<TableContainer>
			<Table>
				<TableHead>
					<TableRow sx={{ '& th': { fontSize: 12, fontWeight: 600, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', py: 1.5, whiteSpace: 'nowrap' } }}>
						<TableCell sx={{ pl: 3 }}>Member</TableCell>
						<TableCell>Contact</TableCell>
						<TableCell>Role</TableCell>
						<TableCell>Country</TableCell>
						<TableCell>Tours</TableCell>
						<TableCell>Status</TableCell>
						<TableCell>Joined At</TableCell>
						<TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{members.length === 0 && (
						<TableRow>
							<TableCell colSpan={8} align="center" sx={{ py: 6, color: '#94a3b8', fontSize: 14 }}>
								No members found
							</TableCell>
						</TableRow>
					)}
					{members.map((member: Member, index: number) => {
						const img = member.memberImage
							? `${REACT_APP_API_URL}/${member.memberImage}`
							: '/img/profile/defaultUser.svg';
						const role     = ROLE_STYLE[member.memberType] ?? ROLE_STYLE[MemberType.USER];
						const statusSt = STATUS_STYLE[member.memberStatus] ?? STATUS_STYLE[MemberStatus.ACTIVE];
						const address  = member.memberAddress ?? '';
						const flag     = FLAG_MAP[address] ?? '';
						const joined   = member.createdAt
							? new Date(member.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
							: '—';

						return (
							<TableRow
								key={member._id}
								hover
								sx={{ '& td': { borderBottom: '1px solid #f8fafc', py: 1.8 }, '&:last-child td': { borderBottom: 0 } }}
							>
								{/* Member */}
								<TableCell sx={{ pl: 3, minWidth: 220 }}>
									<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
										<Link href={`/member?memberId=${member._id}`} style={{ textDecoration: 'none', flexShrink: 0 }}>
											<Avatar src={img} sx={{ width: 36, height: 36 }} />
										</Link>
										<Box>
											<Link href={`/member?memberId=${member._id}`} style={{ textDecoration: 'none' }}>
												<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.3, '&:hover': { color: '#4f46e5' } }}>
													{member.memberNick}
												</Typography>
											</Link>
											{member.memberFullName && (
												<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>{member.memberFullName}</Typography>
											)}
										</Box>
									</Box>
								</TableCell>

								{/* Contact */}
								<TableCell sx={{ fontSize: 13, color: '#64748b' }}>{member.memberPhone}</TableCell>

								{/* Role */}
								<TableCell>
									<Chip
										label={role.label}
										size="small"
										onClick={(e: any) => menuIconClickHandler(e, `type-${member._id}`)}
										sx={{ fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px', cursor: 'pointer', background: role.bg, color: role.color }}
									/>
									<Menu
										anchorEl={anchorEl[`type-${member._id}`]}
										open={Boolean(anchorEl[`type-${member._id}`])}
										onClose={menuIconCloseHandler}
										PaperProps={{ sx: { borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', minWidth: 130 } }}
									>
										{Object.values(MemberType)
											.filter((t) => t !== member.memberType)
											.map((t) => (
												<MenuItem key={t} onClick={() => updateMemberHandler({ _id: member._id, memberType: t })} sx={{ fontSize: 13 }}>
													{ROLE_STYLE[t]?.label ?? t}
												</MenuItem>
											))}
									</Menu>
								</TableCell>

								{/* Country */}
								<TableCell>
									<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
										{flag && <Typography sx={{ fontSize: 18, lineHeight: 1 }}>{flag}</Typography>}
										<Typography sx={{ fontSize: 13, color: '#475569' }}>{address || '—'}</Typography>
									</Box>
								</TableCell>

								{/* Tours */}
								<TableCell sx={{ fontSize: 13, color: '#475569' }}>{member.memberTours ?? 0}</TableCell>

								{/* Status */}
								<TableCell>
									<Chip
										label={member.memberStatus === MemberStatus.BLOCK ? 'Blocked' : member.memberStatus === MemberStatus.DELETE ? 'Deleted' : 'Active'}
										size="small"
										onClick={(e: any) => menuIconClickHandler(e, `status-${member._id}`)}
										sx={{ fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px', cursor: 'pointer', background: statusSt.bg, color: statusSt.color }}
									/>
									<Menu
										anchorEl={anchorEl[`status-${member._id}`]}
										open={Boolean(anchorEl[`status-${member._id}`])}
										onClose={menuIconCloseHandler}
										PaperProps={{ sx: { borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', minWidth: 130 } }}
									>
										{Object.values(MemberStatus)
											.filter((s) => s !== member.memberStatus)
											.map((s) => (
												<MenuItem key={s} onClick={() => updateMemberHandler({ _id: member._id, memberStatus: s })} sx={{ fontSize: 13 }}>
													{s === MemberStatus.ACTIVE ? 'Active' : s === MemberStatus.BLOCK ? 'Block' : 'Delete'}
												</MenuItem>
											))}
									</Menu>
								</TableCell>

								{/* Joined */}
								<TableCell sx={{ fontSize: 13, color: '#64748b' }}>{joined}</TableCell>

								{/* Actions */}
								<TableCell align="right" sx={{ pr: 2 }}>
									<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
										<Link href={`/member?memberId=${member._id}`}>
											<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#4f46e5', background: '#eef2ff' } }}>
												<VisibilityOutlinedIcon sx={{ fontSize: 17 }} />
											</IconButton>
										</Link>
										<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#0891b2', background: '#e0f7fa' } }}>
											<EditOutlinedIcon sx={{ fontSize: 17 }} />
										</IconButton>
										<IconButton
											size="small"
											sx={{ color: '#94a3b8', '&:hover': { color: '#1e293b', background: '#f1f5f9' } }}
											onClick={(e: any) => menuIconClickHandler(e, `more-${member._id}`)}
										>
											<MoreVertIcon sx={{ fontSize: 17 }} />
										</IconButton>
									</Box>
								</TableCell>
							</TableRow>
						);
					})}
				</TableBody>
			</Table>
		</TableContainer>
	);
};
