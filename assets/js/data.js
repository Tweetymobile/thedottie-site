/* data.js — the made-up record the page's pictures are drawn from (the ring, the
   calendar, the charts). Nothing here is a real person. "Today" is Oct 28 2026.
   Seven periods, so six completed cycles, the last period Oct 14–18. The figures
   below (the window, the average) are what the app's own prediction engine gives
   for this record; they were worked out by running it, and they change together
   or not at all. */
window.DOTTIE_DATA = {
  today: new Date(2026, 9, 28),
  // every period start, oldest first, and how many days each lasted
  starts: [new Date(2026, 3, 11), new Date(2026, 4, 10), new Date(2026, 5, 10), new Date(2026, 6, 10), new Date(2026, 7, 11), new Date(2026, 8, 11), new Date(2026, 9, 14)],
  periodLengths: [5, 4, 5, 5, 4, 5, 5],
  cycleLengths: [29, 31, 30, 32, 31, 33], // the six completed cycles
  avgCycle: 31,          // shown as "31d"
  avgExact: 31.4,        // the recency-weighted average the ring is drawn from
  periodLen: 5,          // predicted period length
  windowDays: 2,         // the window is the likely start, give or take this many days
};
