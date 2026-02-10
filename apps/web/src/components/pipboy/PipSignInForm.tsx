"use client";

import { useForm } from "@tanstack/react-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import z from "zod";

import { authClient } from "@/lib/auth-client";
import { playPipSound } from "@/lib/pipboy-sounds";

import PipButton from "./PipButton";
import PipCheckbox from "./PipCheckbox";

interface PipSignInFormProps {
  onSwitchToSignUp: () => void;
}

export default function PipSignInForm({ onSwitchToSignUp }: PipSignInFormProps) {
  const router = useRouter();
  const { isPending } = authClient.useSession();

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
    onSubmit: async ({ value }) => {
      await authClient.signIn.email(
        {
          email: value.email,
          password: value.password,
          rememberMe: value.remember,
        },
        {
          onSuccess: () => {
            router.push("/stat");
            toast.success("AUTHENTICATION SUCCESSFUL");
            playPipSound("confirm");
          },
          onError: (error) => {
            toast.error(error.error.message || "ACCESS DENIED");
            playPipSound("error");
          },
        },
      );
    },
    validators: {
      onSubmit: z.object({
        email: z.string().email("INVALID EMAIL FORMAT"),
        password: z.string().min(8, "PASSWORD MUST BE AT LEAST 8 CHARACTERS"),
        remember: z.boolean(),
      }),
    },
  });

  if (isPending) {
    return (
      <div className="flex min-h-[600px] items-center justify-center font-mono text-xs text-pip-green">
        <div className="space-y-2">
          <div className="animate-pulse">AUTHENTICATING...</div>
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
        className="space-y-6"
      >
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
                  onChange={(e) => field.handleChange(e.target.value)}
                  className="w-full bg-transparent border border-pip-green/30 px-3 py-2 font-mono text-xs text-pip-green placeholder:text-pip-green-dim/50 focus:border-pip-green focus:outline-none focus:shadow-[0_0_8px_rgba(24,255,98,0.3)]"
                  placeholder="ENTER PASSWORD..."
                  autoComplete="current-password"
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
              {state.isSubmitting ? "AUTHENTICATING..." : "AUTHENTICATE"}
            </PipButton>
          )}
        </form.Subscribe>

        <div className="pt-2 text-center">
          <a
            href="/forgot-password"
            className="font-mono text-xs text-pip-green-dim hover:text-pip-green hover:underline"
            onClick={() => playPipSound("click")}
          >
            &gt; FORGOT ACCESS CODE?
          </a>
        </div>

        <div className="pt-4 text-center">
          <div className="mb-2 font-mono text-xs text-pip-green-dim">
            NO VAULT IDENTITY?
          </div>
          <PipButton
            variant="outline"
            onClick={() => {
              onSwitchToSignUp();
              playPipSound("tab");
            }}
          >
            CREATE NEW IDENTITY
          </PipButton>
        </div>
      </form>
    </div>
  );
}