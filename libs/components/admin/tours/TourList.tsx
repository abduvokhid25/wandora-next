import React from 'react';
import Link from 'next/link';
import { Box, Avatar, Chip, IconButton, Table, TableBody, TableCell, TableHead, TableRow, TableContainer, Menu, MenuItem, Typography } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import { Tour } from '../../../types/tour/tour';
import { REACT_APP_API_URL } from '../../../config';
import { TourStatus } from '../../../enums/tour.enum';

const STATUS_STYLE: Record<string, { label: string; bg: string; color: string }> = {
	[TourStatus.ACTIVE]:  { label: 'Published', bg: '#dcfce7', color: '#16a34a' },
	[TourStatus.PAUSED]:  { label: 'Draft',     bg: '#f1f5f9', color: '#64748b' },
	[TourStatus.DELETE]:  { label: 'Inactive',  bg: '#fee2e2', color: '#dc2626' },
};

interface TourPanelListProps {
	tours?: Tour[];
	anchorEl: any;
	menuIconClickHandler: (e: any, index: number) => void;
	menuIconCloseHandler: () => void;
	updateTourHandler?: (data: any) => void;
	removeTourHandler?: (id: string) => void;
}

export const TourPanelList = ({ tours = [], anchorEl, menuIconClickHandler, menuIconCloseHandler, updateTourHandler, removeTourHandler }: TourPanelListProps) => {
	return (
		<TableContainer>
			<Table>
				<TableHead>
					<TableRow sx={{ '& th': { fontSize: 12, fontWeight: 600, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', py: 1.5, whiteSpace: 'nowrap' } }}>
						<TableCell>Tour</TableCell>
						<TableCell>Destination</TableCell>
						<TableCell>Price</TableCell>
						<TableCell>Duration</TableCell>
						<TableCell>Bookings</TableCell>
						<TableCell>Rating</TableCell>
						<TableCell>Status</TableCell>
						<TableCell align="right">Actions</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{tours.length === 0 && (
						<TableRow>
							<TableCell colSpan={8} align="center" sx={{ py: 6, color: '#94a3b8', fontSize: 14 }}>
								No tours found
							</TableCell>
						</TableRow>
					)}

					{tours.map((tour: Tour, index: number) => {
						const tourImage = tour?.tourImages?.[0] ? `${REACT_APP_API_URL}/${tour.tourImages[0]}` : '/img/banner/header1.svg';
						const statusStyle = STATUS_STYLE[tour.tourStatus] ?? STATUS_STYLE[TourStatus.PAUSED];

						return (
							<TableRow
								key={tour._id}
								hover
								sx={{ '& td': { borderBottom: '1px solid #f8fafc', py: 1.5 }, '&:last-child td': { borderBottom: 0 } }}
							>
								{/* Tour name + image */}
								<TableCell sx={{ minWidth: 220 }}>
									<Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
										<Avatar
											src={tourImage}
											variant="rounded"
											sx={{ width: 40, height: 40, borderRadius: '8px' }}
										/>
										<Box>
											{tour.tourStatus === TourStatus.ACTIVE ? (
												<Link href={`/tours/detail?id=${tour._id}`} style={{ textDecoration: 'none' }}>
													<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', '&:hover': { color: '#4f46e5' } }}>
														{tour.tourTitle}
													</Typography>
												</Link>
											) : (
												<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>
													{tour.tourTitle}
												</Typography>
											)}
											<Typography sx={{ fontSize: 11, color: '#94a3b8', mt: 0.2 }}>
												by {tour.memberData?.memberNick ?? '—'}
											</Typography>
										</Box>
									</Box>
								</TableCell>

								{/* Destination */}
								<TableCell sx={{ fontSize: 13, color: '#475569' }}>
									{tour.tourDestination ?? '—'}
								</TableCell>

								{/* Price */}
								<TableCell sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b' }}>
									${tour.tourPrice?.toLocaleString() ?? '—'}
								</TableCell>

								{/* Duration */}
								<TableCell sx={{ fontSize: 13, color: '#475569', whiteSpace: 'nowrap' }}>
									{tour.tourDuration ? `${tour.tourDuration} Days` : '—'}
								</TableCell>

								{/* Bookings (tourViews as proxy) */}
								<TableCell sx={{ fontSize: 13, color: '#475569' }}>
									{tour.tourViews ?? 0}
								</TableCell>

								{/* Rating */}
								<TableCell>
									<Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
										<StarRoundedIcon sx={{ fontSize: 14, color: '#f59e0b' }} />
										<Typography sx={{ fontSize: 13, color: '#475569' }}>
											{tour.tourRating?.toFixed(1) ?? '—'}
										</Typography>
									</Box>
								</TableCell>

								{/* Status */}
								<TableCell>
									<Chip
										label={statusStyle.label}
										size="small"
										sx={{
											fontSize: 11,
											height: 22,
											fontWeight: 600,
											background: statusStyle.bg,
											color: statusStyle.color,
											borderRadius: '6px',
										}}
									/>
								</TableCell>

								{/* Actions */}
								<TableCell align="right">
									<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
										<Link href={`/tours/detail?id=${tour._id}`}>
											<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#4f46e5', background: '#eef2ff' } }}>
												<EditOutlinedIcon fontSize="small" />
											</IconButton>
										</Link>

										<IconButton
											size="small"
											sx={{ color: '#94a3b8', '&:hover': { color: '#dc2626', background: '#fee2e2' } }}
											onClick={() => removeTourHandler?.(tour._id)}
										>
											<DeleteOutlineIcon fontSize="small" />
										</IconButton>

										<IconButton
											size="small"
											sx={{ color: '#94a3b8', '&:hover': { color: '#1e293b', background: '#f1f5f9' } }}
											onClick={(e) => menuIconClickHandler(e, index)}
										>
											<MoreHorizIcon fontSize="small" />
										</IconButton>

										<Menu
											anchorEl={anchorEl[index]}
											open={Boolean(anchorEl[index])}
											onClose={menuIconCloseHandler}
											PaperProps={{ sx: { borderRadius: '10px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', minWidth: 140 } }}
										>
											{Object.values(TourStatus)
												.filter((s) => s !== tour.tourStatus)
												.map((status) => (
													<MenuItem
														key={status}
														onClick={() => updateTourHandler?.({ _id: tour._id, tourStatus: status })}
														sx={{ fontSize: 13 }}
													>
														Change to {STATUS_STYLE[status]?.label ?? status}
													</MenuItem>
												))}
										</Menu>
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
