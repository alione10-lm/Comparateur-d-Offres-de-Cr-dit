import React from "react";
import { calculCredit } from "../utils/calculCredit";

const Card = ({ provider, montant, tauxInteret, isRecommended, duree }) => {
    const { mensualite, coutTotal } = calculCredit(montant, tauxInteret, duree);
    return (
        <div
            tabIndex={0}
            className={`bg-card p-4 h-44 card cursor-pointer z-20 rounded-lg relative ${isRecommended ? "ring ring-primary ring-offset-2 " : ""}`}
        >
            {isRecommended ? (
                <span className="text-white z-20 text-xs px-1 rounded-sm bg-primary/90 absolute -top-2 left-2">
                    recommended
                </span>
            ) : null}
            <h3 className="text-base text-card-foreground ">{provider}</h3>
            <p className="text-2xl font-bold ">Montant: {montant}</p>
            <p className="text-base font-bold">
                Taux d'intérêt: {tauxInteret}%
            </p>

            <dialog className="detail h-full rounded-lg  backdrop-blur-sm absolute bottom-0 p-3 left-0 right-0 w-full">
                <div className="z-10 p-4 rounded-lg space-y-2">
                    <h4 className="font-bold text-lg">Détails du crédit</h4>

                    <p>
                        <span className="font-semibold">Durée :</span>
                        <span className="bg-primary/50  px-1 text-foreground rounded-lg">
                            {duree}
                            ans
                        </span>
                    </p>

                    <p>
                        <span className="font-semibold">Mensualité :</span>
                        <span className="bg-primary/50  px-1 text-foreground rounded-lg">
                            {mensualite} DH
                        </span>
                    </p>

                    <p>
                        <span className="font-semibold">Coût total :</span>
                        <span className="bg-primary/50  px-1 text-foreground rounded-lg">
                            {coutTotal} DH
                        </span>
                    </p>
                </div>
            </dialog>
        </div>
    );
};

export default Card;
