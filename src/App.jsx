import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

function BudgetTab() {
  const [items, setItems] = useState([]);
  const [type, setType] = useState("income");
  const [desc, setDesc] = useState("");
  const [amount, setAmount] = useState("");
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("budgetItems");
    if (saved) {
      const parsed = JSON.parse(saved);
      setItems(parsed);
      calculateTotal(parsed);
    }
  }, []);

  const calculateTotal = (list) => {
    const sum = list.reduce((acc, item) => {
      return item.type === "income" ? acc + parseFloat(item.amount) : acc - parseFloat(item.amount);
    }, 0);
    setTotal(sum);
  };

  const handleAdd = () => {
    if (!desc || !amount) return;
    const newItem = { type, desc, amount };
    const updated = [...items, newItem];
    setItems(updated);
    localStorage.setItem("budgetItems", JSON.stringify(updated));
    calculateTotal(updated);
    setDesc("");
    setAmount("");
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <select value={type} onChange={(e) => setType(e.target.value)} className="border rounded px-2 py-1">
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <Input placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />
        <Input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <Button onClick={handleAdd}>Add</Button>
      </div>
      <div className="font-bold text-lg">Balance: ₱{total.toFixed(2)}</div>
      <ul className="space-y-1">
        {items.map((item, idx) => (
          <li key={idx} className="flex justify-between px-2 py-1 bg-white rounded shadow">
            <span>{item.desc}</span>
            <span className={item.type === "income" ? "text-green-600" : "text-red-500"}>
              {item.type === "income" ? "+" : "-"}₱{parseFloat(item.amount).toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">🌸 Adulting Dashboard 🌸</h1>
      <Tabs defaultValue="budget">
        <TabsList>
          <TabsTrigger value="budget">Budget</TabsTrigger>
          <TabsTrigger value="bills" disabled>Bills</TabsTrigger>
          <TabsTrigger value="docs" disabled>Documents</TabsTrigger>
          <TabsTrigger value="chores" disabled>Chores</TabsTrigger>
          <TabsTrigger value="goals" disabled>Goals</TabsTrigger>
        </TabsList>
        <TabsContent value="budget">
          <Card>
            <CardContent className="p-4">
              <BudgetTab />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
}
