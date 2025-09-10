export type Song = { id: number; name: string; author: string; progress: number };
export type Invoice = {
  id: string;
  dateISO: string;
  songId: number;
  songName: string;
  author: string;
  progressAtClick: number;
};