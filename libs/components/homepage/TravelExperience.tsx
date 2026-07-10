import React from 'react';

interface ExperienceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const iconStyle: React.SVGProps<SVGSVGElement>['style'] = {
  width: 40,
  height: 40,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
};

const BeachIcon = () => (
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" style={iconStyle}>
	<circle cx="20" cy="12" r="4" />
	<line x1="20" y1="6" x2="20" y2="4" />
	<line x1="20" y1="20" x2="20" y2="18" />
	<line x1="14" y1="12" x2="12" y2="12" />
	<line x1="28" y1="12" x2="26" y2="12" />
	<line x1="16" y1="8" x2="14.5" y2="6.5" />
	<line x1="25.5" y1="17.5" x2="24" y2="16" />
	<line x1="24" y1="8" x2="25.5" y2="6.5" />
	<line x1="14.5" y1="17.5" x2="16" y2="16" />
	<line x1="14" y1="34" x2="18" y2="20" />
	<path d="M18 20 Q12 16 9 19 Q13 17 18 20" />
	<path d="M18 20 Q16 13 20 12 Q17 16 18 20" />
	<path d="M18 20 Q22 15 25 17 Q21 16 18 20" />
	<path d="M8 30 Q12 27 16 30 Q20 33 24 30 Q28 27 32 30" />
	<path d="M8 34 Q12 31 16 34 Q20 37 24 34 Q28 31 32 34" />
  </svg>
);

const AdventureIcon = () => (
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" style={iconStyle}>
	<polygon points="20,8 32,32 8,32" />
	<polygon points="28,14 36,32 20,32" />
	<polyline points="16,16 20,8 24,16" />
  </svg>
);

const CultureIcon = () => (
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" style={iconStyle}>
	<rect x="8" y="30" width="24" height="3" />
	<rect x="6" y="27" width="28" height="3" />
	<rect x="10" y="14" width="3" height="13" />
	<rect x="18.5" y="14" width="3" height="13" />
	<rect x="27" y="14" width="3" height="13" />
	<polygon points="20,7 34,14 6,14" />
  </svg>
);

const HoneymoonIcon = () => (
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" style={iconStyle}>
	<rect x="6" y="14" width="28" height="20" rx="3" />
	<circle cx="20" cy="24" r="6" />
	<circle cx="20" cy="24" r="3" />
	<rect x="14" y="10" width="8" height="4" rx="1" />
	<circle cx="30" cy="18" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const FamilyIcon = () => (
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" style={iconStyle}>
	<rect x="8" y="16" width="24" height="18" rx="2" />
	<rect x="14" y="12" width="12" height="4" rx="1" />
	<line x1="8" y1="22" x2="32" y2="22" />
	<line x1="20" y1="16" x2="20" y2="34" />
	<circle cx="12" cy="34" r="1.5" fill="currentColor" stroke="none" />
	<circle cx="28" cy="34" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const NatureIcon = () => (
  <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" style={iconStyle}>
	<path d="M20 32 Q20 18 32 10 Q18 10 12 22 Q10 28 20 32Z" />
	<line x1="20" y1="32" x2="20" y2="36" />
	<path d="M20 24 Q16 20 14 16" />
  </svg>
);

const experiences: ExperienceItem[] = [
  {
	id: 'beach',
	title: 'Beach Getaways',
	description: 'Relax on pristine beaches and crystal-clear waters.',
	icon: <BeachIcon />,
  },
  {
	id: 'adventure',
	title: 'Adventure Tours',
	description: 'Thrilling adventures for the explorers at heart.',
	icon: <AdventureIcon />,
  },
  {
	id: 'culture',
	title: 'Cultural Experiences',
	description: 'Immerse in local traditions and rich heritage.',
	icon: <CultureIcon />,
  },
  {
	id: 'honeymoon',
	title: 'Honeymoon Escapes',
	description: 'Romantic destinations made for two.',
	icon: <HoneymoonIcon />,
  },
  {
	id: 'family',
	title: 'Family Holidays',
	description: 'Memorable trips for the whole family.',
	icon: <FamilyIcon />,
  },
  {
	id: 'nature',
	title: 'Nature Retreats',
	description: 'Reconnect with nature in breathtaking places.',
	icon: <NatureIcon />,
  },
];

const UniqueExperiences: React.FC = () => {
  return (
	<section className="section">
	  <p className="eyebrow">Something For Everyone</p>
	  <h2 className="heading">Unique Travel Experiences</h2>

	  <div className="grid">
		{experiences.map((exp) => (
		  <div key={exp.id} className="item">
			<div className="iconWrapper">{exp.icon}</div>
			<h3 className="itemTitle">{exp.title}</h3>
			<p className="itemDesc">{exp.description}</p>
		  </div>
		))}
	  </div>
	</section>
  );
};

export default UniqueExperiences;
