'use client';

import { useState } from 'react';

import Link from 'next/link';

import { APPS, CATEGORIES, PRESETS } from '@/components/mackit/data';
import { DEFAULT_LANG, LANDING_TRANSLATIONS, LANG_OPTIONS } from '@/components/mackit/i18n';
import type { LangCode } from '@/components/mackit/i18n';

import s from './landing.module.css';

const SAMPLE_BREW_CASKS = ['firefox', 'arc', 'raycast', 'rectangle', 'iterm2'];
const SAMPLE_BREW_FORMULAE = ['git', 'node', 'fzf', 'ripgrep'];

const LandingPage = () => {
    const [lang, setLang] = useState<LangCode>(DEFAULT_LANG);
    const t = LANDING_TRANSLATIONS[lang];

    const appsRounded = Math.floor(APPS.length / 10) * 10;
    const categoriesCount = CATEGORIES.filter((c) => c.id !== 'all').length;

    return (
        <div className={s.root}>
            <nav className={s.nav} aria-label='Primary'>
                <div className={s.logo}>
                    <span className={s.logoMark}>⌘</span>&nbsp;mackit
                </div>
                <div className={s.navRight}>
                    <select
                        className={s.langSel}
                        value={lang}
                        onChange={(e) => setLang(e.target.value as LangCode)}
                        aria-label='Language'>
                        {LANG_OPTIONS.map((l) => (
                            <option key={l.code} value={l.code}>
                                {l.native}
                            </option>
                        ))}
                    </select>
                    <Link href='/contribute' className={s.navLink}>
                        + contribute
                    </Link>
                    <Link href='/app' className={s.navLink}>
                        open app →
                    </Link>
                </div>
            </nav>

            <section className={s.hero}>
                <div className={s.eyebrow}>
                    <span className={s.eyebrowDot} aria-hidden='true' />
                    {t.eyebrow}
                </div>
                <h1 className={s.display}>
                    {t.headingLine1}
                    <br />
                    {t.headingPre}
                    <span className={s.displayAccent}>{t.headingAccent}</span>
                    {t.headingPost}
                </h1>
                <p className={s.lead}>{t.lead}</p>

                <div className={s.ctaRow}>
                    <Link href='/app' className={s.cta} aria-label='Launch mackit'>
                        {t.ctaLabel}
                    </Link>
                    <a href='#how' className={s.ctaGhost}>
                        {t.ctaGhost}
                    </a>
                </div>

                <div className={s.term} role='img' aria-label='sample brew command'>
                    <div className={s.termBar}>
                        <span className={s.termDot} aria-hidden='true' />
                        <span className={s.termDot} aria-hidden='true' />
                        <span className={s.termDot} aria-hidden='true' />
                        <span className={s.termTitle}>~/mackit — zsh</span>
                    </div>
                    <div className={s.termBody}>
                        <span className={s.termComment}>{`# pick → copy → paste`}</span>
                        {'\n'}
                        <span className={s.termPrompt}>$ </span>
                        <span className={s.termCmd}>brew install --cask</span>{' '}
                        <span className={s.termArg}>{SAMPLE_BREW_CASKS.join(' ')}</span>
                        {'\n'}
                        <span className={s.termPrompt}>$ </span>
                        <span className={s.termCmd}>brew install</span>{' '}
                        <span className={s.termArg}>{SAMPLE_BREW_FORMULAE.join(' ')}</span>
                        {'\n'}
                        <span className={s.termOk}>✓ done.</span>
                        <span className={s.caret} aria-hidden='true' />
                    </div>
                </div>
            </section>

            <section id='how' className={s.section} aria-labelledby='how-title'>
                <div className={s.sectionLabel}>{t.howLabel}</div>
                <h2 id='how-title' className={s.h1}>
                    {t.howTitle}
                </h2>
                <div className={s.steps}>
                    {t.steps.map((st) => (
                        <article key={st.num} className={s.step}>
                            <div className={s.stepNum}>// step {st.num}</div>
                            <h3 className={s.stepTitle}>{st.title}</h3>
                            <p className={s.stepBody}>{st.body}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className={s.section} aria-labelledby='stats-title'>
                <div className={s.sectionLabel}>{t.statsLabel}</div>
                <h2 id='stats-title' className={s.h1}>
                    {t.statsTitle}
                </h2>
                <div className={s.stats}>
                    <div className={s.statCell}>
                        <div className={`${s.statNum} ${s.statNumAccent}`}>{appsRounded}+</div>
                        <div className={s.statLabel}>{t.statApps}</div>
                    </div>
                    <div className={s.statCell}>
                        <div className={s.statNum}>{categoriesCount}</div>
                        <div className={s.statLabel}>{t.statCategories}</div>
                    </div>
                    <div className={s.statCell}>
                        <div className={s.statNum}>{PRESETS.length}</div>
                        <div className={s.statLabel}>{t.statPresets}</div>
                    </div>
                    <div className={s.statCell}>
                        <div className={s.statNum}>{LANG_OPTIONS.length}</div>
                        <div className={s.statLabel}>{t.statLanguages}</div>
                    </div>
                </div>
            </section>

            <section className={s.section} aria-labelledby='why-title'>
                <div className={s.sectionLabel}>{t.whyLabel}</div>
                <h2 id='why-title' className={s.h1}>
                    {t.whyTitle}
                </h2>
                <ul className={s.whyList}>
                    {t.why.map((w) => (
                        <li key={w.title} className={s.whyItem}>
                            <span className={s.whyMark} aria-hidden='true'>
                                ›
                            </span>
                            <div>
                                <h3 className={s.whyTitle}>{w.title}</h3>
                                <p className={s.whyBody}>{w.body}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </section>

            <section className={s.finalCta} aria-labelledby='final-title'>
                <div className={s.finalLabel}>{t.readyLabel}</div>
                <h2 id='final-title' className={s.finalTitle}>
                    {t.readyTitle}
                </h2>
                <Link href='/app' className={s.cta} aria-label='Launch mackit'>
                    {t.ctaLabel}
                </Link>
            </section>

            <footer className={s.footer}>
                <div>// mackit · homebrew installer for mac · made by ch1nhcp</div>
                <div className={s.footerLinks}>
                    <Link href='/app' className={s.footerLink}>
                        app
                    </Link>
                    <Link href='/contribute' className={s.footerLink}>
                        contribute
                    </Link>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
