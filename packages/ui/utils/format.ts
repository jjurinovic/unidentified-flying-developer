const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" });

export const formatDate = (isoDate: string): string => dateFormat.format(new Date(isoDate));
