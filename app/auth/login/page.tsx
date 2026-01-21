"use client";
import { useState, useEffect } from "react";
import { Button, Link, Form, Alert } from "@heroui/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@lib/contexts/user-context";
import { loginUser } from "@lib/api/auth-api";
import FormInput from "@/shared/components/form/FormInput";

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { setUser } = useUser();
  const [email, setEmail] = useState("makymadi@icloud.com");
  const [password, setPassword] = useState("Password242#");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showResendActivation, setShowResendActivation] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    const errorParam = searchParams.get('error');
    const activatedParam = searchParams.get('activated');

    if (errorParam === 'session_expired') {
      setError("Votre session a expiré. Veuillez vous reconnecter.");
    }

    if (activatedParam === 'true') {
      setSuccessMessage("Votre compte a été activé avec succès ! Vous pouvez maintenant vous connecter.");
    }
  }, [searchParams]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setShowResendActivation(false);
    setSuccessMessage(null);

    setIsLoading(true);

    try {
      const result = await loginUser({
        email,
        password,
      });

      if (!result.success) {
        setError(result.message);
        // Vérifier si l'erreur est liée à un compte non activé
        if (result.message?.toLowerCase().includes("activé") ||
          result.message?.toLowerCase().includes("activer")) {
          setShowResendActivation(true);
        }

        setIsLoading(false);
        return;
      }

      // result.data contient directement l'objet user (token déjà sauvegardé dans auth-api)
      setUser(result.data);
      setIsLoading(false);
      router.push('/dashboard/profil');
    } catch (err: any) {
      setError("Une erreur inattendue est survenue.");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-6 mt-20">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Connexion</h1>
          <p className="text-gray-600 mt-2">
            Connectez-vous à votre compte pour continuer vos achats.
          </p>
        </div>

        {successMessage && (
          <Alert color="success" className="mb-6">
            {successMessage}
          </Alert>
        )}

        {error && (
          <div className="mb-6">
            <Alert color="danger" className="mb-3">
              {error}
            </Alert>
            {showResendActivation && (
              <Button
                color="warning"
                variant="flat"
                onPress={() => router.push('/auth/resend-activation')}
                className="w-full h-10 text-sm font-semibold"
              >
                Renvoyer l'email d'activation
              </Button>
            )}
          </div>
        )}

        <Form onSubmit={onSubmit}>
          <FormInput
            label="Adresse e-mail"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Entrez votre adresse e-mail"
            isRequired
            className="mb-4"
          />

          <FormInput
            label="Mot de passe"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Entrez votre mot de passe"
            isRequired
          />
          <div className="flex items-center justify-between mb-2">
            <Link href="/auth/forgot-password" className="text-primary text-sm">
              Mot de passe oublié ?
            </Link>
          </div>

          <Button
            type="submit"
            color="primary"
            isLoading={isLoading}
            className="w-full h-12 text-base font-semibold"
          >
            Se connecter
          </Button>
        </Form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Vous n'avez pas de compte ?{" "}
            <Link
              href="/auth/register"
              className="font-medium text-primary"
            >
              S'inscrire
            </Link>
          </p>
        </div>

        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500">
            En continuant, vous reconnaissez avoir lu et accepté les{" "}
            <Link href="/conditions" className="text-primary">
              conditions d'utilisation
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
