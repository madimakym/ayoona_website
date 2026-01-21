"use client";
import { useState } from "react";
import { Button, Link, Form, Alert } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useModal } from "@lib/contexts/modal-context";
import { registerUser } from "@lib/api/auth-api";
import FormInput from "@/shared/components/form/FormInput";

export default function RegisterPage() {
  const router = useRouter();
  const { showSuccess } = useModal();
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Validation errors
  const [firstnameError, setFirstnameError] = useState<string>("");
  const [lastnameError, setLastnameError] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [phoneError, setPhoneError] = useState<string>("");
  const [passwordError, setPasswordError] = useState<string>("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    setIsLoading(true);

    try {
      const result = await registerUser({
        firstname,
        lastname,
        email,
        password,
        phone,
      });

      if (result.success) {
        showSuccess(
          "Inscription réussie !",
          "Votre compte a été créé avec succès. Un email d'activation a été envoyé à votre adresse. Veuillez vérifier votre boîte de réception et cliquer sur le lien d'activation pour activer votre compte.",
          () => {
            router.push("/auth/login");
          }
        );
      } else {
        setError(result.message || "Une erreur s'est produite lors de l'inscription. Veuillez réessayer.");
      }
    } catch (err: any) {
      setError(err?.data?.message || "Une erreur s'est produite lors de l'inscription. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-[#f6f6f6] rounded-lg p-6 mt-20">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Inscription</h1>
          <p className="text-gray-600 mt-2">
            Inscrivez-vous et profitez de nombreux avantages.
          </p>
        </div>

        {error && (
          <Alert color="danger" className="mb-6">
            {error}
          </Alert>
        )}

        <Form onSubmit={onSubmit}>
          <FormInput
            label="Prénom"
            name="firstname"
            value={firstname}
            onChange={(e) => {
              setFirstname(e.target.value);
              if (firstnameError) setFirstnameError("");
            }}
            type="text"
            placeholder="Entrez votre prénom"
            isRequired
            className="mb-4"
          />

          <FormInput
            label="Nom"
            name="lastname"
            value={lastname}
            onChange={(e) => {
              setLastname(e.target.value);
              if (lastnameError) setLastnameError("");
            }}
            type="text"
            placeholder="Entrez votre nom"
            isRequired
            className="mb-4"
          />

          <FormInput
            label="Adresse e-mail"
            name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError("");
            }}
            type="email"
            placeholder="Entrez votre adresse e-mail"
            isRequired
            className="mb-4"
          />

          <FormInput
            label="Numéro de téléphone"
            name="phone"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (phoneError) setPhoneError("");
            }}
            type="tel"
            placeholder="Entrez votre numéro de téléphone"
            isRequired
            className="mb-4"
          />

          <FormInput
            label="Mot de passe"
            name="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (passwordError) setPasswordError("");
            }}
            type="password"
            placeholder="Entrez votre mot de passe"
            isRequired
          />

          <Button
            type="submit"
            color="primary"
            isLoading={isLoading}
            className="w-full h-12 text-base font-semibold"
          >
            S'inscrire
          </Button>
        </Form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Vous avez déjà un compte ?{" "}
            <Link
              href="/auth/login"
              className="font-medium text-primary"
            >
              Se connecter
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
