import { useState } from "react";
import { Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import TextInput from "../components/TextInput";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <AuthLayout title="Reset Password">
      {sent ? (
        <p>Reset link sent (demo)</p>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-4">
          <TextInput label="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <button className="w-full bg-indigo-500 py-2 rounded-xl font-semibold">Send Reset Link</button>
        </form>
      )}
      <p className="text-sm mt-4"><Link to="/login" className="text-indigo-300">Back to Login</Link></p>
    </AuthLayout>
  );
}
