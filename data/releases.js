// Release badge data - used by EnvBadge.js and UpcomingFeature.js
// Maps version tags to production/staging dates for dynamic badge rendering
const releases = {
  "2026-13": {
    production: "2026-12-10",
  },
  "2026-12": {
    production: "2026-11-12",
  },
  "2026-11": {
    production: "2026-10-15",
  },
  "2026-10": {
    production: "2026-09-17",
  },
  "2026-09": {
    production: "2026-09-03",
  },
  "2026-08": {
    production: "2026-08-26",
  },
  "2026-07": {
    production: "2026-07-23",
  },
  "2026-06": {
    production: "2026-06-25",
  },
  "2026-05": {
    production: "2026-05-28",
  },
  "2026-04": {
    production: "2026-04-30",
  },
  "2026-03": {
    production: "2026-04-02",
  },
  "2026-02": {
    production: "2026-03-05",
  },
  "2026-01": {
    production: "2026-02-05",
  },
  "2025.12": {
    production: "2025-12-12",
  },
  "2025.10": {
    production: "2025-10-02",
  },
  "2025.09": {
    production: "2025-09-04",
  },
  "2025.08": {
    production: "2025-08-07",
  },
  "2025.07": {
    production: "2025-07-03",
  },
  "2025.06": {
    production: "2025-06-03",
  },
  "2025.05": {
    production: "2025-05-01",
  },
  "2025.03": {
    production: "2025-03-06",
  },
  "2025.02": {
    production: "2025-02-24",
  },
  "2024.09": {
    production: "2024-09-03",
    staging: "2024-08-20",
  },
  "2023.12": {
    production: "2023-12-05",
    staging: "2023-11-07",
  },
  "2023.06": {
    production: "2023-06-06",
    staging: "2023-05-04",
  },
  "2023.02": {
    production: "2023-02-07",
    staging: "2023-01-10",
  },
  "2023.01": {
    production: "2023-01-10",
    staging: "2022-12-06",
  },
  "2022.08": {
    production: "2022-08-02",
    staging: "2022-07-05",
  },
  "2022.07": {
    production: "2022-07-05",
    staging: "2022-06-09",
  },
  "2022.06": {
    production: "2022-06-09",
    staging: "2022-05-03",
  },
  "2022.05": {
    production: "2022-05-03",
    staging: "2022-04-05",
  },
  "2022.04": {
    production: "2022-04-05",
    staging: "2022-03-02",
  },
  "2022.02": {
    production: "2022-02-01",
  },
};

