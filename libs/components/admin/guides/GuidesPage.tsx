import React, { useState } from 'react';
import {
	Avatar, Box, Button, Chip, IconButton, InputAdornment, MenuItem,
	OutlinedInput, Pagination, Select, Table, TableBody, TableCell,
	TableContainer, TableHead, TableRow, Typography,
} from '@mui/material';

// MUI v5 + TypeScript 4.6 TS2590 workaround: cast Box to bypass union complexity
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const Bx = Box as any;
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import FileDownloadOutlinedIcon from '@mui/icons-material/FileDownloadOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { sweetConfirmAlert, sweetErrorHandling } from '../../../sweetAlert';
import { useMutation, useQuery } from '@apollo/client';
import {
	UPDATE_BOARD_ARTICLE_BY_ADMIN,
	REMOVE_BOARD_ARTICLE_BY_ADMIN,
} from '../../../../apollo/admin/mutation';
import { GET_ALL_BOARD_ARTICLES_BY_ADMIN } from '../../../../apollo/admin/query';
import { BoardArticle } from '../../../types/board-article/board-article';
import { AllBoardArticlesInquiry } from '../../../types/board-article/board-article.input';
import { BoardArticleCategory, BoardArticleStatus } from '../../../enums/board-article.enum';
import { REACT_APP_API_URL } from '../../../config';
import { T } from '../../../types/common';

// ── Category config ──────────────────────────────────────────────────────────

const CATEGORIES: Array<{ label: string; value: string; count: number; color: string; bg: string }> = [
	{ label: 'All Categories', value: 'ALL',                             count: 56, color: '#4f46e5', bg: '#eef2ff' },
	{ label: 'Travel Tips',    value: BoardArticleCategory.FREE,         count: 12, color: '#0891b2', bg: '#e0f7fa' },
	{ label: 'Destinations',   value: BoardArticleCategory.RECOMMEND,   count: 18, color: '#059669', bg: '#d1fae5' },
	{ label: 'Culture',        value: BoardArticleCategory.NEWS,         count: 8,  color: '#d97706', bg: '#fef3c7' },
	{ label: 'Food & Drink',   value: BoardArticleCategory.HUMOR,       count: 7,  color: '#dc2626', bg: '#fee2e2' },
];

const CAT_LABEL: Record<string, { label: string; color: string; bg: string }> = {
	[BoardArticleCategory.FREE]:      { label: 'Travel Tips',  color: '#0891b2', bg: '#e0f7fa' },
	[BoardArticleCategory.RECOMMEND]: { label: 'Destinations', color: '#059669', bg: '#d1fae5' },
	[BoardArticleCategory.NEWS]:      { label: 'Culture',      color: '#d97706', bg: '#fef3c7' },
	[BoardArticleCategory.HUMOR]:     { label: 'Food & Drink', color: '#dc2626', bg: '#fee2e2' },
};

const STATUS_STYLE: Record<string, { label: string; bg: string; color: string }> = {
	[BoardArticleStatus.ACTIVE]: { label: 'Published', bg: '#d1fae5', color: '#059669' },
	[BoardArticleStatus.DELETE]: { label: 'Draft',     bg: '#f1f5f9', color: '#64748b' },
};

const STATUS_OPTIONS = ['All Statuses', 'Published', 'Draft'];

// ── Component ────────────────────────────────────────────────────────────────

interface GuidesPageProps {
	initialInquiry?: AllBoardArticlesInquiry;
}

// ── Sub-components (extracted to avoid TS2590 union complexity) ─────────────

interface SidebarProps {
	activeCategory: string;
	onSelect: (val: string) => void;
}

