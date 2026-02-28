export default function DatePicker({ selected, setSelected }) {
  return (
    <input
      type="date"
      value={selected.toISOString().split("T")[0]}
      onChange={(e) => setSelected(new Date(e.target.value))}
      placeholder="Select Date"
    />
  );
}
