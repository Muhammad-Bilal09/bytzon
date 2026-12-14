"use client";

import { useState } from "react";

export default function SecuritySettings() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const passwordFields: {
    id: string;
    label: string;
    value: string;
    setValue: (value: string) => void;
  }[] = [
    { id: "current-password", label: "Current password", value: currentPassword, setValue: setCurrentPassword },
    { id: "new-password", label: "New password", value: newPassword, setValue: setNewPassword },
    { id: "confirm-password", label: "Confirm new password", value: confirmPassword, setValue: setConfirmPassword },
  ];

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to change password.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSuccess("Password changed. Your current session has been refreshed.");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to change password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-2xl rounded-2xl bg-white p-5 shadow-sm sm:p-8">
      <h2 className="text-xl font-bold text-gray-900">Change admin password</h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        Use a unique password with at least 12 characters, including uppercase and lowercase letters, a number, and a symbol.
      </p>
      {error && <p role="alert" className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {success && <p role="status" className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">{success}</p>}
      <form onSubmit={submit} className="mt-6 space-y-5">
        {passwordFields.map(({ id, label, value, setValue }) => (
          <div key={id}>
            <label htmlFor={id} className="mb-2 block text-sm font-semibold text-gray-800">{label}</label>
            <input
              id={id}
              type="password"
              autoComplete={id === "current-password" ? "current-password" : "new-password"}
              value={value}
              onChange={(event) => setValue(event.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 p-3"
            />
          </div>
        ))}
        <button type="submit" disabled={saving} className="btn-primary disabled:cursor-not-allowed disabled:opacity-60">
          {saving ? "Updating…" : "Change password"}
        </button>
      </form>
    </section>
  );
}
