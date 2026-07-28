import React from "react";
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  Target,
  Eye,
  Rocket,
  TrendingUp,
  ShoppingBag,
  Search,
  Heart,
  FileText,
  Award,
  Scale,
  Zap,
  Lock,
  BookOpen,
  MapPin,
  ArrowRight,
  CheckCircle2,
  Building,
  FileSpreadsheet,
  Clock,
  UserCheck,
} from "lucide-react";

export default function Home() {
  const site = {
    name: "Asociación Nacional contra el Fraude",
    shortName: "ANCF",
    phoneDisplay: "55 2948 4603",
    phoneRaw: "5529484603",
    whatsappUrl: "https://wa.me/525529484603?text=Hola,%20necesito%20asesor%C3%ADa%20para%20la%20recuperaci%C3%B3n%20de%20mis%20fondos.",
    address: "Juan Salvador Agraz 101, Contadero, Cuajimalpa de Morelos, 05348 Ciudad de México, CDMX",
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-slate-900 selection:text-white pb-20 sm:pb-0 overflow-x-hidden">
      {/* Top Banner - Ultra Formal Dark Navy Header strip */}
      <div className="bg-slate-900 text-slate-300 text-[11px] sm:text-xs py-2.5 px-3 sm:px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left font-medium">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>ORGANISMO GUBERNAMENTAL DE ASISTENCIA Y ASESORÍA JURÍDICA A VÍCTIMAS DE FRAUDE</span>
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${site.phoneRaw}`} className="hover:text-amber-300 transition-colors flex items-center gap-1.5 font-bold text-white">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>TELÉFONO OFICIAL: {site.phoneDisplay}</span>
            </a>
            <span className="hidden md:inline text-slate-700">|</span>
            <span className="hidden md:inline text-slate-400 text-xs flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-400" />
              {site.address}
            </span>
          </div>
        </div>
      </div>

      {/* Main Corporate White Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3.5 sm:py-4 flex justify-between items-center gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/logo.jpeg"
              alt={site.name}
              className="h-10 sm:h-13 w-auto object-contain rounded border border-slate-300 shadow-sm shrink-0"
            />
            <div className="min-w-0">
              <h1 className="font-serif text-base sm:text-2xl font-bold tracking-tight text-slate-900 leading-tight truncate">
                {site.name}
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 font-semibold tracking-wider uppercase truncate">
                REGISTRO GUBERNAMENTAL & DEFENSA PATRIMONIAL EN MÉXICO
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-slate-800 text-white font-sans font-bold px-4 py-2.5 sm:px-6 sm:py-3 rounded text-xs sm:text-sm transition-all duration-200 uppercase tracking-wider shadow-md hover:shadow-lg border border-slate-700 flex items-center gap-2"
            >
              <span className="hidden xs:inline">CONSULTA OFICIAL</span>
              <span className="xs:hidden">WHATSAPP</span>
              <MessageSquare className="w-4 h-4 text-amber-400" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Formal Institutional Hero Section (Light & Formal Navy) */}
        <section className="relative py-14 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-white via-slate-100/70 to-slate-100 border-b border-slate-200">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-slate-100 text-xs font-semibold uppercase tracking-wider mb-6 shadow-sm">
              <Building className="w-4 h-4 text-amber-400 shrink-0" />
              <span>INSTITUCIÓN GUBERNAMENTAL DE ASISTENCIA Y ASESORÍA LEGAL</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-950 mb-6 leading-tight max-w-4xl mx-auto">
              Asistencia Legal Integrada para la <span className="text-slate-900 underline decoration-amber-500 underline-offset-8">Recuperación Financiera</span> de Víctimas de Fraude
            </h2>

            <p className="text-slate-600 text-base sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
              La <strong className="text-slate-900 font-semibold">{site.name}</strong> opera conforme a procedimientos rigurosos de asesoría jurídica, peritaje documental y canalización ante autoridades e instituciones financieras para atender casos de fraude digital, plataformas no reguladas y suplantación de identidad.
            </p>

            {/* Formal Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-14">
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold text-base sm:text-lg px-8 py-4 rounded transition-all duration-200 uppercase tracking-wider shadow-lg border border-slate-900 flex items-center justify-center gap-3"
              >
                <span>SOLICITAR ASESORÍA OFICIAL</span>
                <MessageSquare className="w-5 h-5 text-amber-400" />
              </a>
              <a
                href="#proceso-legal"
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-base sm:text-lg px-8 py-4 rounded transition-all duration-200 uppercase tracking-wider shadow-sm flex items-center justify-center gap-2"
              >
                <span>CONOCER EL PROCESO</span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
              </a>
            </div>

            {/* Official Stat Cards Grid (Formal White Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
              <div className="p-6 rounded bg-white border border-slate-200 shadow-sm text-center">
                <p className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">+3,200</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1">Expedientes Atendidos</p>
              </div>
              <div className="p-6 rounded bg-white border border-slate-200 shadow-sm text-center">
                <p className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">100%</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1">Secrecía Jurídica</p>
              </div>
              <div className="p-6 rounded bg-white border border-slate-200 shadow-sm text-center">
                <p className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">32</p>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mt-1">Entidades Federativas</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Vertical Legal Timeline Flow (Proceso Institucional) */}
        <section id="proceso-legal" className="py-16 sm:py-24 px-4 sm:px-6 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">PROTOCOLO DE ATENCIÓN</span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              Etapas del Proceso de Recuperación
            </h3>
            <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-2xl mx-auto">
              Seguimos un marco metodológico estandarizado para la revisión y gestión de expedientes.
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {/* Step 1 */}
            <div className="p-6 sm:p-8 rounded bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-slate-900 text-amber-400 font-serif font-bold text-xl flex items-center justify-center shrink-0">
                01
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-xl font-bold text-slate-900 mb-1">
                  Recepción y Apertura del Expediente
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Recopilación de evidencias, comprobantes de transferencia y documentación del caso bajo estricto acuerdo de confidencialidad.
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-slate-100 text-slate-700 text-xs font-bold font-mono">
                  <Clock className="w-3.5 h-3.5 text-slate-500" /> FASE INICIAL
                </span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 sm:p-8 rounded bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-slate-900 text-amber-400 font-serif font-bold text-xl flex items-center justify-center shrink-0">
                02
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-xl font-bold text-slate-900 mb-1">
                  Dictamen Técnico-Contable
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Análisis detallado de la trazabilidad financiera y determinación de la estrategia de reclamación más viable ante las entidades correspondientes.
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-slate-100 text-slate-700 text-xs font-bold font-mono">
                  <FileSpreadsheet className="w-3.5 h-3.5 text-slate-500" /> ANÁLISIS PERICIAL
                </span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-6 sm:p-8 rounded bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-slate-900 text-amber-400 font-serif font-bold text-xl flex items-center justify-center shrink-0">
                03
              </div>
              <div className="flex-1">
                <h4 className="font-serif text-xl font-bold text-slate-900 mb-1">
                  Gestión y Negociación de Restitución
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Presentación de requerimientos ante instancias reguladoras y pasarelas de pago para lograr la devolución efectiva de los recursos.
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded bg-slate-100 text-slate-700 text-xs font-bold font-mono">
                  <UserCheck className="w-3.5 h-3.5 text-slate-500" /> FASE FINAL
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Misión, Visión y Objetivo */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-100/80 border-y border-slate-200">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">MARCO INSTITUCIONAL</span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
                Fundamentos Institucionales
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-8 rounded bg-white border border-slate-200 shadow-sm flex flex-col">
                <div className="w-12 h-12 rounded bg-slate-900 flex items-center justify-center text-amber-400 mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-bold text-slate-900 mb-4">
                  Misión
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed font-normal flex-1">
                  Brindar apoyo y soluciones efectivas a víctimas de fraudes digitales, ayudándolas a recuperar su dinero y confianza mediante un servicio especializado y empático. Nos comprometemos a usar todas las herramientas legales y tecnológicas a nuestro alcance para combatir el fraude digital y defender los intereses de los ciudadanos de manera justa y profesional.
                </p>
              </div>

              <div className="p-8 rounded bg-white border border-slate-200 shadow-sm flex flex-col">
                <div className="w-12 h-12 rounded bg-slate-900 flex items-center justify-center text-amber-400 mb-6">
                  <Eye className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-bold text-slate-900 mb-4">
                  Visión
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed font-normal flex-1">
                  Ser líderes en la recuperación de fondos de fraudes digitales a nivel internacional, reconocidos por nuestro enfoque ético, nuestra efectividad y nuestro compromiso con la transparencia. Aspiramos a crear un entorno digital más seguro y confiable, donde las personas puedan proteger su patrimonio y sus derechos frente a amenazas de fraude.
                </p>
              </div>

              <div className="p-8 rounded bg-white border border-slate-200 shadow-sm flex flex-col">
                <div className="w-12 h-12 rounded bg-slate-900 flex items-center justify-center text-amber-400 mb-6">
                  <Rocket className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl font-bold text-slate-900 mb-4">
                  Objetivo
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed font-normal flex-1">
                  Proporcionar un proceso de recuperación de dinero eficiente y accesible, con una tasa de éxito que permita a las víctimas de fraudes digitales recibir un apoyo integral. Queremos educar, informar y asistir a los ciudadanos, mientras fortalecemos sus capacidades para prevenir futuros incidentes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Casos de Éxito */}
        <section id="casos-exito" className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block mb-2">EXPERIENCIA COMPROBADA</span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              Áreas de Intervención Principal
            </h3>
            <p className="text-slate-600 mt-2 text-sm sm:text-base max-w-2xl mx-auto">
              Atendemos las modalidades de fraude financiero más frecuentes en el entorno digital.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="p-6 rounded bg-white border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center text-slate-900 mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-slate-900 mb-2">
                Inversiones Fraudulentas
              </h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Logramos devolver fondos perdidos a ciudadanos afectados por esquemas de inversión falsos, plataformas fantasma y esquemas piramidales, colaborando con entidades regulatorias e instituciones bancarias.
              </p>
            </div>

            <div className="p-6 rounded bg-white border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center text-slate-900 mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-slate-900 mb-2">
                Comercio en Línea
              </h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Hemos ayudado a ciudadanos a recuperar dinero perdido en compras no entregadas o servicios no prestados, negociando directamente con plataformas de pago y pasarelas financieras.
              </p>
            </div>

            <div className="p-6 rounded bg-white border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center text-slate-900 mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="font-serif text-lg font-bold text-slate-900 mb-2">
                Rastreo de Fraudes Complejos
              </h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                En casos de suplantación de identidad y fraudes digitales sofisticados, nuestro equipo implementa estrategias de rastreo técnico y legal para recuperar fondos y prevenir nuevas pérdidas.
              </p>
            </div>
          </div>
        </section>

        {/* Section: Valores */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-2">CÓDIGO ÉTICO</span>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Valores Institucionales
              </h3>
              <p className="text-slate-400 mt-2 text-xs sm:text-base">
                Principios rectores de nuestra actuación profesional y legal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="p-6 rounded bg-slate-800/80 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-amber-400" />
                  <h4 className="font-serif text-lg font-bold text-white uppercase">Empatía</h4>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Comprendemos el impacto emocional y financiero que tienen los fraudes digitales, tratando cada caso con compasión y atención individualizada.</p>
              </div>

              <div className="p-6 rounded bg-slate-800/80 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="w-5 h-5 text-amber-400" />
                  <h4 className="font-serif text-lg font-bold text-white uppercase">Transparencia</h4>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Mantenemos a los ciudadanos informados en cada etapa del proceso, con comunicación clara y honesta sobre los avances.</p>
              </div>

              <div className="p-6 rounded bg-slate-800/80 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h4 className="font-serif text-lg font-bold text-white uppercase">Profesionalismo</h4>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Actuamos con integridad y respeto, siguiendo estrictos principios éticos en todas nuestras gestiones legales y financieras.</p>
              </div>

              <div className="p-6 rounded bg-slate-800/80 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <Scale className="w-5 h-5 text-amber-400" />
                  <h4 className="font-serif text-lg font-bold text-white uppercase">Justicia</h4>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Creemos en la importancia de que cada víctima reciba una reparación justa. Trabajamos con tenacidad por el mejor resultado.</p>
              </div>

              <div className="p-6 rounded bg-slate-800/80 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-amber-400" />
                  <h4 className="font-serif text-lg font-bold text-white uppercase">Innovación</h4>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Usamos tecnologías avanzadas y ciberseguridad para mantenernos a la vanguardia en el rastreo de fraudes digitales.</p>
              </div>

              <div className="p-6 rounded bg-slate-800/80 border border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="w-5 h-5 text-amber-400" />
                  <h4 className="font-serif text-lg font-bold text-white uppercase">Confidencialidad</h4>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Respetamos la privacidad y seguridad de la información de los ciudadanos, protegiendo sus datos durante todo el proceso.</p>
              </div>

              <div className="p-6 rounded bg-slate-800/80 border border-slate-700 sm:col-span-2 lg:col-span-2">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                  <h4 className="font-serif text-lg font-bold text-white uppercase">Educación y Prevención</h4>
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">Nos esforzamos no solo en la recuperación de fondos, sino también en educar a la población para que reconozca y evite futuros fraudes, fomentando una comunidad más informada y segura.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Formal Call to Action Banner */}
        <section className="py-16 px-4 sm:px-6 bg-slate-100 border-t border-slate-200 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-slate-900 mb-4">
              ¿Desea iniciar la revisión formal de su caso?
            </h3>
            <p className="text-slate-600 text-sm sm:text-lg mb-8">
              Un asesor especializado atenderá su solicitud con absoluta discreción y profesionalismo.
            </p>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-base sm:text-lg px-10 py-5 rounded uppercase tracking-wider transition-all duration-200 shadow-md border border-slate-900"
            >
              <span>INICIAR CONSULTA POR WHATSAPP</span>
              <MessageSquare className="w-6 h-6 text-amber-400" />
            </a>
          </div>
        </section>
      </main>

      {/* Formal Footer */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-10 px-4 sm:px-6 border-t border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
            <h4 className="font-serif text-lg font-bold text-white uppercase tracking-wider mb-1">
              {site.name}
            </h4>
            <p className="text-slate-400">{site.address}</p>
            <p className="text-amber-400 font-semibold mt-1">Contacto Directo: {site.phoneDisplay}</p>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4 text-xs">
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
              <span>Atención WhatsApp</span>
            </a>
            <span className="hidden md:inline text-slate-700">|</span>
            <span>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</span>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bar for Formal Light Mode */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 border-t border-slate-300 p-3 backdrop-blur-lg sm:hidden shadow-2xl">
        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3 bg-slate-900 text-white font-bold text-xs uppercase tracking-wider rounded flex items-center justify-center gap-2 shadow"
        >
          <span>CONSULTA JURÍDICA OFICIAL</span>
          <MessageSquare className="w-4 h-4 text-amber-400" />
        </a>
      </div>

      {/* Floating Desktop FAB */}
      <a
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="hidden sm:flex fixed bottom-6 right-6 z-50 bg-slate-900 hover:bg-slate-800 text-white p-4 rounded-full shadow-2xl border border-slate-700 transition-transform duration-300 hover:scale-110 items-center justify-center group"
      >
        <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
          1
        </span>
        <MessageSquare className="w-7 h-7 text-amber-400" />
      </a>
    </div>
  );
}
