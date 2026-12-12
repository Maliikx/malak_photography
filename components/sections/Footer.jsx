import BookingButton from "../BookingButton";
import AnimatedLine from "../AnimatedLine";
import { CONTACT } from "@/app/data/contact";

// Revealed from underneath the page (main scrolls away over it).
const Footer = () => (
  <footer className="sticky bottom-0 min-h-[80svh] bg-accent text-black flex flex-col items-center justify-center gap-10 sm:gap-12 px-5 sm:px-10 lg:px-28 pt-24 pb-20 sm:pb-24">
    <h2 className="text-center uppercase leading-[0.95] text-[clamp(2.4rem,8.5vw,9rem)] select-none">
      Your local photographer is <span className="font-bold">one click away!</span>
    </h2>

    <BookingButton
      className="bg-black text-white uppercase font-bold text-2xl sm:text-4xl px-10 py-5 rounded-2xl"
      hoverStyle="bg-white text-black rounded-2xl"
    >
      Book now
    </BookingButton>

    <AnimatedLine />

    <ul className="w-full grid gap-3 text-base sm:text-lg lg:grid-cols-3">
      <li className="lg:text-left">
        <span className="font-bold">Instagram </span>
        <a className="underline-offset-4 hover:underline" href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">
          {CONTACT.instagram}
        </a>
      </li>
      <li className="lg:text-center">
        <span className="font-bold">Phone </span>
        <a className="underline-offset-4 hover:underline" href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
      </li>
      <li className="lg:text-right break-words">
        <span className="font-bold">Email </span>
        <a className="underline-offset-4 hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      </li>
    </ul>
    <p className="text-xs opacity-60">© {new Date().getFullYear()} Malak Photography</p>
  </footer>
);

export default Footer;
