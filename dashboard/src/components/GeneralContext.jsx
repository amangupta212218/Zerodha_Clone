import React, { useState } from "react";

import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow"; // 👈 NEW IMPORT

const GeneralContext = React.createContext({
  openBuyWindow: () => {},
  closeBuyWindow: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [windowType, setWindowType] = useState(""); // 👈 NEW STATE

  // 👇 UPDATED FUNCTION
  const handleOpenBuyWindow = (uid, type) => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
    setWindowType(type); // BUY or SELL
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
    setWindowType(""); // reset
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
      }}
    >
      {props.children}

      {/*  CONDITIONAL RENDERING */}
      {isBuyWindowOpen && windowType === "BUY" && (
        <BuyActionWindow uid={selectedStockUID} />
      )}

      {isBuyWindowOpen && windowType === "SELL" && (
        <SellActionWindow uid={selectedStockUID} />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;