"use client";

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import './style.scss';
import FaqProtector from '../components/faq/faqProtector';
import { fichaProtector, guiaProtector } from '../components/faq/faqProtectorData';

import img1 from '../assets/img/fallas/fallas_ (1).jpeg';
import img3 from '../assets/img/fallas/fallas_ (3).jpeg';
import imgNina from '../assets/img/fallas/taller_cubrefaldas_nina.jpg';
import imgVolante from '../assets/img/fallas/taller_cubrefaldas_volante.jpg';

const WA = 'https://api.whatsapp.com/message/MYIQ4MSADGWGP1';
const VID = '/assets/video/cubrefaldas';

// Vídeo en bucle, silenciado, que solo se reproduce cuando está en pantalla.
function LoopVideo({ name, label, className = '' }) {
    const ref = useRef(null);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) video.play().catch(() => {});
                else video.pause();
            },
            { threshold: 0.25 }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <video
            ref={ref}
            className={`cf-video ${className}`}
            src={`${VID}/${name}.mp4`}
            poster={`${VID}/${name}.jpg`}
            muted
            loop
            playsInline
            preload="none"
            aria-label={label}
        />
    );
}

function CtaWhatsapp({ variant = 'dark', children = 'Encárgalo por WhatsApp' }) {
    return (
        <a href={WA} className={`cf-cta cf-cta--${variant}`} target="_blank" rel="noopener noreferrer">
            <svg className="cf-cta__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
            </svg>
            {children}
        </a>
    );
}

