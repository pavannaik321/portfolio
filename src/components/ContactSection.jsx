export default function ContactSection() {
  return (
    <section className="mt-32 max-w-4xl">
      {/* TITLE */}
      <div>
        <h2 className="text-[72px] font-extrabold leading-none tracking-tight">
          LET&apos;S WORK
        </h2>
        <h3 className="text-[72px] font-extrabold leading-none tracking-tight text-white/20">
          TOGETHER
        </h3>
      </div>

      {/* FORM */}
      <form className="mt-16 space-y-10">
        {/* NAME + EMAIL */}
        <div className="grid grid-cols-2 gap-8">
          <Field label="Name">
            <Input placeholder="Your Name" />
          </Field>

          <Field label="Email">
            <Input placeholder="Your@email.com" />
          </Field>
        </div>

        {/* BUDGET */}
        <Field label="Budget">
          <Select />
        </Field>

        {/* MESSAGE */}
        <Field label="Message">
          <Textarea placeholder="Message" />
        </Field>

        {/* SUBMIT */}
        <button
          type="submit"
          className="w-full h-[56px] rounded-xl bg-[#F07C4A] text-white text-lg font-semibold
          hover:brightness-110 transition active:scale-[0.99]"
        >
          Submit
        </button>
      </form>
    </section>
  );
}

/* ---------------- FIELD WRAPPER ---------------- */

function Field({ label, children }) {
  return (
    <div>
      <label className="block mb-2 text-sm text-white/50">{label}</label>
      {children}
    </div>
  );
}

/* ---------------- INPUT ---------------- */

function Input({ placeholder }) {
  return <input placeholder={placeholder} className="input-base" />;
}

/* ---------------- TEXTAREA ---------------- */

function Textarea({ placeholder }) {
  return (
    <textarea
      placeholder={placeholder}
      rows={4}
      className="input-base resize-none"
    />
  );
}

/* ---------------- SELECT ---------------- */

function Select() {
  return (
    <div className="relative">
      <select className="input-base appearance-none">
        <option>Select...</option>
        <option>$500 – $1,000</option>
        <option>$1,000 – $3,000</option>
        <option>$3,000 – $5,000</option>
        <option>$5,000+</option>
      </select>

      {/* Chevron */}
      <svg
        className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="white"
        strokeOpacity="0.5"
        strokeWidth="2"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
