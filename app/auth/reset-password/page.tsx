"use client";
import { useState, useEffect, Suspense } from "react";
import { Button, Alert, Link, Progress } from "@heroui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { resetPassword } from "@lib/api/auth-api";
import FormInput from "@/shared/components/form/FormInput";
import {
  CheckCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [token, setToken] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Validation du mot de passe en temps réel
  const [passwordValidation, setPasswordValidation] = useState({
    minLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
  });

  useEffect(() => {
    const tokenParam = searchParams.get("token");
    if (!tokenParam) {
      setError("Token de réinitialisation manquant ou invalide");
    } else {
      setToken(tokenParam);
    }
  }, [searchParams]);

  useEffect(() => {
    setPasswordValidation({
      minLength: newPassword.length >= 8,
      hasUpperCase: /[A-Z]/.test(newPassword),
      hasLowerCase: /[a-z]/.test(newPassword),
      hasNumber: /[0-9]/.test(newPassword),
    });
  }, [newPassword]);

  const isPasswordValid =
    passwordValidation.minLength &&
    passwordValidation.hasUpperCase &&
    passwordValidation.hasLowerCase &&
    passwordValidation.hasNumber;

  const passwordsMatch = newPassword === confirmPassword && newPassword.length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!token) {
      setError("Token manquant");
      return;
    }

    if (!isPasswordValid) {
      setError("Le mot de passe ne respecte pas les critères de sécurité");
      return;
    }

    if (!passwordsMatch) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    setIsLoading(true);

    try {
      const result = await resetPassword({ token, newPassword });

      if (result.success) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/auth/login");
        }, 3000);
      } else {
        setError(result.message);
      }
    } catch (err: any) {
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  const ValidationItem = ({
    isValid,
    text,
  }: {
    isValid: boolean;
    text: string;
  }) => (
    <div className="flex items-center gap-2">
      {isValid ? (
        <CheckCircleIcon className="h-5 w-5 text-success-500" />
      ) : (
        <XCircleIcon className="h-5 w-5 text-gray-300" />
      )}
      <span className={isValid ? "text-success-600" : "text-gray-500"}>
        {text}
      </span>
    </div>
  );

  if (!token && error) {
    return (
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-6 mt-20">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-danger-100 mb-4">
              <XCircleIcon className="h-10 w-10 text-danger-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Lien invalide
            </h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <Button
              color="primary"
              onPress={() => router.push("/auth/forgot-password")}
              className="w-full h-12 text-base font-semibold"
            >
              Demander un nouveau lien
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-6 mt-20">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-100 mb-4">
              <CheckCircleIcon className="h-10 w-10 text-success-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Mot de passe réinitialisé !
            </h2>
            <p className="text-gray-600 mb-6">
              Votre mot de passe a été réinitialisé avec succès.
            </p>
            <p className="text-sm text-gray-500 mb-6">
              Redirection vers la page de connexion dans 3 secondes...
            </p>
            <Progress
              size="sm"
              isIndeterminate
              aria-label="Redirection..."
              className="mb-4"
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

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-6 mt-20">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Nouveau mot de passe
          </h1>
          <p className="text-gray-600 mt-2">
            Créez un nouveau mot de passe sécurisé pour votre compte.
          </p>
        </div>

        {error && (
          <Alert color="danger" className="mb-6">
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <div>
            <FormInput
              label="Nouveau mot de passe"
              name="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              type="password"
              placeholder="Entrez votre nouveau mot de passe"
              isRequired
              className="mb-4"
            />

            {newPassword.length > 0 && (
              <div className="mt-3 space-y-2 text-sm mb-4">
                <ValidationItem
                  isValid={passwordValidation.minLength}
                  text="Au moins 8 caractères"
                />
                <ValidationItem
                  isValid={passwordValidation.hasUpperCase}
                  text="Une lettre majuscule"
                />
                <ValidationItem
                  isValid={passwordValidation.hasLowerCase}
                  text="Une lettre minuscule"
                />
                <ValidationItem
                  isValid={passwordValidation.hasNumber}
                  text="Un chiffre"
                />
              </div>
            )}
          </div>

          <div className="mt-10 mb-6">
            <FormInput
              label="Confirmer le mot de passe"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              type="password"
              placeholder="Confirmez votre mot de passe"
              isRequired
            />

            {confirmPassword.length > 0 && (
              <div className="mt-2 mb-4">
                {passwordsMatch ? (
                  <div className="flex items-center gap-2 text-sm text-success-600">
                    <CheckCircleIcon className="h-5 w-5" />
                    Les mots de passe correspondent
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-danger-600">
                    <XCircleIcon className="h-5 w-5" />
                    Les mots de passe ne correspondent pas
                  </div>
                )}
              </div>
            )}
          </div>

          <Button
            type="submit"
            color="primary"
            isLoading={isLoading}
            isDisabled={!isPasswordValid || !passwordsMatch}
            className="w-full h-12 text-base font-semibold"
          >
            Réinitialiser le mot de passe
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

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div>Chargement...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
