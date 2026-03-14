export function getGreeting() {
    const hour = new Date().getHours();

    if (hour < 6) return 'おはようございます！';
    if (hour < 17) return 'こんにちは！';
    if (hour < 21) return 'こんばんは！';
    return 'お元気ですか';
}

export function getCurrentYear() {
    return new Date().getFullYear();
}