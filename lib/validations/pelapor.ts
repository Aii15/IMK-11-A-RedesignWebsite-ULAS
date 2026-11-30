import { z } from "zod";

export const dataPelaporSchema = z.object({
  nama: z
    .string()
    .min(3, "Nama minimal 3 karakter")
    .max(100, "Nama maksimal 100 karakter"),
  jenisKelamin: z.enum(["Laki-laki", "Perempuan"], {
  error: "Pilih jenis kelamin",
}),
  email: z.string().email("Format email tidak valid"),
  nomorTelepon: z
    .string()
    .min(9, "Nomor telepon minimal 9 digit")
    .regex(/^[0-9+ ]+$/, "Hanya boleh angka"),
  domisili: z.string().min(1, "Pilih domisili"),
  kecamatan: z.string().min(2, "Kecamatan wajib diisi"),
  kelurahan: z.string().min(2, "Kelurahan wajib diisi"),
});

export type DataPelaporInput = z.infer<typeof dataPelaporSchema>;

export const lacakAduanSchema = z.object({
  idLacak: z
    .string()
    .min(6, "Nomor aduan tidak valid")
    .regex(/^[0-9]+$/, "Nomor aduan hanya berisi angka"),
  hp4digit: z
    .string()
    .length(4, "Masukkan 4 digit terakhir")
    .regex(/^[0-9]{4}$/, "Hanya angka"),
});

export type LacakAduanInput = z.infer<typeof lacakAduanSchema>;