export function calculCredit(montant, tauxAnnuel, dureeAnnees) {
    const r = tauxAnnuel / 100 / 12;
    const n = dureeAnnees * 12;

    const mensualite = (montant * r) / (1 - Math.pow(1 + r, -n));

    const coutTotal = mensualite * n;

    return {
        mensualite: Math.round(mensualite),
        coutTotal: Math.round(coutTotal),
    };
}
