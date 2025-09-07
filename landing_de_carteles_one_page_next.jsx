"use client";

// One‑page responsive landing that matches el estilo de tus capturas:
// - Navbar con anclas: Inicio / Sobre Nosotros / Ubicaciones / Carteles / Contacto
// - Hero con headline en negrita y resaltado en rojo
// - Bloque "Nuestra Experiencia" con 4 features
// - Sección "Ubicaciones" con placeholder de mapa y panel lateral
// - Sección "Carteles disponibles" con cards, badges y CTA
// - Sección "Contacto" simple
// Colores: acentos en rojo y verdes/azules suaves tal como tus imágenes.
// Drop‑in para Next.js (app router): pegar en app/page.tsx o app/(marketing)/page.tsx

import React from "react";
import { MapPin, User2, TrendingUp, Ribbon, Phone, ArrowRight, Eye } from "lucide-react";

const brand = {
  red: "#e53935", // acento principal (rojo)
  blueSoft: "#e9f2ff", // fondos suaves
  greenSoft: "#e8faee",
  purpleSoft: "#f7efff",
  orangeSoft: "#fff1e8",
};

function Container({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  return <div className={`mx-auto w-full max-w-6xl px-4 md:px-6 ${className}`}>{children}</div>;
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b">
      <Container className="h-16 flex items-center justify-between">
        <a href="#inicio" className="text-xl font-extrabold" style={{ color: brand.red }}>Carteles Salta</a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#inicio" className="hover:opacity-80">Inicio</a>
          <a href="#nosotros" className="hover:opacity-80 flex items-center gap-1"><User2 size={16}/> Sobre Nosotros</a>
          <a href="#ubicaciones" className="hover:opacity-80 flex items-center gap-1"><MapPin size={16}/> Ubicaciones</a>
          <a href="#carteles" className="hover:opacity-80">Carteles</a>
          <a href="#contacto" className="hover:opacity-80">Contacto</a>
        </nav>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(120deg, #eff5ff, #f7fbff)" }} />
      <Container className="relative grid md:grid-cols-2 gap-8 py-14 md:py-20">
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-slate-900">
            Publicidad que <span style={{ color: brand.red }}>se ve</span>
          </h1>
          <p className="mt-4 text-slate-600 text-lg">
            Alquila carteles publicitarios en las mejores ubicaciones de Salta. Maximiza el alcance de tu marca con nuestra red de carteles estratégicamente ubicados.
          </p>
          <div className="mt-8 flex items-center gap-3">
            <a href="#contacto" className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-white font-medium shadow hover:bg-red-700">
              Alquilar <ArrowRight size={18}/>
            </a>
            <a href="#ubicaciones" className="inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-slate-900 bg-white hover:bg-slate-50">
              <MapPin size={18}/> Ver Ubicaciones
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6">
            <Stat k="300+" v="Carteles Activos"/>
            <Stat k="25" v="Años de Experiencia"/>
            <Stat k="1M+" v="Impresiones Diarias"/>
          </div>
        </div>
        <div className="rounded-3xl border bg-white shadow-inner min-h-[320px] md:min-h-[460px] grid place-content-center">
          <div className="text-center text-slate-400">
            <Eye className="mx-auto mb-2"/>
            <p>Placeholder de imagen / mockup</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="text-left">
      <div className="text-3xl font-extrabold">{k}</div>
      <div className="text-sm text-slate-500">{v}</div>
    </div>
  );
}

function Nosotros() {
  return (
    <section id="nosotros" className="py-16 md:py-20">
      <Container>
        <h2 className="text-center text-3xl md:text-5xl font-bold tracking-tight">Nuestra Experiencia</h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-slate-600 text-lg">
          Somos una empresa con 25 años de experiencia en Salta, especializada en alquiler de carteles publicitarios en vía pública. Más de 300 ubicaciones para maximizar el impacto de tu marca.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Feature icon={<Ribbon/>} title="Calidad Premium" desc="Carteles de alta calidad con materiales resistentes y diseños impactantes." bg={brand.blueSoft}/>
          <Feature icon={<TargetIcon/>} title="Ubicaciones Estratégicas" desc="Puntos de alta circulación vehicular y peatonal para máxima exposición." bg={brand.greenSoft}/>
          <Feature icon={<User2/>} title="Atención Personalizada" desc="Equipo especializado que te acompaña en cada paso de la campaña." bg={brand.purpleSoft}/>
          <Feature icon={<TrendingUp/>} title="Resultados Medibles" desc="Reportes de impresiones y alcance para medir el éxito." bg={brand.orangeSoft}/>
        </div>
      </Container>
    </section>
  );
}

function Feature({ icon, title, desc, bg }: { icon: React.ReactNode; title: string; desc: string; bg: string }) {
  return (
    <div className="rounded-3xl p-6 border" style={{ background: bg }}>
      <div className="h-10 w-10 rounded-full bg-white grid place-content-center shadow-sm">{icon}</div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function TargetIcon() { return <div className="grid place-content-center"><div className="h-4 w-4 rounded-full border-4 border-green-600"/></div>; }

function Ubicaciones() {
  return (
    <section id="ubicaciones" className="py-16 md:py-20 bg-white">
      <Container>
        <h2 className="text-center text-3xl md:text-5xl font-bold tracking-tight">Nuestras Ubicaciones en Salta</h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-slate-600 text-lg">
          Explora nuestros carteles en un mapa interactivo. Haz clic en cualquier marcador para ver detalles, precios y disponibilidad.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border bg-gradient-to-br from-green-50 via-yellow-50 to-blue-50 h-[380px] lg:col-span-2 grid place-content-center">
            <p className="text-slate-500">(Aquí irá el mapa)</p>
          </div>
          <div className="rounded-2xl border p-6">
            <h3 className="text-lg font-semibold">Selecciona una ubicación</h3>
            <p className="mt-2 text-sm text-slate-600">Haz clic en cualquier marcador del mapa para ver los detalles de esa ubicación.</p>
            <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4">
              <div className="flex items-center gap-3 text-red-700 font-medium">
                <Phone size={18}/> ¿Necesitas más información?
              </div>
              <a href="tel:+543876830341" className="mt-3 inline-flex rounded-lg bg-red-600 text-white px-4 py-2">Llamar: +54 387 683‑0341</a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Badge({ children, tone = "gray" }: { children: React.ReactNode; tone?: "gray" | "red" | "yellow" }) {
  const styles = {
    gray: "bg-slate-100 text-slate-700",
    red: "bg-red-600 text-white",
    yellow: "bg-yellow-100 text-yellow-800",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${styles}`}>{children}</span>;
}

function CardCartel({ status = "Disponible" as "Disponible" | "Ocupado", title, address, zone, price, tags }: any) {
  return (
    <div className="rounded-3xl border overflow-hidden bg-white">
      <div className="relative h-44 grid place-content-center bg-slate-50">
        <Badge tone={status === "Disponible" ? "red" : "yellow"}>{status}</Badge>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-slate-600">{address}</p>
        <p className="mt-1 text-sm font-medium" style={{ color: brand.red }}>{zone}</p>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          {tags?.map((t: string) => (
            <span key={t} className="rounded-full border px-2 py-1">{t}</span>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div>
            <div className="text-2xl font-extrabold">${price.toLocaleString("es-AR")}</div>
            <div className="text-xs text-slate-500">por mes</div>
          </div>
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-lg bg-red-600 text-white px-4 py-2 text-sm hover:bg-red-700">Consultar <ArrowRight size={16}/></a>
        </div>
      </div>
    </div>
  );
}

function Carteles() {
  return (
    <section id="carteles" className="py-16 md:py-20 bg-white">
      <Container>
        <h2 className="text-center text-3xl md:text-5xl font-bold tracking-tight">Carteles Disponibles en Salta</h2>
        <p className="mx-auto mt-4 max-w-3xl text-center text-slate-600 text-lg">Explora nuestra selección en las mejores ubicaciones.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <CardCartel status="Disponible" title="Cartel Premium Centro" address="Av. Entre Ríos y Balcarce" zone="Centro" price={45000} tags={["Iluminación LED","Centro Histórico","Alto Tráfico"]}/>
          <CardCartel status="Disponible" title="Mega Cartel Acceso Norte" address="Ruta Nacional 9 Norte" zone="Acceso Norte" price={65000} tags={["Tamaño XXL","Ruta Nacional","Máximo Impacto"]}/>
          <CardCartel status="Ocupado" title="Cartel Comercial Belgrano" address="Av. Belgrano y San Martín" zone="Centro Histórico" price={52000} tags={["Zona Comercial","Centro Histórico","Alta Visibilidad"]}/>
        </div>
      </Container>
    </section>
  );
}

function Contacto() {
  return (
    <section id="contacto" className="py-16 md:py-20" style={{ background: brand.blueSoft }}>
      <Container>
        <div className="rounded-3xl border bg-white p-8 md:p-12">
          <h2 className="text-2xl md:text-4xl font-bold">Hablemos de tu campaña</h2>
          <p className="mt-2 text-slate-600 max-w-2xl">Dejanos tus datos y te contactamos para armar una propuesta a medida en 24 hs.</p>
          <form className="mt-6 grid gap-4 sm:grid-cols-2">
            <input className="rounded-xl border px-4 py-3" placeholder="Nombre"/>
            <input className="rounded-xl border px-4 py-3" placeholder="Email"/>
            <input className="rounded-xl border px-4 py-3" placeholder="Teléfono"/>
            <input className="rounded-xl border px-4 py-3" placeholder="Empresa"/>
            <textarea className="sm:col-span-2 rounded-xl border px-4 py-3 min-h-[120px]" placeholder="Contanos qué necesitás"/>
            <div className="sm:col-span-2">
              <button type="button" className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-white font-medium hover:bg-red-700">Enviar <ArrowRight size={18}/></button>
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t bg-white">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-500">© {new Date().getFullYear()} Carteles Salta. Todos los derechos reservados.</div>
        <a href="#inicio" className="text-sm font-medium" style={{ color: brand.red }}>Volver arriba ↑</a>
      </Container>
    </footer>
  );
}

export default function LandingOnePage() {
  return (
    <main className="bg-white text-slate-900">
      <Nav/>
      <Hero/>
      <Nosotros/>
      <Ubicaciones/>
      <Carteles/>
      <Contacto/>
      <Footer/>
    </main>
  );
}
echo "# Carteles" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/Juancornejodu/Carteles.git
git push -u origin main