import { z } from "zod";

export const leadSchema = z.object({
  nama: z
    .string()
    .min(2, "Nama minimal 2 karakter")
    .max(255, "Nama maksimal 255 karakter"),
  whatsapp: z
    .string()
    .min(10, "Nomor WhatsApp minimal 10 digit")
    .max(15, "Nomor WhatsApp maksimal 15 digit")
    .regex(/^[0-9+]+$/, "Nomor WhatsApp hanya boleh berisi angka dan +"),
  tipe: z.enum(["45", "60", "belum_tahu"], {
    error: "Pilih tipe unit",
  }),
  rencana: z.enum(["ditinggali", "investasi", "lihat_lihat"], {
    error: "Pilih rencana kepemilikan",
  }),
  website: z.string().optional(), // Honeypot
});

export type LeadValues = z.infer<typeof leadSchema>;
