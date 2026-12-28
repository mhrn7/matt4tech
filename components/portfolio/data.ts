// Source: Google Ads, read on December 28, 2026. Monthly series: phone calls and spend (USD).
export type Month = { m: string; calls: number; cost: number }
const series = (rows: [string, number, number][]): Month[] => rows.map(([m, calls, cost]) => ({ m, calls, cost }))

export const clients = [
  {
    id: "techy",
    name: "TECHY Doral",
    place: "Miami, FL",
    type: "Phone and game console repair",
    account: "790-381-2601",
    range: "Mar 31 to Dec 28, 2026",
    calls: 1280,
    spend: 9847,
    clicks: 12169,
    impressions: 257335,
    calls30: 132,
    cpc30: 8.49,
    shots: { all: "/portfolio/techy-all.webp", last30: "/portfolio/techy-30d.webp" },
    months: series([
      ["Apr 26", 65, 799], ["May 26", 110, 770], ["Jun 26", 127, 930], ["Jul 26", 165, 1341], ["Aug 26", 161, 1052],
      ["Sep 26", 171, 1273], ["Oct 26", 188, 1339], ["Nov 26", 175, 1301], ["Dec 26", 121, 1038],
    ]),
  },
  {
    id: "cellphone",
    name: "Cellphone Express",
    place: "Kissimmee, FL",
    type: "Phone sales, trade-ins and repair",
    account: "614-229-4246",
    range: "Sep 11, 2025 to Dec 28, 2026",
    calls: 2730,
    spend: 18986,
    clicks: 33154,
    impressions: 934275,
    calls30: 189,
    cpc30: 4.86,
    shots: { all: "/portfolio/cellphone-all.webp", last30: "/portfolio/cellphone-30d.webp" },
    months: series([
      ["Oct 25", 114, 1141], ["Nov 25", 175, 1671], ["Dec 25", 256, 1257], ["Jan 26", 184, 823], ["Feb 26", 172, 904],
      ["Mar 26", 180, 1011], ["Apr 26", 184, 1145], ["May 26", 158, 1218], ["Jun 26", 164, 1336], ["Jul 26", 171, 1317],
      ["Aug 26", 224, 1526], ["Sep 26", 165, 1399], ["Oct 26", 131, 1237], ["Nov 26", 161, 993], ["Dec 26", 172, 822],
    ]),
  },
]
