"use client";
import { useState, useEffect, Suspense } from "react";
import { Button, Alert, Progress, Link } from "@heroui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { activateAccount } from "@lib/api/auth-api";
import {
  CheckCircleIcon,
  XCircleIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

function ActivateAccountContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [message, setMessage] = useState("");
  const [isActivating, setIsActivating] = useState(false);

  useEffect(() => {
    const tokenParam = searchParams.get("token");
    if (!tokenParam) {
      setStatus("error");
      setMessage("Token d'activation manquant ou invalide");
    } else {
      setToken(tokenParam);
      activateUserAccount(tokenParam);
    }
  }, [searchParams]);

  const activateUserAccount = async (activationToken: string) => {
    setIsActivating(true);
    try {
      const result = await activateAccount(activationToken);

      if (result.success) {
        setStatus("success");
        setMessage(result.message);

        // Rediriger vers la page de connexion après 5 secondes
        setTimeout(() => {
          router.push("/auth/login?activated=true");
        }, 5000);
      } else {
        setStatus("error");
        setMessage(result.message);
      }
    } catch (err: any) {
      setStatus("error");
      setMessage("Une erreur est survenue lors de l'activation de votre compte.");
    } finally {
      setIsActivating(false);
    }
  };

  // État de chargement
  if (status === "loading" || isActivating) {
    return (
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-8 mt-20">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 mb-4">
              <EnvelopeIcon className="h-10 w-10 text-primary-600 animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Activation en cours...
            </h2>
            <p className="text-gray-600 mb-6">
              Veuillez patienter pendant que nous activons votre compte.
            </p>
            <Progress
              size="md"
              isIndeterminate
              aria-label="Activation..."
              className="mb-4"
              color="primary"
            />
          </div>
        </div>
      </div>
    );
  }

  // Erreur
  if (status === "error") {
    const isExpiredToken = message.toLowerCase().includes("expiré") || message.toLowerCase().includes("invalide");

    return (
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-8 mt-20">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-danger-100 mb-4">
              <XCircleIcon className="h-10 w-10 text-danger-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Échec de l'activation
            </h2>
            <Alert color="danger" className="mb-6 text-left">
              {message}
            </Alert>

            {isExpiredToken && (
              <p className="text-gray-600 mb-6">
                Votre lien d'activation a expiré ou n'est pas valide. Vous pouvez demander un nouveau lien d'activation.
              </p>
            )}

            <div className="space-y-3">
              {isExpiredToken && (
                <Button
                  color="primary"
                  onPress={() => router.push("/auth/resend-activation")}
                  className="w-full h-12 text-base font-semibold"
                >
                  Renvoyer l'email d'activation
                </Button>
              )}
              <Button
                color="default"
                variant="bordered"
                onPress={() => router.push("/auth/login")}
                className="w-full h-12 text-base font-semibold"
              >
                Retour à la connexion
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Succès
  if (status === "success") {
    return (
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-8 mt-20">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-100 mb-4">
              <CheckCircleIcon className="h-10 w-10 text-success-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Compte activé avec succès !
            </h2>
            <Alert color="success" className="mb-6 text-left">
              {message}
            </Alert>
            <p className="text-gray-600 mb-6">
              Votre compte est maintenant actif. Vous pouvez vous connecter et profiter de tous nos services.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Redirection automatique vers la page de connexion dans 5 secondes...
            </p>
            <Progress
              size="sm"
              isIndeterminate
              aria-label="Redirection..."
              className="mb-6"
              color="success"
            />
            <Button
              color="primary"
              onPress={() => router.push("/auth/login")}
              className="w-full h-12 text-base font-semibold"
            >
              Se connecter maintenant
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default function ActivateAccountPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-12">
        <Progress size="md" isIndeterminate aria-label="Chargement..." />
      </div>
    }>
      <ActivateAccountContent />
    </Suspense>
  );
}
