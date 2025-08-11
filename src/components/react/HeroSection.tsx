import React from 'react'
import { useTranslation } from 'react-i18next';
import '../../i18n/i18n';

export const HeroSection = () => {
    const { t } = useTranslation();
  return (
    <section id="home" className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 max-w-6xl mx-auto">
        <div className="flex flex-col max-w-xl">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 animate-fade-in">
                {t('greeting')}
            </h1>
            <ul className="space-y-3 text-lg list-disc list-inside">
                <li>{t('initialIntroduction.experience')}</li>
                <li>{t('initialIntroduction.technology')}</li>
            </ul>
        </div>
        <img
            src="/avatar/avantar.png"
            alt="Avatar de Dennis S"
            className="w-50 h-50 md:w-60 md:h-60 object-cover rounded-full shadow-lg animate-fade-in"
        />
    </section>
  )
}
