import "../style.scss";
import { Lora } from 'next/font/google';
import { faqsProtector, guiaProtector } from "../components/faq/faqProtectorData";

const lora = Lora({ subsets: ['latin'], style: ['italic'], weight: ['400', '500'], variable: '--font-lora', display: 'swap' });

const title = "Protector de traje de fallera para lluvia | Cubrefaldas impermeable";
const description = "Cubrefaldas impermeable para trajes de fallera: va por encima del traje, es 100% transparente y no hace ruido al andar. Hecho a medida en nuestro taller de Manises (Valencia).";
const url = "https://www.entreprendas.es/protector-traje-fallera-lluvia";
const currency = "EUR";

export const metadata = {
    title: title,
    description: description,
    alternates: {
        canonical: url,
    },
    openGraph: {
        title: title,
        description: description,
        url: url,
        type: 'website',
        images: [
            {
                url: 'https://www.entreprendas.es/assets/img/fallas/fallas-4.jpeg',
                width: 800,
                height: 600,
                alt: 'Protector de traje de fallera impermeable',
            },
        ],
    },
};

export default function ProtectorLayout({ children }) {

    // Quién lo vende y cómo se entrega (recogida en el taller, sin envíos).
    const seller = {
        "@type": "LocalBusiness",
        "name": "Entre Prendas",
        "url": "https://www.entreprendas.es",
        "telephone": "+34680593195",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Pl. Rafael Atard, 20A, piso 2 puerta 3",
            "addressLocality": "Manises",
            "addressRegion": "València",
            "postalCode": "46940",
            "addressCountry": "ES"
        }
    };
    const offerExtras = {
        "seller": seller,
        "availableAtOrFrom": seller,
        "availableDeliveryMethod": "http://purl.org/goodrelations/v1#DeliveryModePickUp"
    };

    // PRODUCT SCHEMA
    const productSchema = {
        "@context": "https://schema.org/",
        "@type": "Product",
        "name": "Cubrefaldas impermeable para traje de fallera",
        "material": "PVC transparente",
        "size": ["Mujer", "Niña"],
        "category": "Accesorios para traje de fallera",
        "image": [
            "https://www.entreprendas.es/assets/img/fallas/chubasquero_entre_prendas.png",
            "https://www.entreprendas.es/assets/img/fallas/fallas-1.jpeg",
            "https://www.entreprendas.es/assets/img/fallas/fallas-4.jpeg"
        ],
        "description": description,
        "brand": {
            "@type": "Brand",
            "name": "Entre Prendas"
        },
        "offers": [
            {
                "@type": "Offer",
                "name": "Cubrefaldas Mujer",
                "url": url,
                "priceCurrency": currency,
                "price": "35.00",
                "priceValidUntil": "2027-03-20",
                "availability": "https://schema.org/InStock",
                "itemCondition": "https://schema.org/NewCondition",
                ...offerExtras
            },
            {
                "@type": "Offer",
                "name": "Cubrefaldas Niña",
                "url": url,
                "priceCurrency": currency,
                "price": "35.00",
                "priceValidUntil": "2027-03-20",
                "availability": "https://schema.org/InStock",
                "itemCondition": "https://schema.org/NewCondition",
                ...offerExtras
            }
        ]
    };

    // FAQ SCHEMA
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [...guiaProtector, ...faqsProtector].map(({ q, a }) => ({
            "@type": "Question",
            "name": q,
            "acceptedAnswer": { "@type": "Answer", "text": a }
        }))
    };

    // BREADCRUMB SCHEMA
    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Inicio",
                "item": "https://www.entreprendas.es"
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "Protector traje fallera",
                "item": url
            }
        ]
    };

    return (
        <div className={`master__gartalia ${lora.variable}`}>
            {children}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
        </div>
    );
}
