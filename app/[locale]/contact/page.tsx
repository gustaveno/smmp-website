'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useIntl } from 'react-intl'

import {
  MapPin,
  Mail,
  Phone,
  Heart,
  ArrowRight,
  Globe,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { WorldMap } from '@/components/common/WorldMap';

type Monastery = {
  name: string
  address: string
  location: string
  region: string
  lon: number
  lat: number
  phone: string
  email: string
  image?: string // optional: path inside /public, omit if there is no photo
}

const monasteries: Monastery[] = [
  {
    name: 'Congrégation des Sœurs de Sainte Marie-Madeleine POSTEL',
    address: 'L’Abbaye, BP 300, 50390 Saint-Sauveur-le-Vicomte',
    location: 'St Sauveur le Vicomte, France',
    image: '/monasteries/saint-sauveur-le-vicomte.jpg',
    region: 'Europe',
    lon: -1.45,
    lat: 49.42,
    phone: '+33 233216320',
    email: 'congregation@mmpostel.com',
  },
  {
    name: 'Congregatie van de Zusters van Julie Postel',
    address: 'Veerstraat 49, 5831 JM Boxmeer',
    location: 'Boxmeer, Netherlands',
    image: '/monasteries/boxmeer.jpg',
    region: 'Europe',
    lon: 5.94,
    lat: 51.65,
    phone: '+31 485 000 001',
    email: 'info@juliepostel.org',
  },
  {
    name: 'Para Suster Santa Maria Magdalena POSTEL',
    address: 'Jl. Jayagiri 20',
    location: 'Malang, Indonesia',
    image: '/monasteries/malang.jpg',
    region: 'Asia',
    lon: 112.63,
    lat: -7.98,
    phone: '+62 341 574017',
    email: 'mmpostelindo@yahoo.com',
  },
  {
    name: 'Our Lady of Mercy Convent',
    address: 'Kuttikkatukara P.O., Ernakulam - 683 504',
    location: 'Kerala, India',
    region: 'Asia',
    lon: 76.27,
    lat: 10.16,
    phone: '+91 484 2557687',
    email: 'ladymercy74@hotmail.com',
  },
  {
    name: 'Convento de San Antonio',
    address: '2, Via di Porta Pertusa (Angolo via Aurelia)',
    location: 'Rome, Italy',
    image: '/monasteries/rome.jpg',
    region: 'Europe',
    lon: 12.5,
    lat: 41.9,
    phone: '+39 06 39637604',
    email: '',
  },
  {
    name: 'Congrégation des Sœurs de Sainte Marie Madeleine Postel',
    address: 'B.P. 14383',
    location: 'Brazzaville, République du Congo',
    image: '/monasteries/brazzaville.jpg',
    region: 'Africa',
    lon: 15.28,
    lat: -4.26,
    phone: '+242 5 28 33 10',
    email: 'placideviel@gmail.com',
  },
  {
    name: 'Communauté de Sœurs de Sainte Marie Madeleine Postel',
    address: '28 BP 786',
    location: 'Abidjan, Cote d’Ivoire',
    region: 'Africa',
    lon: -4.01,
    lat: 5.36,
    phone: '+225 0565661511 (Sr. Martine)',
    email: 'martinemalouata500@gmail.com',
  },
];

function MonasteryImage({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = useState(false)

  // No photo (or it failed to load): keep an empty column of the same size,
  // so the text is shifted right and lines up with cards that do have a photo.
  if (!src || failed) {
    return <div aria-hidden="true" className="hidden sm:block sm:min-h-52 sm:w-56 sm:shrink-0 md:w-72" />
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-muted sm:aspect-auto sm:min-h-52 sm:w-56 sm:shrink-0 md:w-72">
      <Image
        src={src}
        alt={name}
        fill
        sizes="(min-width: 768px) 288px, (min-width: 640px) 224px, 100vw"
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  )
}

export default function ContactPage() {
  const intl = useIntl()

  return (
    <main className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[360px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-top"
          style={{
            backgroundImage:
              "url('/bg-kontak.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/30" />
        <div className="relative z-10 flex h-full flex-col items-start justify-start px-16 pt-12 text-left sm:px-20 md:px-28 md:pt-16">
          <h1 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            {intl.formatMessage({ id: 'pages.contact.title', defaultMessage: 'Contact Us' })}
          </h1>
        </div>
      </section>

      {/* Headquarters address + map */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {intl.formatMessage({ id: 'pages.contact.subsubtitle1', defaultMessage: 'Find Us at Our Motherhouse' })}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {intl.formatMessage({ id: 'pages.contact.subtitle1', defaultMessage: 'We’d Love to Hear from You' })}
          </h2>
        </div>

        <div className="lg:mx-12 mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
          {/* Address card */}
          <div className="flex flex-col justify-center space-y-6">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary">
                <MapPin className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-medium">
                  {intl.formatMessage({ id: 'pages.contact.address', defaultMessage: 'Address' })}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                  11 route de l'Abbaye, BP 300
                  <br />
                  50390 St Sauveur le Vicomte
                  <br />
                  France
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary">
                <Phone className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-medium">
                  {intl.formatMessage({ id: 'pages.contact.phone', defaultMessage: 'Phone' })}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                  +33 233216320
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary">
                <Mail className="h-5 w-5 text-foreground" />
              </div>
              <div>
                <h3 className="text-lg font-medium">
                  {intl.formatMessage({ id: 'pages.contact.email', defaultMessage: 'Email' })}
                </h3>
                <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                  congregation@mmpostel.com
                </p>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-2xl border border-border/60 shadow-sm">
            <iframe
              title="Headquarters location map"
              src="https://maps.google.com/maps?width=600&amp;height=400&amp;hl=en&amp;q=L'Abbaye, BP 300, 50390 Saint-Sauveur-le-Vicomte&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
              className="h-full min-h-[400px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Donation information */}
      <section className="border-y border-border/60 bg-secondary/30">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-foreground text-background">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
              {intl.formatMessage({ id: 'pages.contact.subtitle2', defaultMessage: 'Support Our Mission' })}
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {intl.formatMessage({
                id: 'pages.contact.paragraph2',
                defaultMessage: 'Your generosity sustains our community, preserves our historic sanctuary, and extends our outreach to those in need. Every gift, large or small, makes a meaningful difference.'
              })}
            </p>

            <Button size="lg" className="mt-8 gap-2">
              {intl.formatMessage({ id: 'pages.contact.donateNow', defaultMessage: 'Donate Now' })}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            <div className="rounded-xl border border-border/60 bg-background p-5">
              <h3 className="font-medium">
                {intl.formatMessage({ id: 'pages.contact.onlineDonation', defaultMessage: 'Give Online' })}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {intl.formatMessage({
                  id: 'pages.contact.onlineDonationDesc',
                  defaultMessage: 'Make a secure one-time or recurring donation through our online portal.'
                })}
              </p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background p-5">
              <h3 className="font-medium">
                {intl.formatMessage({ id: 'pages.contact.mailDonation', defaultMessage: 'Give by Mail' })}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {intl.formatMessage({
                  id: 'pages.contact.mailDonationDesc',
                  defaultMessage: 'Send your donation to our headquarters at the address provided.'
                })}
              </p>
            </div>
            <div className="rounded-xl border border-border/60 bg-background p-5">
              <h3 className="font-medium">
                {intl.formatMessage({ id: 'pages.contact.plannedDonation', defaultMessage: 'Planned Giving' })}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {intl.formatMessage({
                  id: 'pages.contact.plannedDonationDesc',
                  defaultMessage: 'Include our congregation in your estate plans and create a lasting legacy.'
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive world map */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {intl.formatMessage({ id: 'pages.contact.subsubtitle3', defaultMessage: 'Explore Our Global Communities' })}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {intl.formatMessage({ id: 'pages.contact.subtitle3', defaultMessage: 'Where Our Mission Lives' })}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {intl.formatMessage({
              id: 'pages.contact.paragraph3',
              defaultMessage: 'Hover over a marker to discover each monastery’s location. On mobile, tap a marker to reveal the details.'
            })}
          </p>
        </div>

        <div className="mt-12">
          <WorldMap locations={monasteries} />

          {/* Monastery contact list */}
          <ul className="mt-12 grid grid-cols-1 gap-5">
            {monasteries.map((monastery) => (
              <li key={`${monastery.name}-${monastery.location}`}>
                <Card className="h-full gap-0 overflow-hidden border-border/60 bg-background py-0 shadow-sm">
                  {/* Own flex wrapper: column on phones, row (photo left, text right) from sm up */}
                  <div className="flex h-full flex-col sm:flex-row">
                    <MonasteryImage src={monastery.image} name={monastery.name} />
                    <CardContent className="flex-1 p-5 sm:p-6">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                        <Globe className="h-3.5 w-3.5" />
                        {monastery.region}
                      </span>
                      <h3 className="mt-2 text-base font-semibold leading-snug">
                        {monastery.name}
                      </h3>

                      <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                        <div className="flex items-start gap-3">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                          <p className="leading-relaxed">
                            {monastery.address}
                            <br />
                            {monastery.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <Phone className="h-4 w-4 shrink-0 text-foreground" />
                          <a
                            href={`tel:${monastery.phone.replace(/\s/g, '')}`}
                            className="hover:text-foreground hover:underline"
                          >
                            {monastery.phone}
                          </a>
                        </div>
                        <div className="flex items-center gap-3">
                          <Mail className="h-4 w-4 shrink-0 text-foreground" />
                          <a
                            href={`mailto:${monastery.email}`}
                            className="break-all hover:text-foreground hover:underline"
                          >
                            {monastery.email}
                          </a>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}