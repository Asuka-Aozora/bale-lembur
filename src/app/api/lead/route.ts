import type { NextRequest } from "next/server";
import {
  errorResponse,
  successResponse,
  withErrorHandling,
} from "@/lib/api-response";
import { createServiceClient } from "@/lib/supabase/server-admin";
import { leadSchema } from "@/lib/validations/lead";

export const POST = withErrorHandling(async (request: NextRequest) => {
  const body = await request.json();

  // Validate request body
  const validation = leadSchema.safeParse(body);
  if (!validation.success) {
    return errorResponse("Validation error", 400);
  }

  const { nama, whatsapp, tipe, rencana, website } = validation.data;

  // Honeypot check: If bot filled the field, return fake success
  if (website) {
    console.log("Honeypot filled by bot, returning fake success");
    return successResponse({ mock: true }, "Pesan berhasil terkirim.", 201);
  }

  // Create client with service_role key to bypass RLS for insertion/writes
  const supabase = await createServiceClient();

  const { data, error } = await supabase
    .from("leads")
    .insert({
      nama,
      whatsapp,
      tipe,
      rencana,
      status: "new",
    })
    .select()
    .single();

  if (error) {
    console.error("Supabase insert error:", error);
    throw new Error("Gagal menyimpan data lead ke database");
  }

  return successResponse(data, "Data lead berhasil disimpan.", 201);
});
