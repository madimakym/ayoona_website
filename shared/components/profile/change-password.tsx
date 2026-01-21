'use client';
import React, { useState } from "react";
import { Button, Card, CardBody, Input, Form } from "@heroui/react";
import { Shield } from "lucide-react";
import { useNotification } from "@lib/contexts/notification-context";
import { changePassword } from "@lib/api/auth-api";


export default function ChangePassword() {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [passwordsMatch, setPasswordsMatch] = useState(true);
    const { showSuccess, showError } = useNotification();


    const validatePasswords = (newPass: string, confirmPass: string) => {
        const match = newPass === confirmPass;
        setPasswordsMatch(match);
        return match;
    };

    const handleNewPasswordChange = (value: string) => {
        setNewPassword(value);
        if (confirmPassword) {
            validatePasswords(value, confirmPassword);
        }
    };

    const handleConfirmPasswordChange = (value: string) => {
        setConfirmPassword(value);
        validatePasswords(newPassword, value);
    };

    const onSave = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await changePassword({
            currentPassword: currentPassword,
            newPassword: newPassword
        });

        setLoading(false);
        if (result.success) {
            showSuccess("Succès", "Mot de passe modifié avec succès");
        } else {
            showError("Erreur", result.message || "Erreur lors de la mise à jour du profil");
        }
    };

    return (
        <Card className="mt-8" shadow="none" classNames={{ base: "bg-gray-50 shadow-none border border-gray-200 rounded-[6px]" }}>
            <CardBody className="p-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                    <div className="md:col-span-4">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Changer le mot de passe
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Mettez à jour le mot de passe associé à votre compte.
                        </p>
                    </div>
                    <div className="md:col-span-8">
                        <Form onSubmit={onSave} className="w-full">
                            <div className="input-group w-full">
                                <label>Mot de passe actuel</label>
                                <Input
                                    name="currentPassword"
                                    value={currentPassword}
                                    variant="bordered"
                                    isRequired
                                    type="password"
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    classNames={{ inputWrapper: "input-control" }}
                                    labelPlacement="outside"
                                />
                            </div>

                            <div className="input-group w-full">
                                <label>Nouveau mot de passe</label>
                                <Input
                                    name="newPassword"
                                    value={newPassword}
                                    variant="bordered"
                                    isRequired
                                    type="password"
                                    onChange={(e) => handleNewPasswordChange(e.target.value)}
                                    classNames={{ inputWrapper: "input-control" }}
                                    labelPlacement="outside"
                                />
                            </div>

                            <div className="input-group w-full">
                                <label>Confirmer le mot de passe</label>
                                <Input
                                    name="confirmPassword"
                                    value={confirmPassword}
                                    variant="bordered"
                                    isRequired
                                    type="password"
                                    onChange={(e) => handleConfirmPasswordChange(e.target.value)}
                                    classNames={{ inputWrapper: "input-control" }}
                                    labelPlacement="outside"
                                    isInvalid={!passwordsMatch && confirmPassword.length > 0}
                                    errorMessage={!passwordsMatch && confirmPassword.length > 0 ? "Les mots de passe ne correspondent pas" : ""}
                                />
                            </div>
                            <Button
                                type="submit"
                                startContent={<Shield size={16} />}
                                className="bg-primary mt-2 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold"
                                isLoading={loading}
                                isDisabled={loading || !passwordsMatch}
                            >
                                {loading ? "Enregistrement..." : "Enregistrer"}
                            </Button>
                        </Form>
                    </div>
                </div>
            </CardBody>
        </Card>
    );
}
