import React from "react";
import Card from "./Card";
import { getRecommended } from "../utils/getRecommended";

import reactDom from "react-dom";

import { offers } from "../data/offers";

const OffersList = () => {
    const recommended = getRecommended(offers);

    return (
        <section className="w-full   p-10 grid">
            <h3 className="text-primary">offers list</h3>
            <div className="w-full mt-4 grid grid-cols-2 gap-10">
                {offers.map(({ id, provider, duree, montant, tauxInteret }) => (
                    <Card
                        key={id}
                        provider={provider}
                        montant={montant}
                        tauxInteret={tauxInteret}
                        isRecommended={id === recommended.id}
                        duree={duree}
                    />
                ))}
            </div>
        </section>
    );
};

export default OffersList;
