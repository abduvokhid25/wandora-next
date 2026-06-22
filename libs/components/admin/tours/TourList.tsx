import React from 'react';
import Link from 'next/link';
import {
	TableCell,
	TableHead,
	TableBody,
	TableRow,
	Table,
	TableContainer,
	Button,
	Menu,
	Fade,
	MenuItem,
} from '@mui/material';
import Avatar from '@mui/material/Avatar';
import { Stack } from '@mui/material';
import { Tour } from '../../../types/tour/tour';
import { REACT_APP_API_URL } from '../../../config';
import DeleteIcon from '@mui/icons-material/Delete';
import Typography from '@mui/material/Typography';
import { TourStatus } from '../../../enums/tour.enum';

interface Data {
	id: string;
	title: string;
	price: string;
	agent: string;
	location: string;
	type: string;
	status: string;
}

type Order = 'asc' | 'desc';

interface HeadCell {
	disablePadding: boolean;
	id: keyof Data;
	label: string;
	numeric: boolean;
}

const headCells: readonly HeadCell[] = [
	{
		id: 'id',
		numeric: true,
		disablePadding: false,
		label: 'MB ID',
	},
	{
		id: 'title',
		numeric: true,
		disablePadding: false,
		label: 'TITLE',
	},
	{
		id: 'price',
		numeric: false,
		disablePadding: false,
		label: 'PRICE',
	},
	{
		id: 'agent',
		numeric: false,
		disablePadding: false,
		label: 'AGENT',
	},
	{
		id: 'location',
		numeric: false,
		disablePadding: false,
		label: 'LOCATION',
	},
	{
		id: 'type',
		numeric: false,
		disablePadding: false,
		label: 'TYPE',
	},
	{
		id: 'status',
		numeric: false,
		disablePadding: false,
		label: 'STATUS',
	},
];

interface EnhancedTableProps {
	numSelected: number;
	onRequestSort: (event: React.MouseEvent<unknown>, tour: keyof Data) => void;
	onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
	order: Order;
	orderBy: string;
	rowCount: number;
}

function EnhancedTableHead(props: EnhancedTableProps) {
	const { onSelectAllClick } = props;

	return (
		<TableHead>
			<TableRow>
				{headCells.map((headCell) => (
					<TableCell
						key={headCell.id}
						align={headCell.numeric ? 'left' : 'center'}
						padding={headCell.disablePadding ? 'none' : 'normal'}
					>
						{headCell.label}
					</TableCell>
				))}
			</TableRow>
		</TableHead>
	);
}

interface TourPanelListType {
	tours?: Tour[];
	anchorEl: any;
	menuIconClickHandler: any;
	menuIconCloseHandler: any;
	updateTourHandler?: any;
	removeTourHandler?: any;
}

export const TourPanelList = (props: TourPanelListType) => {
	const {
		tours,
		anchorEl,
		menuIconClickHandler,
		menuIconCloseHandler,
		updateTourHandler,
		removeTourHandler,
	} = props;
	const tourList = tours ?? [];

	return (
		<Stack>
			<TableContainer>
				<Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle" size={'medium'}>
					{/*@ts-ignore*/}
					<EnhancedTableHead />
					<TableBody>
						{tourList.length === 0 && (
							<TableRow>
								<TableCell align="center" colSpan={8}>
									<span className={'no-data'}>data not found!</span>
								</TableCell>
							</TableRow>
						)}

						{tourList.length !== 0 &&
							tourList.map((tour: Tour, index: number) => {
								const tourImage = `${REACT_APP_API_URL}/${tour?.tourImages[0]}`;

								return (
									<TableRow hover key={tour?._id} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
										<TableCell align="left">{tour._id}</TableCell>
										<TableCell align="left" className={'name'}>
											{tour.tourStatus === TourStatus.ACTIVE ? (
											 <Stack direction={'row'}>
												<Link href={`/tours/detail?id=${tour?._id}`}>
													<div>
														<Avatar alt="Remy Sharp" src={tourImage} sx={{ ml: '2px', mr: '10px' }} />
													</div>
												</Link>
												<Link href={`/tours/detail?id=${tour?._id}`}>
													<div>{tour.tourTitle}</div>
												</Link>
											</Stack> ):
											(<Stack direction={'row'}>
													<div>
														<Avatar alt="Remy Sharp" src={tourImage} sx={{ ml: '2px', mr: '10px' }} />
													</div>
													<div style={{ marginTop:" 10px"}}>{tour.tourTitle}</div>
											</Stack>) }
										</TableCell>
										<TableCell align="center">{tour.tourPrice}</TableCell>
										<TableCell align="center">{tour.memberData?.memberNick}</TableCell>
										<TableCell align="center">{tour.tourDestination}</TableCell>
										<TableCell align="center">{tour.tourType}</TableCell>
										<TableCell align="center">
											{tour.tourStatus === TourStatus.DELETE && (
												<Button
													variant="outlined"
													sx={{ p: '3px', border: 'none', ':hover': { border: '1px solid #000000' } }}
													onClick={() => removeTourHandler?.(tour._id)}
												>
													<DeleteIcon fontSize="small" />
												</Button>
											)}

											{tour.tourStatus === TourStatus.PAUSED && (
												<Button className={'badge warning'}>{tour.tourStatus}</Button>
											)}

											{tour.tourStatus === TourStatus.ACTIVE && (
												<>
													<Button onClick={(e: any) => menuIconClickHandler(e, index)} className={'badge success'}>
														{tour.tourStatus}
													</Button>

													<Menu
														className={'menu-modal'}
														MenuListProps={{
															'aria-labelledby': 'fade-button',
														}}
														anchorEl={anchorEl[index]}
														open={Boolean(anchorEl[index])}
														onClose={menuIconCloseHandler}
														TransitionComponent={Fade}
														sx={{ p: 1 }}
													>
														{Object.values(TourStatus)
															.filter((ele) => ele !== tour.tourStatus)
															.map((status: string) => (
																<MenuItem
																	onClick={() => updateTourHandler?.({ _id: tour._id, tourStatus: status })}
																	key={status}
																>
																	<Typography variant={'subtitle1'} component={'span'}>
																		{status}
																	</Typography>
																</MenuItem>
															))}
													</Menu>
												</>
											)}
										</TableCell>
									</TableRow>
								);
							})}
					</TableBody>
				</Table>
			</TableContainer>
		</Stack>
	);
};
