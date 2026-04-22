export function getRecommended(offers) {
    return offers.reduce((best, current) => {
        return current.tauxInteret < best.tauxInteret ? current : best;
    });
}
