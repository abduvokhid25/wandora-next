export const REACT_APP_API_URL = `${process.env.REACT_APP_API_URL}`;

export const availableOptions = ['tourBarter', 'tourRent'];

const thisYear = new Date().getFullYear();

export const tourYears: any = [];

for (let i = 1970; i <= thisYear; i++) {
	tourYears.push(String(i));
}

export const tourDuration = [0, 25, 50, 75, 100, 125, 150, 200, 300, 500];

export const Messages = {
	error1: 'Something went wrong!',
	error2: 'Please login first!',
	error3: 'Please fulfill all inputs!',
	error4: 'Message is empty!',
	error5: 'Only images with jpeg, jpg, png format allowed!',
};

export const topTourRank = 2;
