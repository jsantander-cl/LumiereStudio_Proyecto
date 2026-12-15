import { useState } from 'react';

const WHATSAPP_NUMERO = '56963066110';

function formatearFechaDDMMAAAA(fechaISO) {
  if (!fechaISO) return '';
  const partes = fechaISO.split('-');
  if (partes.length !== 3) return fechaISO;
  const [anio, mes, dia] = partes;
  return `${dia}-${mes}-${anio}`;
}

export default function ContactoFormulario() {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [fecha, setFecha] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();

    const fechaFormateada = fecha ? formatearFechaDDMMAAAA(fecha) : 'No especificada';
    const textoMensaje = mensaje.trim() || 'Sin mensaje adicional';

    const lineas = [
      '¡Hola! Me gustaría reservar una cita en Lumiere Studio.',
      '',
      'Les comparto mis datos para coordinar mi visita:',
      '',
      `*Nombre:* ${nombre.trim()}`,
      `*Teléfono:* ${telefono.trim()}`,
      `*Fecha deseada:* ${fechaFormateada}`,
      `*Mensaje:* ${textoMensaje}`,
      '',
      'Quedo pendiente de su confirmación y disponibilidad.',
      '',
      '¡Muchas gracias!',
    ];

    const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(lineas.join('\n'))}`;
    window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
    setEnviado(true);
  };

  return (
    <section className="bg-[var(--color-abrow-nude)] py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">
        {/* Formulario */}
        <div>
          <h2 className="font-serif text-3xl md:text-4xl text-[var(--color-abrow-dark)] mb-8">
            <span className="italic text-[var(--color-abrow-muted)]">Contáctanos</span> ahora
          </h2>

          <form onSubmit={manejarEnvio} className="space-y-6 font-sans text-sm">
            <input
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Introduzca su nombre completo*"
              className="w-full bg-transparent border-b border-[var(--color-abrow-dark)]/30 pb-2 placeholder:text-[var(--color-abrow-muted)] text-[var(--color-abrow-dark)] focus:outline-none focus:border-[var(--color-abrow-dark)] transition-colors"
            />
            <input
              type="tel"
              required
              value={telefono}
              onChange={(e) => setTelefono(e.target.value)}
              placeholder="Introduce tu número de teléfono*"
              className="w-full bg-transparent border-b border-[var(--color-abrow-dark)]/30 pb-2 placeholder:text-[var(--color-abrow-muted)] text-[var(--color-abrow-dark)] focus:outline-none focus:border-[var(--color-abrow-dark)] transition-colors"
            />
            <input
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              placeholder="Seleccione una fecha"
              className="w-full bg-transparent border-b border-[var(--color-abrow-dark)]/30 pb-2 placeholder:text-[var(--color-abrow-muted)] text-[var(--color-abrow-dark)] focus:outline-none focus:border-[var(--color-abrow-dark)] transition-colors"
            />
            <textarea
              value={mensaje}
              onChange={(e) => setMensaje(e.target.value)}
              placeholder="Escribe tu mensaje"
              rows={3}
              className="w-full bg-transparent border-b border-[var(--color-abrow-dark)]/30 pb-2 placeholder:text-[var(--color-abrow-muted)] text-[var(--color-abrow-dark)] focus:outline-none focus:border-[var(--color-abrow-dark)] transition-colors resize-none"
            />

            <button
              type="submit"
              className="w-full bg-[var(--color-abrow-dark)] text-white font-[var(--font-btn)] text-sm font-semibold uppercase tracking-wide py-4 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Reserva una cita
            </button>

            {enviado && (
              <p className="text-[var(--color-abrow-muted)] text-sm">
                ¡Listo! Se abrió WhatsApp con los detalles de tu solicitud para enviar a Lumiere Studio.
              </p>
            )}
          </form>
        </div>

        {/* Mapa */}
        <div className="min-h-[320px] md:min-h-0 w-full overflow-hidden shadow-md">
          <iframe
            title="Ubicación Lumiere Studio"
            src="https://www.google.com/maps?q=Oficina+Solferino+236+Antofagasta+Chile&output=embed"
            className="w-full h-full min-h-[320px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}