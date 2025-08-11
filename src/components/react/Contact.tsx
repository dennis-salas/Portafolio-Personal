import React from 'react'
import { Github, Linkedin } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-12 text-center">
      <h2 className="space-y-3 text-lg mb-8 animate-fade-in">
        ¿Quieres hablar de un proyecto o tienes alguna pregunta? Escríbeme o
        sígueme.
      </h2>

      <div className="flex justify-center gap-6 mb-8">
        <a
          href="https://github.com/dennis-salas"
          className="py-2 px-2 hover:bg-mint-hover dark:hover:bg-gray-600 rounded"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github className="w-6 h-6 hover:text-mint" />
        </a>
        <a
          href="https://linkedin.com/in/dennis-salas"
          className="py-2 px-2 hover:bg-mint-hover dark:hover:bg-gray-600 rounded"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin className="w-6 h-6 hover:text-mint" />
        </a>
      </div>

      <form
        action="https://formspree.io/f/tu-form-id"
        method="POST"
        className="space-y-4 max-w-md mx-auto"
      >
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          required
          className="w-full p-3 border border-gray-300 rounded-md dark:bg-gray-800"
        />
        <input
          type="email"
          name="email"
          placeholder="Correo electrónico"
          required
          className="w-full p-3 border border-gray-300 rounded-md dark:bg-gray-800"
        />
        <textarea
          name="message"
          placeholder="Tu mensaje..."
          required
          rows={4}
          className="w-full h-40 p-3 border border-gray-300 rounded-md dark:bg-gray-800"
        ></textarea>
        <button
          type="submit"
          className="px-4 py-2 bg-white rounded-md hover:bg-mint-hover dark:bg-gray-800 dark:hover:bg-gray-600 transition shadow-md"
        >
          Enviar
        </button>
      </form>
    </section>
  );
}
