import React, { useState } from 'react';

const App = () => {
  // Input States
  const [amount, setAmount] = useState('');
  const [term, setTerm] = useState('');
  const [rate, setRate] = useState('');
  const [type, setType] = useState('repayment');
  
  // Output State
  const [results, setResults] = useState(null);

  const calculateResults = (e) => {
    e.preventDefault();
    
    const principal = parseFloat(amount);
    const monthlyRate = (parseFloat(rate) / 100) / 12;
    const numberOfPayments = parseFloat(term) * 12;

    let monthly;
    if (type === 'repayment') {
      monthly = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    } else {
      monthly = principal * monthlyRate;
    }

    const totalRepayment = monthly * numberOfPayments;

    setResults({
      monthly: monthly.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      total: totalRepayment.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    });
  };

  const resetForm = () => {
    setAmount('');
    setTerm('');
    setRate('');
    setType('repayment');
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-[#e3f4fc] flex items-center justify-center p-4 font-sans">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col md:flex-row overflow-hidden">
        
        {/* LEFT SIDE: INPUT FORM */}
        <div className="p-8 md:w-1/2">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-xl font-bold text-slate-900">Mortgage Calculator</h1>
            <button 
              onClick={resetForm}
              className="text-slate-500 underline text-sm hover:text-slate-800"
            >
              Clear All
            </button>
          </div>

          <form onSubmit={calculateResults} className="space-y-6">
            <div className="space-y-2">
              <label className="text-slate-600 text-sm font-medium">Mortgage Amount</label>
              <div className="flex border-2 border-slate-300 rounded-md overflow-hidden focus-within:border-[#d8db2f]">
                <span className="bg-[#e3f4fc] px-4 py-2 text-slate-700 font-bold">£</span>
                <input 
                  type="number" required value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full px-3 outline-none font-bold text-slate-900" 
                />
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 space-y-2">
                <label className="text-slate-600 text-sm font-medium">Mortgage Term</label>
                <div className="flex border-2 border-slate-300 rounded-md overflow-hidden focus-within:border-[#d8db2f]">
                  <input 
                    type="number" required value={term}
                    onChange={(e) => setTerm(e.target.value)}
                    className="w-full px-3 outline-none font-bold" 
                  />
                  <span className="bg-[#e3f4fc] px-3 py-2 text-slate-700 font-bold text-sm">years</span>
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <label className="text-slate-600 text-sm font-medium">Interest Rate</label>
                <div className="flex border-2 border-slate-300 rounded-md overflow-hidden focus-within:border-[#d8db2f]">
                  <input 
                    type="number" step="0.01" required value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-full px-3 outline-none font-bold" 
                  />
                  <span className="bg-[#e3f4fc] px-4 py-2 text-slate-700 font-bold">%</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-slate-600 text-sm font-medium">Mortgage Type</label>
              <div 
                onClick={() => setType('repayment')}
                className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${type === 'repayment' ? 'bg-[#f9fae0] border-[#d8db2f]' : 'border-slate-300'}`}
              >
                <input type="radio" checked={type === 'repayment'} readOnly className="w-4 h-4 accent-[#d8db2f]" />
                <span className="ml-4 font-bold text-slate-900">Repayment</span>
              </div>

              <div 
                onClick={() => setType('interest-only')}
                className={`flex items-center p-3 border-2 rounded-lg cursor-pointer transition-all ${type === 'interest-only' ? 'bg-[#f9fae0] border-[#d8db2f]' : 'border-slate-300'}`}
              >
                <input type="radio" checked={type === 'interest-only'} readOnly className="w-4 h-4 accent-[#d8db2f]" />
                <span className="ml-4 font-bold text-slate-900">Interest Only</span>
              </div>
            </div>

            <button 
              type="submit"
              className="bg-[#d8db2f] hover:bg-[#c2c52a] text-[#133040] font-extrabold py-4 px-10 rounded-full transition-all w-full md:w-auto uppercase tracking-wide text-sm"
            >
              Calculate Repayments
            </button>
          </form>
        </div>

        {/* RIGHT SIDE: RESULTS */}
        <div className="bg-[#133040] p-8 md:w-1/2 md:rounded-bl-[80px] flex flex-col items-center justify-center text-center">
          {!results ? (
            <div className="space-y-4">
              <h2 className="text-white text-2xl font-bold">Results shown here</h2>
              <p className="text-slate-400 max-w-xs mx-auto text-sm leading-relaxed">
                Complete the form and click "calculate repayments" to see what your monthly repayments would be.
              </p>
            </div>
          ) : (
            <div className="text-left w-full">
              <h2 className="text-white text-2xl font-bold mb-4">Your results</h2>
              <p className="text-slate-400 text-sm mb-8">
                Your results are shown below based on the information you provided.
              </p>
              
              <div className="bg-[#0e2431] border-t-4 border-[#d8db2f] p-8 rounded-xl">
                <p className="text-slate-400 text-sm mb-2">Your monthly repayments</p>
                <h3 className="text-[#d8db2f] text-5xl font-bold mb-8">£{results.monthly}</h3>
                <div className="border-t border-slate-700 pt-8">
                  <p className="text-slate-400 text-sm mb-2">Total you'll repay over the term</p>
                  <p className="text-white text-2xl font-bold">£{results.total}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;