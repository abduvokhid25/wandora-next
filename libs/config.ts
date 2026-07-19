export const REACT_APP_API_URL = process.env.REACT_APP_API_URL ?? 'http://localhost:3007';

export const availableOptions = ['tourBarter', 'tourRent'];

const thisYear = new Date().getFullYear();

export const tourYears: any = [];

for (let i = 1970; i <= thisYear; i++) {
	tourYears.push(String(i));
}

export const tourDuration = [1, 2, 3, 4, 5, 6, 7, 8, 10, 14];

export const Messages = {
	error1: 'Something went wrong!',
	error2: 'Please login first!',
	error3: 'Please fulfill all inputs!',
	error4: 'Message is empty!',
	error5: 'Only images with jpeg, jpg, png format allowed!',
};

export const topTourRank = 2;
