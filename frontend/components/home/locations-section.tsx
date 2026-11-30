import { MapPin, ArrowRight } from 'lucide-react'
import { getLocations } from '@/lib/data/db'
import Link from 'next/link'
import { GoogleMapEmbed } from '@/components/ui/google-map-embed'

export async function LocationsSection() {
  const locations = await getLocations()

  return (
    <section id="locations" className="section locations">
      <p className="eyebrow">Wherever you&apos;re going</p>
      <h2>Serving journeys across<br /><em>the city &amp; beyond.</em></h2>
      
      {locations && locations.length > 0 && (
        <div className="location-list mb-12">
          {locations.map((loc) => (
            <Link href={`/locations/${loc.slug}`} key={loc.id}>
              <MapPin size={17} />
              {loc.name}
              <ArrowRight size={15} />
            </Link>
          ))}
        </div>
      )}

      {/* Interactive Google Map of Hyderabad Dispatch Hub */}
      <div className="container mx-auto px-4 max-w-5xl mt-10">
        <GoogleMapEmbed height="380px" />
      </div>
    </section>
  )
}
