"use client";
import { useState } from "react";
import { Input, Button, Link, Form, Alert } from "@heroui/react";
import { useRouter } from "next/navigation";
import { useUser } from "@lib/contexts/user-context";
import { useModal } from "@lib/contexts/modal-context";
import { getCurrentUser, loginVendor, registerUser } from "@lib/api/auth-api";

export default function AuthVendorPage() {
  const router = useRouter();
  const { setUser } = useUser();
  const { showSuccess } = useModal();
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loginEmail, setLoginEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordLogin, setPasswordLogin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isRegisterLoading, setIsRegisterLoading] = useState(false);

  const onSubmit = async (e: any) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsError(false);
    setIsLoading(true);

    const result = await loginVendor({
      email: loginEmail,
      password: passwordLogin
    });

    if (result.success) {
      setIsLoading(false);
      const data = await getCurrentUser()
      if (data) {
        setUser(data);
        router.push('/dashboard/profil');
      } else {
        setError("Erreur lors de la récupération des informations utilisateur.");
        setIsError(true);
        setIsLoading(false);
      }
    } else {
      setError(result.message);
      setIsError(true);
      setIsLoading(false);
    }

  };

  const onSubmitRegister = async (e: any) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsError(false);
    setIsRegisterLoading(true);

    try {
      const result = await registerUser({
        firstname,
        lastname,
        email,
        password,
        phone,
        role: "vendor"
      });

      if (result.success) {
        setFirstname("");
        setLastname("");
        setEmail("");
        setPassword("");

        showSuccess(
          "Inscription réussie !",
          "Votre compte a été créé avec succès. Vous pouvez maintenant vous connecter avec vos identifiants.",
          () => {
            console.log("Modal fermée");
          }
        );
      } else {
        setIsError(true);
        setError(result.message || "Une erreur s'est produite lors de l'inscription. Veuillez réessayer.");
      }
    } catch (err: any) {
      setIsError(true);
      setError(err.data.message || "Une erreur s'est produite lors de l'inscription. Veuillez réessayer.");
    } finally {
      setIsRegisterLoading(false);
    }
  };


  return (
    <div className="py-10 px-5  ">
      <div className="container text-center mt-6 mb-30">
        <h1 className="font-semibold text-2xl">Vendez vos produits en ligne</h1>
        <p className="text-gray-600 mt-2 text-xl">Rejoignez notre plateforme et commencez à vendre en quelques minutes.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-30 max-w-5xl mx-auto mt-20">
        <Form onSubmit={onSubmit}>
          <div>
            <h2 className="text-3xl font-bold mb-6">Connexion</h2>
            <p className="mb-6 text-gray-600">Connectez-vous à votre compte pour continuer vos achats.</p>
            <div className="input-group">
              <label>Email</label>
              <Input
                id="login-email"
                name="email"
                isRequired
                value={loginEmail}
                variant="bordered"
                type="email"
                onChange={(e) => setLoginEmail(e.target.value)}
                classNames={{ inputWrapper: "input-control" }}
                labelPlacement="outside"
              />
            </div>

            <div className="input-group">
              <label>Mot de passe</label>
              <Input
                id="login-password"
                name="password"
                value={passwordLogin}
                variant="bordered"
                isRequired
                type="password"
                onChange={(e) => setPasswordLogin(e.target.value)}
                classNames={{ inputWrapper: "input-control" }}
              />
            </div>

            <Button
              type="submit"
              className="btn bg-secondary w-full mt-2 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold"
              color="secondary"
              isLoading={isLoading}
            >
              Connexion
            </Button>

            <div className="mb-5 text-[16px]">
              <button
                type="button"
                onClick={() => { }}
                className="text-primary mt-5 underline">
                Mot de passe oublié ?
              </button>
            </div>
          </div>
        </Form>

        <Form onSubmit={onSubmitRegister} className="w-full">
          <div className="w-full">
            <h2 className="text-3xl font-bold mb-6">Inscription</h2>
            <p className="mb-6 text-gray-600">Inscrivez-vous et profitez de nombreux avantages.</p>
            <div className="input-group">
              <label>Nom</label>
              <Input
                id="register-firstname"
                name="firstname"
                value={firstname}
                variant="bordered"
                isRequired
                type="text"
                onChange={(e) => setFirstname(e.target.value)}
                classNames={{ inputWrapper: "input-control" }}
                labelPlacement="outside"
              />
            </div>

            <div className="input-group">
              <label>Prénom</label>
              <Input
                id="register-lastname"
                name="lastname"
                value={lastname}
                variant="bordered"
                isRequired
                type="text"
                onChange={(e) => setLastname(e.target.value)}
                classNames={{ inputWrapper: "input-control" }}
                labelPlacement="outside"
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <Input
                id="register-email"
                name="email"
                value={email}
                variant="bordered"
                isRequired
                type="email"
                onChange={(e) => setEmail(e.target.value)}
                classNames={{ inputWrapper: "input-control" }}
                labelPlacement="outside"
              />
            </div>

            <div className="input-group">
              <label>Téléphone</label>
              <Input
                id="register-phone"
                name="phone"
                value={phone}
                variant="bordered"
                isRequired
                type="telephone"
                onChange={(e) => setPhone(e.target.value)}
                classNames={{ inputWrapper: "input-control" }}
                labelPlacement="outside"
              />
            </div>

            <div className="input-group">
              <label>Mot de passe</label>
              <Input
                id="register-password"
                name="password"
                value={password}
                variant="bordered"
                isRequired
                type="password"
                onChange={(e) => setPassword(e.target.value)}
                classNames={{ inputWrapper: "input-control" }}
              />
            </div>

            <Button
              type="submit"
              className="btn bg-secondary w-full mt-2 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold"
              color="secondary"
              isLoading={isRegisterLoading}>
              Inscription
            </Button>
          </div>
        </Form>
      </div>

      {(isError || error) && (
        <div className="max-w-[500px] mx-auto mt-8">
          <Alert
            color="danger"
            isVisible={isError || !!error}
            description={error || "Une erreur est survenue."}
            variant="faded"
            onClose={() => {
              setIsError(false);
              setError(null);
            }}
          />
        </div>
      )}

      {success && (
        <div className="max-w-[500px] mx-auto mt-8">
          <Alert
            color="success"
            isVisible={!!success}
            description={success}
            variant="faded"
            onClose={() => setSuccess(null)}
          />
        </div>
      )}

      <div className="mt-8 text-center text-[16px]">
        <p className="text-gray-600 text-10px">
          En continuant, vous reconnaissiez avoir lu et accepté les{" "}
          <Link href="/" className="text-black underline">
            conditions d'utilisation
          </Link>
        </p>
      </div>
    </div>
  );
}