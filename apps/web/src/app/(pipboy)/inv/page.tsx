"use client";

import { useState } from "react";

import PipButton from "@/components/pipboy/PipButton";
import { playPipSound } from "@/lib/pipboy-sounds";
import { useInventoryStore } from "@/stores/inventory";

export default function InvPage() {
  const { tasks, addTask, removeTask, toggleTask, clearCompleted } = useInventoryStore();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [weight, setWeight] = useState(1);
  const [value, setValue] = useState(10);

  const handleAdd = () => {
    if (!name.trim()) return;
    addTask({ name: name.trim(), description: description.trim(), weight, value });
    playPipSound("confirm");
    setName("");
    setDescription("");
    setWeight(1);
    setValue(10);
    setShowForm(false);
  };

  const pending = tasks.filter((t) => !t.completed);
  const completed = tasks.filter((t) => t.completed);
  const totalWeight = pending.reduce((s, t) => s + t.weight, 0);
  const totalValue = pending.reduce((s, t) => s + t.value, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-baseline justify-between">
        <h1 className="text-2xl font-bold tracking-wider text-pip-green">INVENTORY</h1>
        <span className="text-xs text-pip-green-dim">
          {pending.length} items | Wt {totalWeight.toFixed(1)} | Val {totalValue}
        </span>
      </div>

      {/* Action bar */}
      <div className="flex gap-2">
        <PipButton onClick={() => setShowForm(!showForm)}>
          {showForm ? "Cancel" : "+ Add Item"}
        </PipButton>
        {completed.length > 0 && (
          <PipButton variant="ghost" onClick={clearCompleted}>
            Clear Completed ({completed.length})
          </PipButton>
        )}
      </div>

      {/* Add form */}
      {showForm && (
        <div className="space-y-3 border border-pip-green/20 p-4">
          <input
            type="text"
            placeholder="Item name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
            className="w-full border border-pip-green/30 bg-transparent px-3 py-2 text-sm text-pip-green placeholder:text-pip-green-dim/50 focus:border-pip-green focus:outline-none"
          />
          <input
            type="text"
            placeholder="Description (optional)..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-pip-green/30 bg-transparent px-3 py-2 text-sm text-pip-green placeholder:text-pip-green-dim/50 focus:border-pip-green focus:outline-none"
          />
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-xs text-pip-green-dim">
              Weight (Priority)
              <input
                type="number"
                min={1}
                max={5}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-16 border border-pip-green/30 bg-transparent px-2 py-1 text-pip-green focus:border-pip-green focus:outline-none"
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-pip-green-dim">
              Value (Effort)
              <input
                type="number"
                min={1}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                className="w-16 border border-pip-green/30 bg-transparent px-2 py-1 text-pip-green focus:border-pip-green focus:outline-none"
              />
            </label>
          </div>
          <PipButton onClick={handleAdd} disabled={!name.trim()}>
            Confirm
          </PipButton>
        </div>
      )}

      {/* Task list */}
      <div className="border border-pip-green/20">
        {/* Table header */}
        <div className="flex border-b border-pip-green/20 bg-pip-green/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-pip-green-dim">
          <span className="w-8" />
          <span className="flex-1">Item</span>
          <span className="w-16 text-right">Wt</span>
          <span className="w-16 text-right">Val</span>
          <span className="w-12" />
        </div>

        {tasks.length === 0 && (
          <div className="px-4 py-6 text-center text-xs text-pip-green-dim">
            &gt; Inventory empty. Add items to begin.
          </div>
        )}

        {/* Active items first, then completed */}
        {[...pending, ...completed].map((task) => (
          <div
            key={task.id}
            className={`flex cursor-pointer items-center border-b border-pip-green/10 px-4 py-3 text-sm transition-colors hover:bg-pip-green/10 ${task.completed ? "opacity-50" : ""}`}
            onClick={() => {
              toggleTask(task.id);
              playPipSound("click");
            }}
          >
            <span className="w-8 text-pip-green">{task.completed ? "[x]" : "[ ]"}</span>
            <div className="flex-1">
              <span className={task.completed ? "line-through" : ""}>{task.name}</span>
              {task.description && (
                <p className="text-xs text-pip-green-dim">{task.description}</p>
              )}
            </div>
            <span className="w-16 text-right text-pip-green-dim">{task.weight.toFixed(1)}</span>
            <span className="w-16 text-right text-pip-green-dim">{task.value}</span>
            <button
              className="w-12 text-right text-pip-red/60 hover:text-pip-red"
              onClick={(e) => {
                e.stopPropagation();
                removeTask(task.id);
                playPipSound("error");
              }}
            >
              DEL
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