const CategorySidebar = ({ activeCategory, onSelect }: SidebarProps): any => (
	<div className="adCard" style={{ width: 220, flexShrink: 0, padding: 0, overflow: 'hidden' }}>
		<div style={{ padding: '14px 16px', fontSize: 12, fontWeight: 700, color: '#94a3b8', letterSpacing: 0.8, textTransform: 'uppercase', borderBottom: '1px solid #f1f5f9' }}>
			Categories
		</div>
		<div style={{ paddingTop: 4, paddingBottom: 4 }}>
			{CATEGORIES.map((cat) => {
				const isActive = activeCategory === cat.value;
				return (
					<div
						key={cat.value}
						role="button"
						tabIndex={0}
						onClick={() => onSelect(cat.value)}
						onKeyDown={(e) => e.key === 'Enter' && onSelect(cat.value)}
						style={{
							display: 'flex', alignItems: 'center', justifyContent: 'space-between',
							padding: '9px 16px', cursor: 'pointer', borderRadius: 6, margin: '0 8px',
							background: isActive ? cat.bg : 'transparent', transition: 'background 0.15s',
						}}
					>
						<span style={{ fontSize: 13, fontWeight: isActive ? 600 : 500, color: isActive ? cat.color : '#475569' }}>
							{cat.label}
						</span>
						<span style={{
							minWidth: 22, height: 20, borderRadius: 6, padding: '0 6px',
							background: isActive ? cat.color : '#f1f5f9',
							display: 'flex', alignItems: 'center', justifyContent: 'center',
							fontSize: 11, fontWeight: 600, color: isActive ? '#fff' : '#64748b',
						}}>
							{cat.count}
						</span>
					</div>
				);
			})}
		</div>
	</div>
);

const GuidesHeader = (): any => (
	<Bx className="adHeader">
		<Bx>
			<Typography className="adPageTitle">Guides / Articles Management</Typography>
			<Typography className="adPageSub">Create, edit and manage travel guides and articles.</Typography>
		</Bx>
		<Button
			variant="contained"
			startIcon={<AddRoundedIcon />}
			sx={{ fontSize: 13, fontWeight: 600, borderRadius: '8px', background: '#4f46e5', textTransform: 'none', boxShadow: 'none', '&:hover': { background: '#4338ca', boxShadow: 'none' } }}
		>
			Add New Article
		</Button>
	</Bx>
);

// ── Main page ────────────────────────────────────────────────────────────────

