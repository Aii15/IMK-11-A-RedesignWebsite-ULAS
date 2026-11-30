import { z } from "zod";
import { dataPelaporSchema } from "./pelapor";

export const detailAduanSchema = z.object({
  kategori: z.string().min(1, "Pilih kategori aduan"),
  judul: z
    .string()
    .trim()
    .min(3, "Judul minimal 3 karakter")
    .max(150, "Judul maksimal 150 karakter"),
  isi: z
    .string()
    .trim()
    .min(10, "Uraikan aduan minimal 10 karakter")
    .max(2000, "Uraian maksimal 2.000 karakter"),
  sifat: z.enum(["publik", "privat"]),
});

/** Gabungan ketiga langkah form Kirim Aspirasi */
export const formAduanSchema = dataPelaporSchema.extend(detailAduanSchema.shape).extend({
  benar: z.boolean().refine((v) => v, "Centang untuk melanjutkan"),
});

export type FormAduanInput = z.infer<typeof formAduanSchema>;