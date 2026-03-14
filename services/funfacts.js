const facts = [
    "I was a project engineer for data center cooling & UPS before transitioning to software development as a career!",
    "I do not like introducing myself as I drown in retrospection, but here we are!",
    "I was good with computers yet I chose mechanical engineering during college!",
    "I can make some noise with guitar, ukulele, piano, and violin!",
    "I love coffee, but I often get acidic. It's a one-sided love! I guess it's a choice between coffee or coffin!",
    "I like backend development especially on Spring Boot because it has a lot of \"beans\" and I love coffee!",
    "I will never give you up, let you down, run around and desert you!",
    "DO NOT CLICK ANY OF MY SOCIALS BELOW OR YOU'LL REGRET IT!"
];

let lastIndex = -1;

// Gives random fact that is not the same as the current fact
export function getRandom() {
    let i;
    do {
        i = Math.floor(Math.random() * facts.length);
    } while (i === lastIndex && facts.length > 1);
    lastIndex = i;
    return facts[i];
}