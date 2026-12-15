import { Reveal } from '../components/ui/Reveal';
export default function BannerTransicion() {
  return (
    <section className="bg-[var(--color-abrow-nude)] py-12 px-6 border-y border-[var(--color-abrow-dark)]/5 relative z-20 overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#3D1E16_1px,transparent_1px)] [background-size:16px_16px]" />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <Reveal as="h3" desde="fundido" duracion={1.2} className="font-serif text-2xl md:text-3xl text-[var(--color-abrow-dark)] font-normal tracking-wide">
          Celebra Tu Belleza Natural
        </Reveal>
      </div>
    </section>
  );
}