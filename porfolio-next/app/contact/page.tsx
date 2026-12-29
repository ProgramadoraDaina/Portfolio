"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import style from "./contact.module.css";

interface FormData {
  nombre: string;
  email: string;
  mensaje: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
    nombre: "",
    email: "",
    mensaje: "",
  });

  const [cargando, setCargando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setCargando(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Error enviando mensaje");
      }

      setEnviado(true);

      setForm({
        nombre: "",
        email: "",
        mensaje: "",
      });
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className={style["contact-page"]}>
      <div className={style["contact-container"]}>
        <h1 className={style["contact-title"]}>
          Contact Me
        </h1>

        <p className={style["contact-subtitle"]}>
          Have a project in mind? Let's talk.
        </p>

        <form
          onSubmit={handleSubmit}
          className={style["contact-form"]}
        >
          <input
            type="text"
            name="nombre"
            placeholder="Your Name"
            value={form.nombre}
            onChange={handleChange}
            required
            className={style["contact-input"]}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className={style["contact-input"]}
          />

          <textarea
            name="mensaje"
            placeholder="Your Message"
            rows={6}
            value={form.mensaje}
            onChange={handleChange}
            required
            className={style["contact-textarea"]}
          />

          <button
            type="submit"
            disabled={cargando}
            className={style["contact-button"]}
          >
            {cargando ? "Sending..." : "Send Message"}
          </button>
        </form>

        {enviado && (
          <p className={style["contact-success"]}>
            ✅ Message sent successfully!
          </p>
        )}
      </div>
    </div>
  );
}