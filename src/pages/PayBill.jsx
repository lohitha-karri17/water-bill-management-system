import React, { useState } from "react";
import BillForm from "../components/BillForm";
import BillSummary from "../components/BillSummary";

const PayBill = () => {
  const [bill, setBill] = useState(null);

  return (
    <div className="min-h-[60vh] px-4">
      {!bill ? <BillForm onFetch={setBill} /> : <BillSummary bill={bill} />}
    </div>
  );
};

export default PayBill;
