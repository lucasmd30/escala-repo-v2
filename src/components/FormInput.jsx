export default function FormInput({ id, label, value, type, size, onChange }) {
  return (
    <div className={size === 'full' ? 'flex flex-col gap-1 sm:col-span-2' : 'flex flex-col gap-1'}>
      <label htmlFor={id} className="font-bold">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        className="border border-neutral-300 bg-white p-2"
      />
    </div>
  )
}
