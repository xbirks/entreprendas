"use client";

import React from 'react';
import './faq.scss'; // Reusing existing styles
import FaqItem from './faq';
import { faqsProtector } from './faqProtectorData';


function FaqProtector() {
    return (
        <div className="faqMaster">

            <h2 style={{ fontSize: '60px', marginBottom: '80px', lineHeight: '1.2' }}>¿Tienes preguntas?</h2>

            {faqsProtector.map(({ q, a }) => (
                <FaqItem key={q} titulo={q} explicacion={a}></FaqItem>
            ))}

        </div>
    );
}

export default FaqProtector;
