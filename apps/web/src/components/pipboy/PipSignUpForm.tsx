"use client";

import { useForm } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { playPipSound } from "@/lib/pipboy-sounds";

import PipButton from "./PipButton";
import PipCheckbox from "./PipCheckbox";

interface PipSignUpFormProps {
  onSwitchToSignIn: () => void;
}

function PasswordStrength({ password }: { password: string }) {
  const strength = calculateStrength(password);
  const level = getStrengthLevel(strength);

  return (
    <div className="space-y-1">
      <div className="font-mono text-xs text-pip-green-dim">PASSWORD STRENGTH:</div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((bar) => (
          <div
            key={bar}
            className={`h-4 w-4 border border-pip-green/30 ${
              bar <= strength
                ? level.color + " shadow-[0_0_4px_rgba(24,255,98,0.2)]"
                : "bg-transparent"
            }`}
          >
            ▓
          </div>
        ))}
      </div>
      <div className={`font-mono text-xs ${level.color}`}>
        [{level.label}]
      </div>
      {strength > 0 && strength < 5 && (
        <div className="font-mono text-[10px] text-pip-green-dim">
          {getStrengthHint(strength)}
        </div>
      )}
    </div>
  );
}

function calculateStrength(password: string): number {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return Math.min(score, 5);
}

function getStrengthLevel(strength: number): { label: string; color: string } {
  if (strength <= 1) return { label: "VERY WEAK", color: "text-pip-red" };
  if (strength === 2) return { label: "WEAK", color: "text-pip-red/80" };
  if (strength === 3) return { label: "MODERATE", color: "text-pip-amber" };
  if (strength === 4) return { label: "STRONG", color: "text-pip-green" };
  return { label: "VERY STRONG", color: "text-pip-green" };
}

function getStrengthHint(strength: number): string {
  const hints = [
    "ADD MORE CHARACTERS",
    "ADD UPPERCASE LETTERS",
    "ADD LOWERCASE LETTERS",
    "ADD NUMBERS",
    "ADD SPECIAL CHARACTERS",
  ];
  return hints[strength - 1] || "";
}