// Main releases timeline data
export const mainReleases = [
  {
    date: "January 7, 2027",
    title: "Next Release",
    file: "upcoming.md",
    version: "upcoming",
    tag: null,
  },
  {
    date: "December 10, 2026",
    title: "2027-stable",
    file: "2027-stable.md",
    version: "2027-stable",
    tag: "2027-stable",
  },
  {
    date: "December 10, 2026",
    title: "2026-13",
    file: "2026-13.md",
    version: "latest",
    tag: "2026-13",
  },
  {
    date: "November 12, 2026",
    title: "2026-12",
    file: "2026-12.md",
    tag: "2026-12",
  },
  {
    date: "October 15, 2026",
    title: "2026-11",
    file: "2026-11.md",
    tag: "2026-11",
  },
  {
    date: "September 17, 2026",
    title: "2026-10",
    file: "2026-10.md",
    tag: "2026-10",
  },
  {
    date: "September 3, 2026",
    title: "2026-09",
    file: "2026-09.md",
    tag: "2026-09",
  },
  {
    date: "August 26, 2026",
    title: "2026-08",
    file: "2026-08.md",
    tag: "2026-08",
  },
  {
    date: "July 23, 2026",
    title: "2026-07",
    file: "2026-07.md",
    tag: "2026-07",
  },
  {
    date: "June 25, 2026",
    title: "2026-06",
    file: "2026-06.md",
    tag: "2026-06",
  },
  {
    date: "May 28, 2026",
    title: "2026-05",
    file: "2026-05.md",
    tag: "2026-05",
  },
  {
    date: "April 30, 2026",
    title: "2026-04",
    file: "2026-04.md",
    tag: "2026-04",
  },
  {
    date: "April 2, 2026",
    title: "2026-03",
    file: "2026-03.md",
    tag: "2026-03",
  },
  {
    date: "March 5, 2026",
    title: "2026-02",
    file: "2026-02.md",
    tag: "2026-02",
  },
  {
    date: "Feb 5, 2026",
    title: "2026-01",
    file: "2026-01.md",
    tag: "2026-01",
  },
  {
    date: "Dec 12, 2025",
    title: "December 2025",
    file: "2025-12.md",
    tag: "2025.12",
  },
  {
    date: "Nov 13, 2025",
    title: "November 2025",
    file: "2025-11.md",
    tag: "2025.11",
  },
  {
    date: "Oct 2, 2025",
    title: "October 2025",
    file: "2025-10.md",
    tag: "2025.10",
  },
  {
    date: "Sep 4, 2025",
    title: "September 2025",
    file: "2025-09.md",
    tag: "2025.09",
  },
  {
    date: "Aug 7, 2025",
    title: "August 2025",
    file: "2025-08.md",
    tag: "2025.08",
  },
  {
    date: "Jul 3, 2025",
    title: "July 2025",
    file: "2025-07.md",
    tag: "2025.07",
  },
  {
    date: "Jun 3, 2025",
    title: "June 2025",
    file: "2025-06.md",
    tag: "2025.06",
  },
  {
    date: "May 1, 2025",
    title: "May 2025",
    file: "2025-05.md",
    tag: "2025.05",
  },
  {
    date: "Apr 3, 2025",
    version: "stable.2025.01",
    title: "Stable 2025",
    file: "2025-s1.md",
    tag: "stable.2025.01",
  },
  {
    date: "Mar 6, 2025",
    title: "March 2025",
    file: "2025-03.md",
    tag: "2025.03",
  },
  {
    date: "Feb 24, 2025",
    title: "February 2025",
    file: "2025-02.md",
    tag: "2025.02",
  },
];

// API changelog timeline data
export const apiChangelog = [
  {
    date: "Dec 10, 2026",
    title: "API v4",
    file: "2026-13.md",
    version: "2027-stable",
    tag: "2026-13",
  },
  {
    date: "Jun 25, 2026",
    title: "New capacity exports and renamed hourly curve endpoints",
    file: "2026-06.md",
    tag: "2026-06",
  },
  {
    date: "Mar 5, 2026",
    title: "Present year energy flow export",
    file: "2026-02.md",
    tag: "2026-02",
  },
  {
    date: "Feb 5, 2026",
    title: "Scenario interpolation and Saved scenario users endpoint",
    file: "2026-01.md",
    tag: "2026-01",
  },
  {
    date: "Dec 11, 2025",
    title: "Managing collections",
    file: "2025-12.md",
    tag: "2025.12",
  },
  {
    date: "Feb 24, 2025",
    title: "Stable versions and saved scenario users",
    file: "2025-02.md",
    tag: "2025.02",
  },
  {
    date: "Sep 3, 2024",
    title: "Scenario recoupling",
    file: "2024-09.md",
    tag: "2024.09",
  },
  {
    date: "Dec 5, 2023",
    title: "Heat networks",
    file: "2023-12.md",
    tag: "2023.12",
  },
  {
    date: "Jun 6, 2023",
    title: "Scenario couplings and disabled inputs",
    file: "2023-06.md",
    tag: "2023.06",
  },
  {
    date: "Feb 7, 2023",
    title: "Forecast storage order",
    file: "2023-02.md",
    tag: "2023.02",
  },
  {
    date: "Jan 10, 2023",
    title: "Authentication and saved scenarios",
    file: "2023-01.md",
    tag: "2023.01",
  },
  {
    date: "May 3, 2022",
    title: "Protected attribute split",
    file: "2022-05.md",
    tag: "2022.05",
  },
  {
    date: "Apr 5, 2022",
    title: "Scenario metadata",
    file: "2022-04.md",
    tag: "2022.04",
  },
  {
    date: "Feb 1, 2022",
    title: "Protected scenarios and disabled inputs",
    file: "2022-02.md",
    tag: "2022.02",
  },
];


export default releases;
