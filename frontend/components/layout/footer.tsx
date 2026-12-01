import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Phone, MessageCircle } from 'lucide-react'

export function Footer() {
  return (
    <>
      <footer id="contact" className="footer">
        <div className="footer-top">
          <div>
            <Image src="/images/logo_clean_dark.png" alt="Apna Car Rental" width={180} height={40} className="h-9 w-auto object-contain" />
            <p>Your trusted partner for moving freely, comfortably, and on your own terms.</p>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/cabs-in-hyderabad">Cabs in Hyderabad</Link>
            <Link href="/about">About us</Link>
            <Link href="/services">Services</Link>
            <Link href="/fleet">Our fleet</Link>
            <Link href="/locations">Locations</Link>
            <Link href="/blog">Travel Blog</Link>
            <Link href="/cancellation-policy">Cancellation Policy</Link>
          </div>
          <div>
            <h3>Cab Packages</h3>
            <Link href="/airport-cabs">Airport Cabs</Link>
            <Link href="/hourly-cabs">Hourly Cabs</Link>
            <Link href="/sightseeing-cabs">Sightseeing Cabs</Link>
            <Link href="/outstation-cabs">Outstation Cabs</Link>
            <Link href="/srisailam-cabs">Srisailam Tour</Link>
            <Link href="/force-urbania-rent-in-hyderabad">Force Urbania</Link>
          </div>
          <div>
            <h3>Get in touch</h3>
            <a href="tel:+919988123444" style={{ fontWeight: 600 }}>099881 23444</a>
            <a href="https://wa.me/919988123444" target="_blank" rel="noopener noreferrer" style={{ color: '#25D366', fontWeight: 600 }}>Chat on WhatsApp</a>
            <a href="mailto:hello@apnacarrental.com">hello@apnacarrental.com</a>
            <a 
              href="https://www.google.com/maps/dir//Apna+Car+Rental,+Flat+no.403,+4th+Floor,+saraswathi+kunj,+opp.+Krishna+Kunj+Gardens,+Vimana+Puri,+Quthbullapur,+Hyderabad,+Telangana+500055/@17.8247606,78.5441017,9.79z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bcb9175a3d05953:0xdac588728fba249e!2m2!1d78.4599242!2d17.5071216?entry=ttu" 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ fontSize: '0.85rem', lineHeight: '1.4', marginTop: '0.5rem', display: 'block', color: '#888', textDecoration: 'none' }}
              className="hover:!text-white transition-colors"
              title="Get directions to Apna Car Rental on Google Maps"
            >
              📍 Flat no.403, 4th Floor, Saraswathi Kunj, Opp. Krishna Kunj Gardens, Vimana Puri, Quthbullapur, Hyderabad, Telangana 500055
            </a>
          </div>
        </div>
        <div className="footer-bottom pr-0 sm:pr-56 pb-20 sm:pb-8">
          <span>&copy; {new Date().getFullYear()} Apna Cars. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
            <Link href="/privacy-policy" style={{ color: 'inherit', textDecoration: 'none' }} className="hover:underline">Privacy Policy</Link>
            <span>&middot;</span>
            <Link href="/terms-and-conditions" style={{ color: 'inherit', textDecoration: 'none' }} className="hover:underline">Terms &amp; Conditions</Link>
            <span>&middot;</span>
            <Link href="/cancellation-policy" style={{ color: 'inherit', textDecoration: 'none' }} className="hover:underline font-bold text-slate-800">Cancellation Policy</Link>
          </div>
        </div>
      </footer>
      <div className="floating">
        <a href="tel:+919988123444" aria-label="Call Apna Cars">
          <Phone size={17} /> Call
        </a>
        <a href="https://wa.me/919988123444" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" style={{ color: '#25D366' }}>
          <MessageCircle size={17} /> WhatsApp
        </a>
        <a href="/#book">
          Book now <ArrowRight size={15} />
        </a>
      </div>
    </>
  )
}
