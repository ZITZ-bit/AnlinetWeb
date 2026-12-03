import Link from 'next/link';

export default function AuthBrand() {
  return (
    <aside className="auth-brand" aria-label="Anlinet">
      <Link className="auth-brand__logo" href="/" aria-label="Anlinet, inicio">
        <span className="auth-brand__mark" aria-hidden="true">a</span>
        <span>anlinet</span>
      </Link>

      <div className="auth-brand__message">
        <span className="auth-brand__eyebrow">PLATAFORMA DE GESTIÓN</span>
        <h2>Control claro.<br />Decisiones seguras.</h2>
        <p>La información de tu operación, organizada y disponible cuando la necesitas.</p>
      </div>

      <div className="auth-brand__signal" aria-hidden="true">
        <span className="auth-brand__signal-line" />
        <span className="auth-brand__signal-dot" />
      </div>

      <p className="auth-brand__footer">ANLINET <span>·</span> Gestión confiable para tu operación</p>
    </aside>
  );
}
