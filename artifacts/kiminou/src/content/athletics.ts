import { ATHLETIC_PROFILE } from "@/content/authorProfile";

export const MEASUREMENTS = [
  { label: "Height", value: ATHLETIC_PROFILE.height },
  { label: "Weight", value: `${ATHLETIC_PROFILE.weightLbs} lbs`, note: "self-reported" },
  { label: "Position", value: "Forward, center" },
  { label: "Class", value: String(ATHLETIC_PROFILE.graduationYear), note: ATHLETIC_PROFILE.highSchool },
];
export const HIGHLIGHTS = [
  { year: "2025", title: "Graduated from Ygnacio Valley", text: "Varsity basketball and football, after seasons at Cristo Rey De La Salle and Bishop O'Dowd." },
  { year: "2024", title: "Varsity captain", text: "Captained Cristo Rey De La Salle, on and off the court." },
  { year: "2024", title: "CaliHoop Top Team", text: "Selected by the AAU evaluation platform CaliHoop." },
  { year: "2023", title: "Tournament MVP, twice", text: "Most Valuable Player at the Redwood Christian and Pine Valley tournaments." },
  { year: "2022", title: "Two sports", text: "Competed in both basketball and football." },
];
export const PROFILES = [
  { name: "NCSA", text: "Measurements and recruiting information", href: "https://www.ncsasports.org/mens-basketball-recruiting/california/concord/ygnacio-valley-high-school/kiminou-knox" },
  { name: "MaxPreps", text: "High school basketball record", href: "https://www.maxpreps.com/ca/concord/ygnacio-valley-wolves/athletes/kiminou-knox/?careerid=3flsq42m4bpcc" },
  { name: "Prep Hoops", text: "Player listing", href: "https://prephoops.com/player/kiminou-knox/" },
];
