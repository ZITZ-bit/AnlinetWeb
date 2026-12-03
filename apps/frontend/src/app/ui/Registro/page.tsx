'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import AuthBrand from '@/components/AuthBrand';
import "../../../styles/registro.css";
import "../../../styles/auth.css";

export default function Registro() {
  const router = useRouter();
  const { register, loading, error, clear } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    usuario: '',
    password: '',
    confirm: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    clear();
    setFormError(null);
    if (form.password !== form.confirm) {
      setFormError('Las contraseñas no coinciden.');
      return;
    }
      try {
        await register({
          nombre: form.nombre,
          apellido: form.apellido,
          usuario: form.usuario,
          password: form.password,
        });
        sessionStorage.setItem('anlinet:registration-success', 'true');
        router.replace('/');
      } catch {
      // error ya está seteado en el hook
    }
  };

  const change = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  return (
    <main className="auth-container">
      <div className="auth-shell auth-shell--register">
        <AuthBrand />
        <section className="auth-content" aria-labelledby="auth-title">
          <form className="auth-card auth-card--wide" onSubmit={handleSubmit}>
            <span className="auth-eyebrow">EMPIEZA EN UN MOMENTO</span>
            <h1 id="auth-title">Crear cuenta</h1>
            <p className="auth-subtitle">Completa tus datos para crear tu espacio.</p>

            {(error || formError) && (
              <p className="auth-notice auth-notice--error" role="alert">
                {error || formError}
              </p>
            )}
            <div className="registro-row">
              <div className="registro-input">
                <input
                  type="text"
                  id="nombre"
                  autoComplete="given-name"
                  required
                  value={form.nombre}
                  onChange={change}
                />
                <label htmlFor="nombre"><span>Nombre</span></label>
              </div>

              <div className="registro-input">
                <input
                  type="text"
                  id="apellido"
                  autoComplete="family-name"
                  required
                  value={form.apellido}
                  onChange={change}
                />
                <label htmlFor="apellido"><span>Apellido</span></label>
              </div>
            </div>

            <div className="registro-row">
              <div className="registro-input">
                <input
                  type="text"
                  id="usuario"
                  autoComplete="username"
                  required
                  value={form.usuario}
                  onChange={change}
                />
                <label htmlFor="usuario"><span>Usuario</span></label>
              </div>

              <div className="registro-input">
                <input
                  type="password"
                  id="password"
                  autoComplete="new-password"
                  required
                  value={form.password}
                  onChange={change}
                />
                <label htmlFor="password"><span>Contraseña</span></label>
              </div>
            </div>

            <div className="registro-input">
              <input
                type="password"
                id="confirm"
                autoComplete="new-password"
                required
                value={form.confirm}
                onChange={change}
              />
              <label htmlFor="confirm"><span>Confirmar contraseña</span></label>
            </div>

            <button type="submit" className="auth-button" disabled={loading}>
              {loading ? 'Registrando...' : 'Crear cuenta'}
              {!loading && <span aria-hidden="true">→</span>}
            </button>

            <p className="auth-redirect">
              ¿Ya tienes cuenta? <Link href="/">Inicia sesión</Link>
            </p>
            <span className="auth-footer">© 2026 Anlinet</span>
          </form>
        </section>
      </div>
    </main>
  );
}
