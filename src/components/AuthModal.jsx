import { useState } from "react";
import { X } from "lucide-react";

export default function AuthModal({ open, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!email) err.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) err.email = "Enter a valid email";
    if (!password) err.password = "Password is required";
    else if (password.length < 6) err.password = "At least 6 characters";
    setErrors(err);
    setSuccess(Object.keys(err).length === 0);
  };

  const input = "w-full rounded-xl border px-4 py-3 outline-none focus:border-amber-400";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
      <form
        onSubmit={submit}
        noValidate
        className="animate-pop relative w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-2xl"
      >
        <button type="button" onClick={onClose} className="absolute right-5 top-5"><X /></button>
        <h2 className="font-['Playfair_Display'] text-2xl font-semibold">Welcome back</h2>

        <div>
          <input type="email" placeholder="Email" value={email}
            onChange={(e) => setEmail(e.target.value)} className={input} />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
        </div>

        <div>
          <input type="password" placeholder="Password" value={password}
            onChange={(e) => setPassword(e.target.value)} className={input} />
          {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
        </div>

        {success && <p className="text-sm text-green-600">Looks good! (no backend yet)</p>}

        <button className="w-full rounded-full bg-amber-400 py-3 font-semibold hover:bg-amber-500">
          Sign in
        </button>
      </form>
    </div>
  );
}