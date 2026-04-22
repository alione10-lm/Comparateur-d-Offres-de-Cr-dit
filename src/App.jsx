import React from "react";
import OffersList from "./components/OffersList";

const App = () => {
    return (
        <div className="w-full  min-h-screen bg-background ">
            <h1 className="text-3xl mb-3 font-bold text-center text-primary">
                Credit Compare
            </h1>
            <h4 className="text-base text-center text-foreground">
                Find the best credit offer for you
            </h4>
            <OffersList />
        </div>
    );
};

export default App;
