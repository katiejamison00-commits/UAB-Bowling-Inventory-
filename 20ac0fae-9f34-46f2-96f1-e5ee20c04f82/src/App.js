import React, { useState, useEffect } from "react";
import InventoryItem from "./components/InventoryItem";
import EditInventoryForm from "./components/EditInventoryForm";
import AddInventoryForm from "./components/AddInventoryForm";
import TransactionItem from "./components/TransactionItem";
import EditTransactionForm from "./components/EditTransactionForm";
import AddTransactionForm from "./components/AddTransactionForm";

export default function App() {
  // Load inventory from localStorage (or start with empty array)
  const [inventory, setInventory] = useState(() => {
    const saved = localStorage.getItem("inventory");
    return saved ? JSON.parse(saved) : [];
  });

  // Load transactions from localStorage (or start with empty array)
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  // State for editing/adding
  const [editingItem, setEditingItem] = useState(null);
  const [addingItem, setAddingItem] = useState(false);
  const [editingTx, setEditingTx] = useState(null);
  const [addingTx, setAddingTx] = useState(false);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("inventory", JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  // Inventory functions
  const saveItem = (updatedItem) => {
    setInventory(
      inventory.map((i) => (i.id === updatedItem.id ? updatedItem : i))
    );
    setEditingItem(null);
  };

  const addItem = (newItem) => {
    setInventory([...inventory, { ...newItem, id: Date.now() }]);
    setAddingItem(false);
  };

  const deleteItem = (id) => {
    setInventory(inventory.filter((i) => i.id !== id));
  };

  // Transaction functions
  const saveTx = (updatedTx) => {
    setTransactions(
      transactions.map((t) => (t.id === updatedTx.id ? updatedTx : t))
    );
    setEditingTx(null);
  };

  const addTx = (newTx) => {
    setTransactions([...transactions, { ...newTx, id: Date.now() }]);
    setAddingTx(false);
  };

  const deleteTx = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Bowling Inventory</h1>

      {/* Inventory Section */}
      <h2 className="text-xl font-semibold mt-4 mb-2">Inventory</h2>
      {editingItem ? (
        <EditInventoryForm
          currentItem={editingItem}
          onSave={saveItem}
          onCancel={() => setEditingItem(null)}
        />
      ) : addingItem ? (
        <AddInventoryForm
          onAdd={addItem}
          onCancel={() => setAddingItem(false)}
        />
      ) : (
        <>
          <button
            onClick={() => setAddingItem(true)}
            className="bg-green-600 text-white px-3 py-1 mb-2 rounded"
          >
            + Add Item
          </button>
          {inventory.map((item) => (
            <InventoryItem
              key={item.id}
              item={item}
              onEdit={setEditingItem}
              onDelete={deleteItem}
            />
          ))}
        </>
      )}

      {/* Transactions Section */}
      <h2 className="text-xl font-semibold mt-6 mb-2">Transactions</h2>
      {editingTx ? (
        <EditTransactionForm
          currentTx={editingTx}
          onSave={saveTx}
          onCancel={() => setEditingTx(null)}
        />
      ) : addingTx ? (
        <AddTransactionForm onAdd={addTx} onCancel={() => setAddingTx(false)} />
      ) : (
        <>
          <button
            onClick={() => setAddingTx(true)}
            className="bg-blue-600 text-white px-3 py-1 mb-2 rounded"
          >
            + Add Transaction
          </button>
          {transactions.map((tx) => (
            <TransactionItem
              key={tx.id}
              tx={tx}
              onEdit={setEditingTx}
              onDelete={deleteTx}
            />
          ))}
        </>
      )}
    </div>
  );
}