export default function PipSignUpForm({ onSwitchToSignIn }: PipSignUpFormProps) {
  const router = useRouter();
  const { isPending } = authClient.useSession();
  const [password, setPassword] = useState("");

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      remember: false,
    },
    onSubmit: async ({ value }) => {
      if (value.password !== value.confirmPassword) {
        toast.error("PASSWORDS DO NOT MATCH");
        playPipSound("error");
        return;
      }

      await authClient.signUp.email(
        {
          email: value.email,
          password: value.password,
          name: value.name,
        },
        {
          onSuccess: () => {
            router.push("/stat");
            toast.success("IDENTITY CREATED SUCCESSFULLY");
            playPipSound("confirm");
          },
          onError: (error) => {
            toast.error(error.error.message || "IDENTITY CREATION FAILED");
            playPipSound("error");
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        name: z.string().min(2, "NAME MUST BE AT LEAST 2 CHARACTERS"),
        email: z.string().email("INVALID EMAIL FORMAT"),
        password: z.string().min(8, "PASSWORD MUST BE AT LEAST 8 CHARACTERS"),
        confirmPassword: z.string(),
        remember: z.boolean(),
      }),
    },
  });

  if (isPending) {
    return (
      <div className="flex min-h-[600px] items-center justify-center font-mono text-xs text-pip-green">
        <div className="space-y-2">
          <div className="animate-pulse">CREATING IDENTITY...</div>
          <div className="text-pip-green-dim">PLEASE WAIT</div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="space-y-5"
      >
        <div className="space-y-2">
          <label className="block font-mono text-xs font-bold uppercase tracking-widest text-pip-green-dim">
            &gt; VAULT DWELLER NAME
          </label>
          <form.Field name="name">
            {(field) => (
              <div>
                <input
                  type="text"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="w-full bg-transparent border border-pip-green/30 px-3 py-2 font-mono text-xs text-pip-green placeholder:text-pip-green-dim/50 focus:border-pip-green focus:outline-none focus:shadow-[0_0_8px_rgba(24,255,98,0.3)]"
                  placeholder="ENTER YOUR NAME..."
                  autoComplete="name"
                />
                {field.state.meta.errors.length > 0 && (
                  <p className="mt-1 font-mono text-xs text-pip-red">
                    &gt; ERROR: {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-xs font-bold uppercase tracking-widest text-pip-green-dim">
            &gt; IDENTIFIER
          </label>
          <form.Field name="email">
            {(field) => (
              <div>
                <input
                  type="email"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="w-full bg-transparent border border-pip-green/30 px-3 py-2 font-mono text-xs text-pip-green placeholder:text-pip-green-dim/50 focus:border-pip-green focus:outline-none focus:shadow-[0_0_8px_rgba(24,255,98,0.3)]"
                  placeholder="ENTER EMAIL ADDRESS..."
                  autoComplete="email"
                />
                {field.state.meta.errors.length > 0 && (
                  <p className="mt-1 font-mono text-xs text-pip-red">
                    &gt; ERROR: {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-xs font-bold uppercase tracking-widest text-pip-green-dim">
            &gt; ACCESS CODE
          </label>
          <form.Field name="password">
            {(field) => (
              <div>
                <input
                  type="password"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => {
                    field.handleChange(e.target.value);
                    setPassword(e.target.value);
                  }}
                  className="w-full bg-transparent border border-pip-green/30 px-3 py-2 font-mono text-xs text-pip-green placeholder:text-pip-green-dim/50 focus:border-pip-green focus:outline-none focus:shadow-[0_0_8px_rgba(24,255,98,0.3)]"
                  placeholder="ENTER PASSWORD..."
                  autoComplete="new-password"
                />
                {field.state.meta.errors.length > 0 && (
                  <p className="mt-1 font-mono text-xs text-pip-red">
                    &gt; ERROR: {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>
          {password && <PasswordStrength password={password} />}
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-xs font-bold uppercase tracking-widest text-pip-green-dim">
            &gt; CONFIRM ACCESS CODE
          </label>
          <form.Field name="confirmPassword">
            {(field) => (
              <div>
                <input
                  type="password"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="w-full bg-transparent border border-pip-green/30 px-3 py-2 font-mono text-xs text-pip-green placeholder:text-pip-green-dim/50 focus:border-pip-green focus:outline-none focus:shadow-[0_0_8px_rgba(24,255,98,0.3)]"
                  placeholder="RE-ENTER PASSWORD..."
                  autoComplete="new-password"
                />
                {field.state.meta.errors.length > 0 && (
                  <p className="mt-1 font-mono text-xs text-pip-red">
                    &gt; ERROR: {field.state.meta.errors[0]?.message}
                  </p>
                )}
              </div>
            )}
          </form.Field>
        </div>

        <form.Field name="remember">
          {(field) => (
            <PipCheckbox
              id={field.name}
              name={field.name}
              checked={field.state.value}
              onCheckedChange={field.handleChange}
              label="[x] PERSIST SESSION"
            />
          )}
        </form.Field>

        <form.Subscribe>
          {(state) => (
            <PipButton
              type="submit"
              className="w-full"
              disabled={!state.canSubmit || state.isSubmitting}
            >
              {state.isSubmitting ? "CREATING IDENTITY..." : "CREATE IDENTITY"}
            </PipButton>
          )}
        </form.Subscribe>

        <div className="pt-4 text-center">
          <div className="mb-2 font-mono text-xs text-pip-green-dim">
            ALREADY HAVE A VAULT IDENTITY?
          </div>
          <PipButton
            variant="outline"
            onClick={() => {
              onSwitchToSignIn();
              playPipSound("tab");
            }}
          >
            AUTHENTICATE
          </PipButton>
        </div>
      </form>
    </div>
  );
}