export default function ProtectorTrajeFalleraPage() {
    return (
        <>
            <div className="protector-page">

                {/* ── HERO ─────────────────────────────────────────── */}
                <section id="encargar" className="cf-hero">

                    <div className="cf-hero__media">
                        <LoopVideo
                            name="transparente"
                            label="Fallera con el cubrefaldas impermeable puesto sobre el traje"
                            className="cf-hero__video"
                        />
                        <div className="cf-hero__badge">
                            <span className="cf-hero__badge-dot" />
                            Hecho a medida
                        </div>
                    </div>

                    <div className="cf-hero__info">

                        <h1 className="cf-hero__title">
                            Cubrefaldas impermeable{' '}
                            <span>para trajes de fallera</span>
                        </h1>

                        <p className="cf-hero__lead">
                            Va por encima del traje y es 100% transparente, así que se luce todo el dibujo.
                            El agua resbala y no hace ningún ruido al andar.
                        </p>

                        <ul className="cf-hero__tags">
                            <li>100% transparente</li>
                            <li>Impermeable</li>
                            <li>No hace ruido</li>
                            <li>Hecho a medida</li>
                        </ul>

                        <div className="cf-hero__price-row">
                            <span className="cf-hero__size">Mujer o niña</span>
                            <span className="cf-hero__price">35€</span>
                        </div>

                        <CtaWhatsapp />

                        <p className="cf-hero__note">
                            Cada uno lo hacemos a medida, así que escríbenos y te lo preparamos con tiempo.
                            Se recoge en el taller de Manises.
                        </p>
                    </div>
                </section>

                {/* ── LA SOLUCIÓN ──────────────────────────────────── */}
                <section className="cf-solution">
                    <div className="cf-section-head cf-section-head--left">
                        <h2 className="cf-h2">
                            Hacemos estos cubrefaldas impermeables, <span>que van a ser tu salvavidas.</span>
                        </h2>
                    </div>

                    <div className="cf-cards">
                        <article className="cf-card">
                            <LoopVideo name="ofrenda" label="Cubrefaldas transparente sobre la falda en la Ofrenda" />
                            <h3><span className="cf-card__num">01</span>100% transparente</h3>
                            <p>Va por encima del traje y se luce todo el dibujo de la tela.</p>
                        </article>
                        <article className="cf-card">
                            <LoopVideo name="detalle" label="Detalle del agua resbalando por el cubrefaldas" />
                            <h3><span className="cf-card__num">02</span>El agua resbala</h3>
                            <p>Protege los bajos y gran parte de la caída, que es lo que se mancha.</p>
                        </article>
                        <article className="cf-card">
                            <LoopVideo name="andando" label="Fallera andando con el cubrefaldas puesto" />
                            <h3><span className="cf-card__num">03</span>No hace ruido</h3>
                            <p>Es un plástico suave que no cruje. Andas tranquila, sin sonar a bolsa.</p>
                        </article>
                    </div>
                </section>

                {/* ── FOTOS REALES ─────────────────────────────────── */}
                <section className="cf-real">
                    <div className="cf-section-head cf-section-head--left">
                        <h2 className="cf-h2">Así es el cubrefaldas de cerca</h2>
                        <p className="cf-p">
                            Goma en la cintura para que vaya cómodo y una puntilla en el bajo para que quede fino.
                        </p>
                    </div>
                    <div className="cf-real__grid">
                        <Image className="cf-real__img--main" src={imgNina} alt="Cubrefaldas impermeable de niña sobre un traje de fallera infantil, en el taller" placeholder="blur" sizes="(min-width: 860px) 45vw, 80vw" />
                        <Image className="cf-real__img--a" src={img1} alt="Cintura del cubrefaldas con goma sobre un traje de fallera" placeholder="blur" sizes="(min-width: 860px) 25vw, 80vw" />
                        <Image className="cf-real__img--b" src={imgVolante} alt="Volante de la cintura del cubrefaldas sobre el delantal de encaje" placeholder="blur" sizes="(min-width: 860px) 25vw, 80vw" />
                        <Image className="cf-real__img--c" src={img3} alt="Bajo del cubrefaldas con remate de puntilla" placeholder="blur" sizes="(min-width: 860px) 50vw, 80vw" />
                    </div>
                </section>

                {/* ── CÓMO SE ENCARGA ──────────────────────────────── */}
                <section className="cf-steps">
                    <div className="cf-section-head cf-section-head--left">
                        <h2 className="cf-h2">Te lo preparamos con tiempo</h2>
                    </div>
                    <ol className="cf-steps__list">
                        <li>
                            <span className="cf-steps__num">1</span>
                            <h3>Escríbenos un WhatsApp</h3>
                            <p>Nos dices que quieres el cubrefaldas y lo apuntamos.</p>
                        </li>
                        <li>
                            <span className="cf-steps__num">2</span>
                            <h3>Lo hacemos a medida</h3>
                            <p>Cada uno lo preparamos a mano en el taller.</p>
                        </li>
                        <li>
                            <span className="cf-steps__num">3</span>
                            <h3>Lo recoges en Manises</h3>
                            <p>Vienes al taller y te enseñamos cómo se pone.</p>
                        </li>
                    </ol>
                </section>

                {/* ── CIERRE ───────────────────────────────────────── */}
                <section className="cf-final">
                    <div className="cf-final__inner">
                        <div className="cf-final__text">
                            <h2 className="cf-final__title">
                                Y este año…<span>¡que llueva lo&nbsp;que&nbsp;quiera!</span>
                            </h2>
                            <CtaWhatsapp variant="light" />
                        </div>
                        <div className="cf-final__media">
                            <LoopVideo name="producto" label="Cubrefaldas impermeable puesto en un maniquí con traje de fallera" />
                        </div>
                    </div>
                </section>

                {/* ── GUÍA (texto SEO) ─────────────────────────────── */}
                <section className="cf-guide">
                    <h2 className="cf-h2">Lo que tienes que saber del cubrefaldas</h2>

                    <dl className="cf-guide__ficha">
                        {fichaProtector.map(({ k, v }) => (
                            <div key={k}>
                                <dt>{k}</dt>
                                <dd>{v}</dd>
                            </div>
                        ))}
                    </dl>

                    {guiaProtector.map(({ q, a }) => (
                        <div key={q}>
                            <h3>{q}</h3>
                            <p className="cf-p">{a}</p>
                        </div>
                    ))}
                </section>

            </div>

            <div className="faq" style={{ marginBottom: '100px' }}>
                <div className="masterFaq">
                    <FaqProtector />
                </div>
            </div>

            {/* Botón fijo en móvil */}
            <a href={WA} className="cf-sticky" target="_blank" rel="noopener noreferrer">
                Comprar <span className="cf-sticky__price">35€</span>
            </a>
        </>
    );
}
