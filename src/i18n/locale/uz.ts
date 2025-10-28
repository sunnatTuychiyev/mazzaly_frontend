import { Locale } from "date-fns";

const uz: Locale = {
  code: "uz",
  formatDistance: (token, count, options) => "",
  formatLong: {
    date: () => "d MMMM yyyy",
    time: () => "HH:mm",
    dateTime: () => "d MMMM yyyy HH:mm",
  },
  localize: {
    month: (n) =>
      [
        "yanvar",
        "fevral",
        "mart",
        "aprel",
        "may",
        "iyun",
        "iyul",
        "avgust",
        "sentyabr",
        "oktyabr",
        "noyabr",
        "dekabr",
      ][n],
    day: (n) =>
      ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"][n],
    ordinalNumber: (n) => String(n),
  },
  options: { weekStartsOn: 1, firstWeekContainsDate: 4 },
};

export default uz;
