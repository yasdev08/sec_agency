import type { Metadata } from "next";
import Hero from "@/components/hero";
import Trust from "@/components/trust";
import Serv from "@/components/services";
import Wcu from "@/components/wcu";
import Contactform from "@/components/contactform";
import Faq from "@/components/faq";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Main() {
  return (
    <>
      <Hero />
      <Trust />
      <Serv />
      <Wcu />
      <Faq />
      <Contactform />
    </>
  );
}
