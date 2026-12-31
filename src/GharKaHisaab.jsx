import React, { useState, useEffect } from "react";
import { Wallet, PlusCircle, Trash2, Lock, Unlock } from "lucide-react";

const STORAGE_KEY = "ghar_ka_hisaab_v1";

export default function GharKaHisaab() {
  const [pin, setPin] = useState("1234");
  const [enteredPin, setEnteredPin] = useState("");
  const [locked, setLocked] = useState(false);
  const [dark, setDark] = useState(true);

  const [entries, setEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [type, setType] = useState("expense");
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Groceries");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {}
  }, [entries]);

  const totalIncome = entries
    .filter((e) => e.type === "income")
    .reduce((s, e) => s + Number(e.amount || 0), 0);

  const totalExpense = entries
    .filter((e) => e.type === "expense")
    .reduce((s, e) => s + Number(e.amount || 0), 0);

  const balance = totalIncome - totalExpense;

  const addEntry = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;
    setEntries([
      {
        id: Date.now(),
        type,
        title: title.trim(),
        amount: Number(amount),
        category,
        date: new Date().toLocaleString("hi-IN"),
      },
      ...entries,
    ]);
    setTitle("");
    setAmount("");
  };

  const deleteEntry = (id) => {
    setEntries(entries.filter((e) => e.id !== id));
  };

  if (locked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6">
        <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-lg font-bold">
            <Lock className="w-5 h-5 text-emerald-400" />
            GHAR KA HISAAB — PIN Lock
          </div>
          <input
            type="password"
            inputMode="numeric"
            maxLength={6}
            value={enteredPin}
            onChange={(e) => setEnteredPin(e.target.value)}
            placeholder="PIN daalo (default: 1234)"
            className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 outline-none"
          />
          <button
            onClick={() => {
              if (enteredPin === pin) {
                setLocked(false);
                setEnteredPin("");
              }
            }}
            className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold"
          >
            Unlock Karo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={dark ? "min-h-screen bg-slate-950 text-slate-100 p-4" : "min-h-screen bg-slate-100 text-slate-900 p-4"}>
      <div className="max-w-xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wallet className="w-6 h-6 text-emerald-400" />
            <h1 className="text-xl font-bold">GHAR KA HISAAB</h1>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setDark(!dark)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-sm"
            >
              {dark ? "Light" : "Dark"}
            </button>
            <button
              onClick={() => setLocked(true)}
              className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-sm flex items-center gap-1"
            >
              <Unlock className="w-4 h-4" /> Lock
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 rounded-xl bg-slate-900 text-white border border-slate-800">
            <div className="text-xs text-slate-400">Balance</div>
            <div className="text-lg font-bold text-emerald-400">₹{balance}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 text-white border border-slate-800">
            <div className="text-xs text-slate-400">Aamdani</div>
            <div className="text-lg font-bold text-sky-400">₹{totalIncome}</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-900 text-white border border-slate-800">
            <div className="text-xs text-slate-400">Kharch</div>
            <div className="text-lg font-bold text-rose-400">₹{totalExpense}</div>
          </div>
        </div>

        <form onSubmit={addEntry} className="p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700"
            >
              <option value="expense">Kharch (Expense)</option>
              <option value="income">Aamdani (Income)</option>
            </select>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700"
            >
              <option value="Groceries">Groceries</option>
              <option value="Household">Household</option>
              <option value="Electricity">Electricity</option>
              <option value="Medical">Medical</option>
              <option value="Education">Education</option>
              <option value="Transportation">Transportation</option>
              <option value="Recharge">Recharge</option>
              <option value="Personal">Personal</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Kiska hisaab hai? (e.g. Ration, Salary)"
            className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700"
          />

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount ₹"
            className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-semibold flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-5 h-5" /> Entry Save Karo
          </button>
        </form>

        <div className="space-y-2">
          {entries.map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-xl bg-slate-900 text-white border border-slate-800 flex items-center justify-between"
            >
              <div>
                <div className="font-semibold">{item.title}</div>
                <div className="text-xs text-slate-400">
                  {item.category} • {item.date}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={item.type === "income" ? "text-emerald-400 font-bold" : "text-rose-400 font-bold"}>
                  {item.type === "income" ? "+" : "-"}₹{item.amount}
                </span>
                <button onClick={() => deleteEntry(item.id)} className="text-slate-400 hover:text-rose-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
