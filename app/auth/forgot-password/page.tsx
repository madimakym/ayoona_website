"use client";
import { useState } from "react";
import { Button, Alert, Link } from "@heroui/react";
import { useRouter } from "next/navigation";
import { forgotPassword } from "@lib/api/auth-api";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import FormInput from "@/shared/components/form/FormInput";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    setIsLoading(true);

    try {
      const result = await forgotPassword(email);

      if (result.success) {
        setSuccess(true);
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-6 mt-20">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-100 mb-4">
              <CheckCircleIcon className="h-10 w-10 text-success-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Email envoyé !
            </h2>
            <p className="text-gray-600 mb-6">
              Si un compte existe avec l&apos;adresse <strong>{email}</strong>, vous recevrez un email avec les instructions pour réinitialiser votre mot de passe.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              L&apos;email peut prendre quelques minutes à arriver. Pensez à vérifier vos spams si vous ne le trouvez pas.
            </p>
            <Button
              color="primary"
              onPress={() => router.push("/auth/login")}
              className="w-full h-12 text-base font-semibold"
            >
              Retour à la connexion
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-6 mt-20">
        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900">
            Mot de passe oublié ?
          </h1>
          <p className="text-gray-600 mt-2">
            Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
          </p>
        </div>

        {error && (
          <Alert color="danger" className="mb-6">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="mt-12">
          <FormInput
            type="email"
            name="email"
            label="Adresse e-mail"
            placeholder="votre.email@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4"
            isRequired
          />

          <Button
            type="submit"
            color="primary"
            isLoading={isLoading}
            className="w-full h-12 text-base font-semibold"
          >
            Envoyer le lien de réinitialisation
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Vous vous souvenez de votre mot de passe ?{" "}
            <Link
              href="/auth/login"
              className="font-medium text-primary"
            >
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
