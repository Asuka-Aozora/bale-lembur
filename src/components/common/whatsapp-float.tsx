import { siteConfig } from "@/config/site";
import { waLink, waMessage } from "@/config/wa";

interface WhatsAppFloatProps {
  context?: string;
}

export function WhatsAppFloat({ context = "global" }: WhatsAppFloatProps) {
  const message = waMessage(context);
  const link = waLink(siteConfig.waNumber, message);

  return (
    <a
      id="whatsapp-float-bubble"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi kami di WhatsApp"
      className="fixed bottom-6 right-6 z-40 hidden lg:flex items-center justify-center size-14 rounded-full bg-whatsapp text-white shadow-lg hover:scale-105 transition-transform duration-200 focus:outline-hidden focus:ring-2 focus:ring-whatsapp focus:ring-offset-2"
    >
      <svg
        className="size-7 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.858.002-2.634-1.02-5.11-2.881-6.974-1.862-1.863-4.343-2.887-6.978-2.889-5.441 0-9.87 4.422-9.875 9.86-.002 1.768.463 3.49 1.345 5.021l-.98 3.58 3.675-.964zm10.742-6.52c-.29-.145-1.72-.848-1.986-.944-.267-.097-.462-.145-.658.145-.195.29-.757.944-.928 1.137-.17.194-.342.218-.633.073-.29-.145-1.226-.452-2.336-1.442-.864-.77-1.448-1.72-1.618-2.011-.17-.29-.018-.448.127-.592.13-.13.29-.34.436-.509.145-.17.194-.29.29-.485.097-.194.049-.364-.025-.509-.072-.145-.658-1.586-.902-2.17-.238-.574-.48-.495-.658-.504-.17-.008-.364-.01-.557-.01-.195 0-.51.073-.777.364-.266.29-1.02 1.02-1.02 2.487 0 1.468 1.07 2.887 1.218 3.081.149.194 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.72-.704 1.962-1.383.243-.679.243-1.261.17-1.383-.074-.122-.267-.195-.558-.34z" />
      </svg>
    </a>
  );
}
