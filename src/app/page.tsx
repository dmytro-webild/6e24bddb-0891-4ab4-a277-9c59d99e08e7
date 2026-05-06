"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import Input from '@/components/form/Input';
import { useState } from 'react';

export default function LandingPage() {
  const [email, setEmail] = useState('');

  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="glass-depth"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleApple
            navItems={[]}
            brandName="axionelAI"
          />
        </div>
        
        <div className="px-6 py-4 flex justify-center bg-background">
          <div className="w-full max-w-md">
             <Input value={email} onChange={setEmail} placeholder="Ingresa tu correo" />
          </div>
        </div>

        <div id="hero" data-section="hero">
          <HeroBillboardScroll
            background={{ variant: "gradient-bars" }}
            title="Arquitectando la Inteligencia del Mañana."
            description="axionelAI transforma datos sin procesar en previsión estratégica. Impulsando la innovación para la empresa moderna mediante modelos avanzados de aprendizaje automático."
            imageSrc="http://img.b2bpic.net/free-photo/3d-plexus-background-with-connecting-lines-dots_1048-11704.jpg"
            imageAlt="fondo de datos de inteligencia artificial"
            buttons={[]}
          />
        </div>

        <div id="about" data-section="about">
          <InlineImageSplitTextAbout
            useInvertedBackground={true}
            heading={[
              { type: "text", content: "Nuestra Filosofía" },
              { type: "image", src: "http://img.b2bpic.net/free-photo/empty-modern-office-workspace-designed-job-interviews-achieve-success_482257-116550.jpg", alt: "estudio de desarrollo de software" },
            ]}
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardNine
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            showStepNumbers={true}
            title="Capacidades Principales"
            description="Implemente inteligencia automatizada y escalable que se adapte a sus requisitos operativos únicos."
            features={[
              {
                title: "Análisis Predictivo",                description: "Anticípese a las tendencias del mercado antes de que se materialicen.",                phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/cool-different-types-buttons_23-2150170585.jpg" },
                phoneTwo: { imageSrc: "http://img.b2bpic.net/free-photo/abstract-techno-low-poly-background-with-dark-connecting-dots-lines_1048-6127.jpg" }
              },
              {
                title: "Flujos de Trabajo Automatizados",                description: "Reduzca la fricción manual con una orquestación inteligente de procesos.",                phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/3d-rendered-illustration-human-face-design_460848-8484.jpg" },
                phoneTwo: { imageSrc: "http://img.b2bpic.net/free-photo/businessman-studying-infographics-performance-metrics_482257-122632.jpg" }
              },
              {
                title: "Procesamiento en Tiempo Real",                description: "Motores de computación en memoria para la toma de decisiones inmediata.",                phoneOne: { imageSrc: "http://img.b2bpic.net/free-photo/3d-cybernet-techno-design-with-flowing-lines-floating-particles_1048-12152.jpg" },
                phoneTwo: { imageSrc: "http://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241197.jpg" }
              }
            ]}
          />
        </div>

        <div id="metrics" data-section="metrics">
          <MetricCardTwo
            animationType="slide-up"
            textboxLayout="default"
            gridVariant="bento-grid"
            useInvertedBackground={false}
            title="En Números"
            description="Valor cuantificable añadido a empresas globales."
            metrics={[
              { id: "m1", value: "99.9%", description: "Tiempo de actividad del modelo" },
              { id: "m2", value: "15x", description: "Aumento de velocidad" },
              { id: "m3", value: "500+", description: "Implementaciones" },
              { id: "m4", value: "24/7", description: "Soporte global" },
              { id: "m5", value: "12+", description: "Premios de la industria" },
            ]}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardFifteen
            useInvertedBackground={true}
            testimonial="AxionelAI cambió fundamentalmente nuestro ciclo de desarrollo, reduciendo los costos operativos en casi un 60% en el primer trimestre."
            rating={5}
            author="Mark Richardson, CTO de GlobalLogistics"
            avatars={[
              { src: "http://img.b2bpic.net/free-photo/closeup-smiling-business-man-standing-outside_1262-3492.jpg", alt: "retrato" },
              { src: "http://img.b2bpic.net/free-photo/portrait-fashionable-well-dressed-man-with-beard-posing-outdoors_1328-3267.jpg", alt: "retrato" },
              { src: "http://img.b2bpic.net/free-photo/friendly-handsome-business-leader-cafe_1262-3537.jpg", alt: "retrato" },
              { src: "http://img.b2bpic.net/free-photo/cheerful-attractive-businesswoman-crossing-arms_1262-4724.jpg", alt: "retrato" },
              { src: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-thinking-about-business-while-holding-hand-chin-isolated-dark-background_613910-6615.jpg", alt: "retrato" },
            ]}
            ratingAnimation="blur-reveal"
            avatarsAnimation="blur-reveal"
          />
        </div>

        <div id="faq" data-section="faq">
          <FaqSplitMedia
            textboxLayout="default"
            useInvertedBackground={false}
            title="Preguntas Frecuentes"
            description="Obtenga claridad sobre cómo nuestra IA trabaja para usted."
            faqsAnimation="slide-up"
            mediaAnimation="slide-up"
            faqs={[
              { id: "f1", title: "¿Cómo se protege mi información?", content: "Utilizamos cifrado de grado empresarial para todos los datos procesados." },
              { id: "f2", title: "¿Puedo integrar su API?", content: "Nuestra API está diseñada para una integración modular y fluida." },
              { id: "f3", title: "¿Ofrecen construcciones personalizadas?", content: "Sí, nuestro equipo puede adaptar modelos a su dominio específico." },
              { id: "f4", title: "¿Qué tipo de soporte se proporciona?", content: "Ofrecemos gerentes de cuenta dedicados y asistencia técnica 24/7." },
              { id: "f5", title: "¿Hay una prueba gratuita disponible?", content: "Contáctenos para discutir implementaciones personalizadas de prueba de concepto." },
            ]}
            imageSrc="http://img.b2bpic.net/free-photo/high-tech-expert-uses-vr-glasses-neural-network-ai-brain-system_482257-126332.jpg"
            imageAlt="Experto de alta tecnología usa gafas VR"
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCenter
            useInvertedBackground={true}
            background={{ variant: "rotated-rays-static" }}
            tag="Hablemos"
            title="Comience su viaje"
            description="¿Listo para escalar? Conecte con nuestros ingenieros."
            inputPlaceholder="Ingrese su correo electrónico"
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoReveal
            logoText="axionelAI"
            leftLink={{ text: "Términos de Servicio", href: "#" }}
            rightLink={{ text: "Política de Privacidad", href: "#" }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}