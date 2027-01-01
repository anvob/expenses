// The language chosen in the app (WebAppLanguage): Compose and Intl read the browser's own.
const language = localStorage.getItem('expenses.language');
if (language) {
    Object.defineProperty(navigator, 'language', { get: () => language });
    Object.defineProperty(navigator, 'languages', { get: () => [language] });
}
