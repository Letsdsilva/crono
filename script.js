/* Estilos personalizados do aplicativo PM Estudos */
/* Estilos personalizados do aplicativo PM Estudos • Rumo à Farda */

body {
  font-family: 'Inter', sans-serif;
  -webkit-tap-highlight-color: transparent;
}

.tab-active {
  background-color: #0f172a;
  color: #ffffff;
}

.tab-inactive {
  color: #475569;
}

.tab-inactive:hover {
  background-color: #f1f5f9;
  color: #0f172a;
}

/* Alerta visual de 7 dias (Simulado livre + Redação semanal) */
#alerta-ciclo-7dias {
  animation: pulseAviso7Dias 2.4s ease-in-out infinite;
}

#alerta-ciclo-7dias:hover {
  animation: none;
}

@keyframes pulseAviso7Dias {
  0%, 100% {
    box-shadow: 0 1px 3px rgba(15, 23, 42, 0.08);
  }
  50% {
    box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.22);
  }
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}