const GuidesPage = ({ initialInquiry }: GuidesPageProps): any => {
	const defaultInquiry: AllBoardArticlesInquiry = initialInquiry ?? {
		page: 1, limit: 10, sort: 'createdAt', search: {},
	};

	const [inquiry, setInquiry]       = useState<AllBoardArticlesInquiry>(defaultInquiry);
	const [articles, setArticles]     = useState<BoardArticle[]>([]);
	const [total, setTotal]           = useState(0);
	const [activeCategory, setActiveCat] = useState('ALL');
	const [search, setSearch]         = useState('');
	const [statusFilter, setStatusFilter] = useState('All Statuses');

	/** Apollo **/
	const [_updateArticle] = useMutation(UPDATE_BOARD_ARTICLE_BY_ADMIN);
	const [removeArticle] = useMutation(REMOVE_BOARD_ARTICLE_BY_ADMIN);

	const { refetch } = useQuery(GET_ALL_BOARD_ARTICLES_BY_ADMIN, {
		fetchPolicy: 'network-only',
		variables: { input: inquiry },
		notifyOnNetworkStatusChange: true,
		onCompleted: (data: T) => {
			setArticles(data?.getAllBoardArticlesByAdmin?.list ?? []);
			setTotal(data?.getAllBoardArticlesByAdmin?.metaCounter[0]?.total ?? 0);
		},
	});

	/** Handlers **/
	const categoryHandler = (value: string) => {
		setActiveCat(value);
		const newInquiry: AllBoardArticlesInquiry = { ...inquiry, page: 1, search: { ...inquiry.search } };
		if (value === 'ALL') {
			delete newInquiry.search.articleCategory;
		} else {
			newInquiry.search.articleCategory = value as BoardArticleCategory;
		}
		setInquiry(newInquiry);
	};

	const searchHandler = () => {
		const statusMap: Record<string, BoardArticleStatus | undefined> = {
			Published: BoardArticleStatus.ACTIVE,
			Draft:     BoardArticleStatus.DELETE,
		};
		setInquiry({
			...inquiry,
			page: 1,
			search: {
				...inquiry.search,
				...(statusMap[statusFilter] ? { articleStatus: statusMap[statusFilter] } : {}),
			},
		});
	};

	const removeHandler = async (id: string) => {
		try {
			if (await sweetConfirmAlert('Are you sure you want to remove this article?')) {
				await removeArticle({ variables: { input: id } });
				await refetch({ input: inquiry });
			}
		} catch (err: any) {
			sweetErrorHandling(err).then();
		}
	};

	const pageChangeHandler = (_: any, page: number) => {
		setInquiry({ ...inquiry, page });
	};

	const totalPages  = Math.ceil(total / inquiry.limit);
	const showingFrom = total === 0 ? 0 : (inquiry.page - 1) * inquiry.limit + 1;
	const showingTo   = Math.min(inquiry.page * inquiry.limit, total);

	return (
		<div className="adDashboard">
			<GuidesHeader />

			{/* Body: sidebar + main */}
			<Bx sx={{ display: 'flex', gap: 2.5, alignItems: 'flex-start' }}>
				{/* Sidebar */}
				<CategorySidebar activeCategory={activeCategory} onSelect={categoryHandler} />

				{/* Main content */}
				<Bx sx={{ flex: 1, minWidth: 0 }}>
					<Bx className="adCard" sx={{ p: 0, overflow: 'hidden' }}>
						{/* Filters */}
						<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2.5, py: 2, borderBottom: '1px solid #f1f5f9', flexWrap: 'wrap' }}>
							<OutlinedInput
								placeholder="Search articles..."
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								onKeyDown={(e) => e.key === 'Enter' && searchHandler()}
								size="small"
								startAdornment={<InputAdornment position="start"><SearchRoundedIcon sx={{ fontSize: 17, color: '#94a3b8' }} /></InputAdornment>}
								sx={{ width: 210, fontSize: 13, borderRadius: '8px', '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}
							/>
							<Select value={activeCategory === 'ALL' ? 'All Categories' : (CAT_LABEL[activeCategory]?.label ?? 'All Categories')}
								onChange={(e) => {
									const found = CATEGORIES.find((c) => c.label === e.target.value);
									if (found) categoryHandler(found.value);
								}}
								size="small"
								sx={{ fontSize: 13, borderRadius: '8px', minWidth: 145, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
								{CATEGORIES.map((c) => <MenuItem key={c.value} value={c.label} sx={{ fontSize: 13 }}>{c.label}</MenuItem>)}
							</Select>
							<Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} size="small"
								sx={{ fontSize: 13, borderRadius: '8px', minWidth: 128, '& .MuiOutlinedInput-notchedOutline': { borderColor: '#e2e8f0' } }}>
								{STATUS_OPTIONS.map((s) => <MenuItem key={s} value={s} sx={{ fontSize: 13 }}>{s}</MenuItem>)}
							</Select>
							<Button startIcon={<TuneRoundedIcon />} onClick={searchHandler}
								sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}>
								More Filters
							</Button>
							<Bx sx={{ flex: 1 }} />
							<Button startIcon={<FileDownloadOutlinedIcon />}
								sx={{ fontSize: 13, fontWeight: 500, borderRadius: '8px', border: '1px solid #e2e8f0', color: '#475569', textTransform: 'none', background: '#fff', '&:hover': { background: '#f8fafc' } }}>
								Export
							</Button>
						</Bx>

						{/* Table */}
						<TableContainer>
							<Table>
								<TableHead>
									<TableRow sx={{ '& th': { fontSize: 12, fontWeight: 600, color: '#94a3b8', borderBottom: '1px solid #f1f5f9', py: 1.5, whiteSpace: 'nowrap' } }}>
										<TableCell sx={{ pl: 3 }}>Article</TableCell>
										<TableCell>Category</TableCell>
										<TableCell>Author</TableCell>
										<TableCell>Views</TableCell>
										<TableCell>Status</TableCell>
										<TableCell>Published At</TableCell>
										<TableCell align="right" sx={{ pr: 3 }}>Actions</TableCell>
									</TableRow>
								</TableHead>
								<TableBody>
									{articles.length === 0 && (
										<TableRow>
											<TableCell colSpan={7} align="center" sx={{ py: 6, color: '#94a3b8', fontSize: 14 }}>
												No articles found
											</TableCell>
										</TableRow>
									)}
									{articles.map((article: BoardArticle) => {
										const catInfo  = CAT_LABEL[article.articleCategory] ?? { label: article.articleCategory, color: '#64748b', bg: '#f1f5f9' };
										const stInfo   = STATUS_STYLE[article.articleStatus] ?? STATUS_STYLE[BoardArticleStatus.DELETE];
										const authorImg = article.memberData?.memberImage
											? `${REACT_APP_API_URL}/${article.memberData.memberImage}`
											: '/img/profile/defaultUser.svg';
										const articleImg = article.articleImage
											? `${REACT_APP_API_URL}/${article.articleImage}`
											: '/img/banner/header1.svg';
										const publishedAt = article.articleStatus === BoardArticleStatus.ACTIVE
											? new Date(article.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
											: '—';

										return (
											<TableRow key={article._id} hover
												sx={{ '& td': { borderBottom: '1px solid #f8fafc', py: 1.8 }, '&:last-child td': { borderBottom: 0 } }}>
												{/* Article */}
												<TableCell sx={{ pl: 3, minWidth: 260 }}>
													<Bx sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
														<Avatar variant="rounded" src={articleImg}
															sx={{ width: 56, height: 40, borderRadius: '8px', flexShrink: 0 }} />
														<Bx>
															<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.3 }}>
																{article.articleTitle}
															</Typography>
															<Typography sx={{ fontSize: 11, color: '#94a3b8', mt: 0.3,
																overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 200 }}>
																{article.articleContent?.slice(0, 60)}...
															</Typography>
														</Bx>
													</Bx>
												</TableCell>

												{/* Category */}
												<TableCell>
													<Chip label={catInfo.label} size="small" sx={{
														fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px',
														background: catInfo.bg, color: catInfo.color,
													}} />
												</TableCell>

												{/* Author */}
												<TableCell sx={{ minWidth: 180 }}>
													<Bx sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
														<Avatar src={authorImg} sx={{ width: 30, height: 30, fontSize: 12 }} />
														<Bx>
															<Typography sx={{ fontSize: 13, fontWeight: 600, color: '#1e293b', lineHeight: 1.3 }}>
																{article.memberData?.memberNick ?? '—'}
															</Typography>
															<Typography sx={{ fontSize: 11, color: '#94a3b8' }}>
																{article.memberData?.memberPhone ?? ''}
															</Typography>
														</Bx>
													</Bx>
												</TableCell>

												{/* Views */}
												<TableCell sx={{ fontSize: 13, color: '#475569' }}>
													{article.articleViews?.toLocaleString() ?? 0}
												</TableCell>

												{/* Status */}
												<TableCell>
													<Chip label={stInfo.label} size="small" sx={{
														fontSize: 11, height: 22, fontWeight: 600, borderRadius: '6px',
														background: stInfo.bg, color: stInfo.color,
													}} />
												</TableCell>

												{/* Published At */}
												<TableCell sx={{ fontSize: 13, color: '#64748b' }}>{publishedAt}</TableCell>

												{/* Actions */}
												<TableCell align="right" sx={{ pr: 2 }}>
													<Bx sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
														<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#4f46e5', background: '#eef2ff' } }}>
															<VisibilityOutlinedIcon sx={{ fontSize: 17 }} />
														</IconButton>
														<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#0891b2', background: '#e0f7fa' } }}>
															<EditOutlinedIcon sx={{ fontSize: 17 }} />
														</IconButton>
														<IconButton size="small"
															onClick={() => removeHandler(article._id)}
															sx={{ color: '#94a3b8', '&:hover': { color: '#dc2626', background: '#fee2e2' } }}>
															<DeleteOutlineIcon sx={{ fontSize: 17 }} />
														</IconButton>
														<IconButton size="small" sx={{ color: '#94a3b8', '&:hover': { color: '#1e293b', background: '#f1f5f9' } }}>
															<MoreVertIcon sx={{ fontSize: 17 }} />
														</IconButton>
													</Bx>
												</TableCell>
											</TableRow>
										);
									})}
								</TableBody>
							</Table>
						</TableContainer>

						{/* Pagination */}
						<Bx sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2, borderTop: '1px solid #f1f5f9' }}>
							<Typography sx={{ fontSize: 12, color: '#64748b' }}>
								{total > 0 ? `Showing ${showingFrom} to ${showingTo} of ${total} articles` : 'No articles'}
							</Typography>
							{totalPages > 1 && (
								<Pagination count={totalPages} page={inquiry.page} onChange={pageChangeHandler} size="small"
									sx={{ '& .MuiPaginationItem-root': { fontSize: 12, borderRadius: '6px' }, '& .Mui-selected': { background: '#4f46e5 !important', color: '#fff' } }} />
							)}
						</Bx>
					</Bx>
				</Bx>
			</Bx>
		</div>
	);
};

export default GuidesPage;
