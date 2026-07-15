"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { siteConfig } from "@/config/site";
import { waLink, waMessage } from "@/config/wa";
import { trackEvent } from "@/lib/analytics";
import { type LeadValues, leadSchema } from "@/lib/validations/lead";

interface LeadFormProps {
  context: "hero" | "final" | "tipe-45" | "tipe-60" | "kontak";
  buttonText?: string;
  className?: string;
}

export function LeadForm({
  context,
  buttonText = "Minta Brosur & Hubungi WhatsApp",
  className,
}: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<LeadValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      nama: "",
      whatsapp: "",
      tipe:
        context === "tipe-45"
          ? "45"
          : context === "tipe-60"
            ? "60"
            : "belum_tahu",
      rencana: "ditinggali",
      website: "",
    },
  });

  async function onSubmit(values: LeadValues) {
    setIsSubmitting(true);
    try {
      // 1. POST /api/lead (fire-and-swallow, non-blocking on failure)
      try {
        await fetch("/api/lead", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        });
      } catch (err) {
        console.error("Lead insert error swallowed:", err);
      }

      // 2. trackEvent
      trackEvent("form_submit", {
        context,
        tipe: values.tipe,
        rencana: values.rencana,
      });

      // 3. Open WhatsApp link with prefilled context-specific message
      const message = waMessage("lead-form", {
        name: values.nama,
        type: values.tipe,
        plan: values.rencana,
      });
      const link = waLink(siteConfig.waNumber, message);
      window.open(link, "_blank", "noopener,noreferrer");

      // Reset form
      form.reset({
        nama: "",
        whatsapp: "",
        tipe: "belum_tahu",
        rencana: "ditinggali",
        website: "",
      });
    } catch (err) {
      console.error("Submit error:", err);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className={className}>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 text-left"
        >
          {/* Honeypot field (hidden from users) */}
          <div className="hidden">
            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input tabIndex={-1} type="text" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          {/* Nama */}
          <FormField
            control={form.control}
            name="nama"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nama Lengkap</FormLabel>
                <FormControl>
                  <Input placeholder="cth: Azka" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* WhatsApp */}
          <FormField
            control={form.control}
            name="whatsapp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nomor WhatsApp</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="cth: 08112222882" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Tipe Unit */}
            <FormField
              control={form.control}
              name="tipe"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tipe Unit</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Tipe" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="45">Tipe 45/75</SelectItem>
                      <SelectItem value="60">Tipe 60/95</SelectItem>
                      <SelectItem value="belum_tahu">Belum Tahu</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Rencana Kepemilikan */}
            <FormField
              control={form.control}
              name="rencana"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rencana Rumah</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih Rencana" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="ditinggali">Ditinggali</SelectItem>
                      <SelectItem value="investasi">Investasi</SelectItem>
                      <SelectItem value="lihat_lihat">Lihat-lihat</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <Button
            type="submit"
            className="w-full mt-2 font-semibold bg-whatsapp hover:bg-whatsapp/90 text-white"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                Memproses...
              </>
            ) : (
              buttonText
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
