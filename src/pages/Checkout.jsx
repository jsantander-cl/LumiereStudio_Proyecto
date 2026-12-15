import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const WHATSAPP_NUMERO = '56963066110';

const DATOS_TRANSFERENCIA = {
  titular: 'Lumiere Spa',
  rut: '17.937.570-2',
  banco: 'Banco Santander',
  tipoCuenta: 'Cuenta Vista',
  numeroCuenta: '001100076043',
  correoComprobante: 'lumiere.studio94@gmail.com',
  qrImagen: null,
};

export default function Checkout() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const producto = searchParams.get('producto') || 'Serum Puluk Lash Booster';
  const precio = searchParams.get('precio') || '$25.000';
  const tipo = searchParams.get('tipo') || 'producto';

  const [form, setForm] = useState({
    nombre: '',
    email: '',
    referencia: '',
  });
  const [copiado, setCopiado] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const copiarDatosBancarios = () => {
    const texto = [
      `Titular: ${DATOS_TRANSFERENCIA.titular}`,
      `RUT: ${DATOS_TRANSFERENCIA.rut}`,
      `Banco: ${DATOS_TRANSFERENCIA.banco}`,
      `Tipo de cuenta: ${DATOS_TRANSFERENCIA.tipoCuenta}`,
      `N de cuenta: ${DATOS_TRANSFERENCIA.numeroCuenta}`,
      `Correo comprobante: ${DATOS_TRANSFERENCIA.correoComprobante}`,
      `Monto: ${precio}`,
    ].join('\n');

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(texto);
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const manejarSubmit = (e) => {
    e.preventDefault();

    const tipoEtiqueta = tipo === 'giftcard' ? 'Gift Card' : 'Producto / Servicio';
    const lineas = [
      'Hola Lumiere Studio, realice una transferencia para confirmar mi solicitud:',
      '',
      `*Detalle:* ${producto} (${tipoEtiqueta})`,
      `*Monto:* ${precio}`,
      `*Nombre:* ${form.nombre.trim()}`,
      `*Correo:* ${form.email.trim()}`,
      `*N transferencia / referencia:* ${form.referencia.trim() || 'Adjunto comprobante'}`,
      '',
      'A continuacion adjunto o comparto el comprobante de transferencia para su validacion.',
    ];

    const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(lineas.join('\n'))}`;
    window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
    setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[var(--color-abrow-cream)] px-6 text-center">
        <div className="bg-white p-10 max-w-md shadow-md space-y-4 border border-[var(--color-abrow-dark)]/10">
          <h2 className="font-serif text-3xl text-[var(--color-abrow-dark)]">Solicitud Enviada a WhatsApp</h2>
          <p className="font-sans text-xs text-[var(--color-abrow-muted)] leading-relaxed">
            Registramos tu solicitud de <strong>{producto}</strong> por <strong>{precio}</strong>. Recuerda adjuntar tu comprobante de transferencia en el chat de WhatsApp para que el equipo de Lumiere Studio valide tu pedido o gift card.
          </p>
          <div className="space-y-2 pt-2">
            <button
              type="button"
              onClick={() => setEnviado(false)}
              className="w-full border border-[var(--color-abrow-dark)] text-[var(--color-abrow-dark)] py-2.5 font-sans text-xs uppercase tracking-widest cursor-pointer"
            >
              Volver al Resumen
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full bg-[var(--color-abrow-dark)] text-white py-3 font-sans text-xs uppercase tracking-widest cursor-pointer"
            >
              Volver al Inicio
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-[var(--color-abrow-cream)] py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto mb-8">
        <Link
          to="/"
          className="font-sans text-xs uppercase tracking-widest text-[var(--color-abrow-muted)] hover:text-[var(--color-abrow-dark)]"
        >
          ← Volver
        </Link>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="bg-white p-8 border border-[var(--color-abrow-dark)]/10 shadow-sm space-y-6">
          <h2 className="font-serif text-2xl text-[var(--color-abrow-dark)]">Resumen y Transferencia</h2>

          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <div>
              <p className="font-serif text-lg text-[var(--color-abrow-dark)]">{producto}</p>
              <span className="font-sans text-[10px] uppercase tracking-widest text-[var(--color-abrow-muted)]">
                {tipo === 'giftcard' ? 'Gift Card' : 'Servicio / Producto'}
              </span>
            </div>
            <span className="font-serif italic text-xl text-[var(--color-abrow-dark)]">{precio}</span>
          </div>

          <div className="flex justify-between items-center font-semibold border-b border-gray-100 pb-4 text-[var(--color-abrow-dark)]">
            <span>Total a Transferir</span>
            <span className="font-serif text-2xl">{precio}</span>
          </div>

          <div className="space-y-3 font-sans text-xs text-[var(--color-abrow-dark)]">
            <div className="flex items-center justify-between">
              <span className="uppercase tracking-wider text-[10px] text-[var(--color-abrow-muted)] font-semibold">
                Datos de Transferencia
              </span>
              <button
                type="button"
                onClick={copiarDatosBancarios}
                className="text-[11px] underline text-[var(--color-abrow-dark)] hover:opacity-75 cursor-pointer"
              >
                {copiado ? 'Copiado' : 'Copiar datos'}
              </button>
            </div>

            <div className="bg-[var(--color-abrow-cream)]/60 p-4 space-y-1.5 border border-[var(--color-abrow-dark)]/10">
              <p><strong>Titular:</strong> {DATOS_TRANSFERENCIA.titular}</p>
              <p><strong>RUT:</strong> {DATOS_TRANSFERENCIA.rut}</p>
              <p><strong>Banco:</strong> {DATOS_TRANSFERENCIA.banco}</p>
              <p><strong>Tipo de cuenta:</strong> {DATOS_TRANSFERENCIA.tipoCuenta}</p>
              <p><strong>N de cuenta:</strong> {DATOS_TRANSFERENCIA.numeroCuenta}</p>
              <p><strong>Correo comprobante:</strong> {DATOS_TRANSFERENCIA.correoComprobante}</p>
            </div>

            {DATOS_TRANSFERENCIA.qrImagen && (
              <div className="pt-2 flex flex-col items-center text-center space-y-2">
                <img
                  src={DATOS_TRANSFERENCIA.qrImagen}
                  alt="Codigo QR de transferencia Lumiere Studio"
                  className="w-40 h-40 object-contain border border-gray-200 p-2 bg-white"
                />
                <span className="text-[11px] text-[var(--color-abrow-muted)]">
                  Escanea el QR desde tu app bancaria o billetera digital
                </span>
              </div>
            )}

            <p className="text-[11px] text-[var(--color-abrow-muted)] leading-relaxed pt-1">
              La validacion del pago se realiza de forma manual una vez recibido tu comprobante por WhatsApp (sin comision de pasarela).
            </p>
          </div>
        </div>

        <div className="bg-white p-8 border border-[var(--color-abrow-dark)]/10 shadow-sm space-y-6">
          <h3 className="font-serif text-2xl text-[var(--color-abrow-dark)]">Confirmar por WhatsApp</h3>
          <p className="font-sans text-xs text-[var(--color-abrow-muted)] leading-relaxed">
            Completa tus datos para abrir WhatsApp con el resumen listo y enviar tu comprobante de transferencia.
          </p>

          <form onSubmit={manejarSubmit} className="space-y-4 font-sans text-xs">
            <div>
              <label className="block text-[var(--color-abrow-muted)] uppercase tracking-wider mb-1">
                Nombre Completo*
              </label>
              <input
                type="text"
                required
                className="w-full border border-gray-200 p-2.5 focus:outline-none focus:border-[var(--color-abrow-dark)]"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-[var(--color-abrow-muted)] uppercase tracking-wider mb-1">
                Correo Electronico*
              </label>
              <input
                type="email"
                required
                className="w-full border border-gray-200 p-2.5 focus:outline-none focus:border-[var(--color-abrow-dark)]"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-[var(--color-abrow-muted)] uppercase tracking-wider mb-1">
                N de Operacion / Referencia (opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. 9843120"
                className="w-full border border-gray-200 p-2.5 focus:outline-none focus:border-[var(--color-abrow-dark)]"
                value={form.referencia}
                onChange={(e) => setForm({ ...form, referencia: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[var(--color-abrow-dark)] text-white py-3.5 font-sans text-xs uppercase tracking-widest hover:opacity-95 transition-opacity mt-4 cursor-pointer"
            >
              ENVIAR COMPROBANTE POR WHATSAPP
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}