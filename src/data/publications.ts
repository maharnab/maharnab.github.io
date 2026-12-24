// Publication data. Source: INSPIRE-HEP author profile (M.Bhattacharjee.4), retrieved 2026-11-22.
// Talks: conference Indico pages, retrieved 2026-12-02.

export type Pub = {
	authors: string;
	title: string;
	venue: string;
	year: number;
	doi?: string;
	arxiv?: string;
	firstAuthor?: boolean;
};

// Detector / calorimeter papers (small author lists, direct contribution).
export const ecalPapers: Pub[] = [
	{
		authors: 'V.M. Baryshnikov, R. Adhikary, M. Bhattacharjee, V.M. Golovatyuk et al.',
		title:
			'Reconstruction of Cosmic Muon Tracks Inside the Half-Sector of the ECal MPD/NICA Electromagnetic Calorimeter to Align the Tower Responses',
		venue: 'Phys. Part. Nucl. Lett. 22, 1164',
		year: 2025,
		doi: '10.1134/S1547477125701377',
	},
	{
		authors: 'M. Bhattacharjee, V.M. Baryshnikov, P.A. Bakhtin, S.A. Bulychjov et al.',
		title: 'Methods for Calibrating Half-Sectors of the MPD/NICA Electromagnetic Calorimeter Using Cosmic Ray Muons',
		venue: 'Phys. Part. Nucl. 55, 803',
		year: 2024,
		doi: '10.1134/S1063779624700217',
		firstAuthor: true,
	},
	{
		authors: 'V. Baryshnikov, V. Babkin, S. Bazylev, M. Bhattacharjee et al.',
		title: 'Status of the Time-of-Flight and ECal Particle Identification Systems of the MPD Experiment at the NICA Collider',
		venue: 'Moscow Univ. Phys. Bull. 79, 33',
		year: 2024,
		doi: '10.3103/S0027134924700723',
	},
	{
		authors: 'M. Bhattacharjee, I. Tyapkin, B. Dabrowska, D. Egorov et al.',
		title: 'Calibration of NICA-MPD electromagnetic calorimeter modules with cosmic muons',
		venue: 'J. Phys. Conf. Ser. 1690, 012052',
		year: 2020,
		doi: '10.1088/1742-6596/1690/1/012052',
		firstAuthor: true,
	},
	{
		authors: 'A.Yu. Semenov, S. Bazylev, E. Belyaeva, M. Bhattacharjee et al.',
		title: 'Electromagnetic Calorimeter for MPD Spectrometer at NICA Collider',
		venue: 'JINST 15, C05017',
		year: 2020,
		doi: '10.1088/1748-0221/15/05/C05017',
		arxiv: '2002.07709',
	},
	{
		authors: 'A.Yu. Semenov, I.A. Semenova, M. Bhattacharjee et al.',
		title: 'Calibration of MPD electromagnetic calorimeter with muons',
		venue: 'JINST 15, C05077',
		year: 2020,
		doi: '10.1088/1748-0221/15/05/C05077',
		arxiv: '2002.06908',
	},
];

// Technical reports (not peer reviewed). The DOI covers all versions on Zenodo.
export const reports: Pub[] = [
	{
		authors: 'M. Bhattacharjee',
		title:
			'A portable test station for prototype Thirty Meter Telescope mirror actuators: software development and functional tests, 2013–2014',
		venue: 'Technical report, Zenodo',
		year: 2026,
		doi: '10.5281/zenodo.25598825',
	},
];

export const thesis = {
	title: 'Simulation and Reconstruction of Electromagnetic Shower and Design and Development of Readout Electronics for SiPM',
	institution: 'Gauhati University',
	year: 2025,
	href: 'https://shodhganga.inflibnet.ac.in/handle/10603/681902',
};

export type Talk = {
	title?: string; // omitted when not yet known; the event is shown instead
	event: string;
	date: string; // human-readable
	href: string;
	slides?: string;
};

// Newest first.
export const talks: Talk[] = [
	{
		title: 'Preliminary calibration of SiPMs for the NICA-MPD electromagnetic calorimeter',
		event: 'ICPPA 2026, 8th International Conference on Particle Physics and Astrophysics',
		date: 'Oct 2026',
		href: 'https://indico.particle.mephi.ru/event/626/contributions/6339/',
		slides: 'https://indico.particle.mephi.ru/event/626/contributions/6339/attachments/3650/6792/ICPPA_2026_bhattacharjee.pdf',
	},
	{
		title: 'ECAL mass production',
		event: 'XI Collaboration Meeting of the MPD Experiment at the NICA Facility, JINR',
		date: 'Apr 2023',
		href: 'https://indico.jinr.ru/event/3551/contributions/19548/',
		slides: 'https://indico.jinr.ru/event/3551/contributions/19548/attachments/15122/25561/ECAL_mass_production_XI_NICA.pdf',
	},
	{
		title: 'Calibration of NICA-MPD electromagnetic calorimeter modules with cosmic muons',
		event: 'ICPPA 2020, 5th International Conference on Particle Physics and Astrophysics',
		date: 'Oct 2020',
		href: 'https://indico.particle.mephi.ru/event/35/contributions/2294/',
		slides: 'https://indico.particle.mephi.ru/event/35/contributions/2294/attachments/1148/1858/ICPPA20_ECal_coscalb_Maharnab.pdf',
	},
	{
		title: 'Thirty Meter Telescope actuators’ testing and development',
		event: 'North-East Meet of Astronomers (NEMA 2015), Tezpur University',
		date: 'Oct 2015',
		href: 'https://web.archive.org/web/20201031105111/https://sites.google.com/site/nematezu/academic-projects',
	},
];
