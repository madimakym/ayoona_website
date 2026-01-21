"use client";
import { useState } from "react";
import { Button, Alert, Link } from "@heroui/react";
import { useRouter } from "next/navigation";
import { resendActivationEmail } from "@lib/api/auth-api";
import FormInput from "@/shared/components/form/FormInput";
import {
  CheckCircleIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

export default function ResendActivationPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation basique de l'email
    if (!email || !email.includes("@")) {
      setError("Veuillez entrer une adresse email valide");
      return;
    }

    setIsLoading(true);

    try {
      const result = await resendActivationEmail(email);

      if (result.success) {
        setSuccess(true);
        setSuccessMessage(result.message);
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
        <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-8 mt-20">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-100 mb-4">
              <CheckCircleIcon className="h-10 w-10 text-success-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Email envoyé !
            </h2>
            <Alert color="success" className="mb-6 text-left">
              {successMessage}
            </Alert>
            <p className="text-gray-600 mb-6">
              Si votre compte existe et n'est pas encore activé, vous recevrez un nouvel email d'activation dans quelques instants.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Pensez à vérifier votre dossier de spam ou courrier indésirable.
            </p>
            <div className="space-y-3">
              <Button
                color="primary"
                onPress={() => router.push("/auth/login")}
                className="w-full h-12 text-base font-semibold"
              >
                Aller à la connexion
              </Button>
              <Button
                color="default"
                variant="bordered"
                onPress={() => setSuccess(false)}
                className="w-full h-12 text-base font-semibold"
              >
                Renvoyer à une autre adresse
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-8 mt-20">
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 mb-4">
            <EnvelopeIcon className="h-10 w-10 text-primary-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Renvoyer l'email d'activation
          </h1>
          <p className="text-gray-600 mt-2">
            Entrez votre adresse email pour recevoir un nouveau lien d'activation.
          </p>
        </div>

        {error && (
          <Alert color="danger" className="mb-6">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <FormInput
              label="Adresse email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="exemple@email.com"
              isRequired
              autoComplete="email"
            />
          </div>

          <Button
            type="submit"
            color="primary"
            isLoading={isLoading}
            isDisabled={!email || isLoading}
            className="w-full h-12 text-base font-semibold"
          >
            Renvoyer l'email
          </Button>
        </form>

        <div className="mt-6">
          <Alert color="default" className="text-sm">
            <p className="text-gray-600">
              <strong>Note :</strong> Le lien d'activation est valide pendant 24 heures. Si vous ne recevez pas l'email, vérifiez votre dossier spam.
            </p>
          </Alert>
        </div>

        <div className="mt-6 text-center space-y-3">
          <p className="text-sm text-gray-600">
            Votre compte est déjà activé ?{" "}
            <Link
              href="/auth/login"
              className="font-medium text-primary"
            >
              Se connecter
            </Link>
          </p>
          <p className="text-sm text-gray-600">
            Pas encore de compte ?{" "}
            <Link
              href="/auth/register"
              className="font-medium text-primary"
            >
              S'inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
