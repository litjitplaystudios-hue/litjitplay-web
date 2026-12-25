const languageSwitch = document.querySelector('.language-switch');
const buttons = languageSwitch.querySelectorAll('button');
const translations = Array.from(document.querySelectorAll('[data-th]'), element => ({
    element,
    en: element.textContent.trim(),
    th: element.dataset.th
}));

function initialLanguage() {
    try {
        const saved = localStorage.getItem('litjitplay.language');
        if (saved === 'th' || saved === 'en') return saved;
    } catch {
        // Browser storage may be disabled.
    }

    const preferred = navigator.languages || [navigator.language];
    return preferred.map(locale => locale.split('-')[0].toLowerCase())
        .find(lang => lang === 'th' || lang === 'en') || 'en';
}

function setLanguage(lang) {
    document.documentElement.lang = lang;
    for (const translation of translations) {
        translation.element.textContent = translation[lang];
    }
    for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.lang === lang));
    }
}

for (const button of buttons) {
    button.addEventListener('click', () => {
        setLanguage(button.lang);
        try {
            localStorage.setItem('litjitplay.language', button.lang);
        } catch {
            // Switching still works for this page without storage.
        }
    });
}

setLanguage(initialLanguage());
languageSwitch.hidden = false;
