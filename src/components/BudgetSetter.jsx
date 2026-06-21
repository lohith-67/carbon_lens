export default function BudgetSetter({ budget, onBudgetChange }) {
  return (
    <label className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <span className="text-sm font-semibold text-muted">Daily budget</span>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min="1"
          step="0.5"
          className="field w-28 py-2"
          value={budget}
          onChange={(event) => onBudgetChange(Number(event.target.value) || 11)}
        />
        <span className="text-sm text-muted">kg CO₂</span>
      </div>
    </label>
  );
}
