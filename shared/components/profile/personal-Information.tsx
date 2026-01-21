'use client';
import React, { useEffect, useRef, useState } from "react";
import { Button, Card, CardBody, Input, Avatar, Form } from "@heroui/react";
import { Camera, Save } from "lucide-react";
import { uploadFile } from "@lib/api/upload";
import { useNotification } from "@lib/contexts/notification-context";
import { useUser } from "@lib/contexts/user-context";
import { useUpdateUserMutation } from "@lib/api/user-api";


export default function PersonalInformation() {
    const [id, setId] = useState("");
    const { user, setUser } = useUser();
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [loading, setLoading] = useState(false);
    const [avatar, setAvatar] = useState<string | undefined>(undefined);
    const [filename, setFilename] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const { showSuccess, showError } = useNotification();
    const [updateUser] = useUpdateUserMutation();

    useEffect(() => {
        if (user) {
            setId(String(user.id));
            setFirstname(user.first_name || "");
            setLastname(user.last_name || "");
            setEmail(user.email || "");
            setPhone(user.billing?.phone || "");
            setAvatar(user.avatar || undefined);
        }
    }, [user]);

    // Avatar
    const avatarInputRef = useRef<HTMLInputElement | null>(null);

    const onPickAvatar = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const maxSize = 1024 * 1024; // 1MB
        if (file.size > maxSize) {
            showError("Le fichier est trop volumineux. Taille maximum: 1MB", "Fichier trop volumineux");
            return;
        }

        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {
            showError("Format de fichier non supporté. Utilisez JPG, JPEG ou PNG", "Format non supporté");
            return;
        }

        try {
            setUploading(true);
            const url = URL.createObjectURL(file);
            setAvatar(url);

            const uploadResult = await uploadFile(file);

            if (uploadResult.success && uploadResult.data) {
                const uploadedFilename = uploadResult.data.filename || file.name;
                const uploadedUrl = uploadResult.data.url || uploadResult.data?.path || url;
                setFilename(uploadedFilename);
                setAvatar(uploadedUrl);
            } else {
                URL.revokeObjectURL(url);
                showError(uploadResult.error || "Erreur lors de l'upload de l'avatar", "Erreur d'upload");
            }
        } catch (error) {
            showError("Erreur lors de l'upload de l'avatar", "Erreur d'upload");
        } finally {
            setUploading(false);
        }
    };

    const handleSave = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        const profileData = {
            id: id,
            first_name: firstname.trim(),
            last_name: lastname.trim(),
            email: email.trim(),
            phone: phone.trim(),
            avatar: (filename || avatar) ?? undefined
        };
        try {
            const result = await updateUser(profileData).unwrap();
            if (result) {
                setUser(result);
            }
            setLoading(false);
            showSuccess("Profil mis à jour avec succès", "Succès");
        } catch (error) {
            setLoading(false);
            showError("Erreur lors de la mise à jour du profil", "Erreur");
        }
    };

    return (
        <Card className="mt-8" shadow="none" classNames={{ base: "bg-gray-50 shadow-none border border-gray-200 rounded-[6px]" }}>
            <CardBody className="p-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                    <div className="md:col-span-4">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Informations personnelles
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Utilisez une adresse permanente où vous pouvez recevoir des e-mails.
                        </p>
                    </div>

                    <div className="md:col-span-8">
                        <Form onSubmit={handleSave} className="w-full">
                            <div className="flex items-start gap-4">
                                <div className="relative">
                                    <Avatar
                                        src={avatar}
                                        className="h-24 w-24 text-large"
                                        isBordered
                                    />
                                    {uploading && (
                                        <div className="absolute inset-0 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                                            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                                        </div>
                                    )}
                                    <input
                                        ref={avatarInputRef}
                                        type="file"
                                        accept="image/png,image/jpeg,image/jpg"
                                        className="hidden"
                                        onChange={onPickAvatar}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Button
                                        startContent={<Camera size={16} />}
                                        onPress={() => avatarInputRef.current?.click()}
                                        variant="flat"
                                        className="w-fit"
                                        isDisabled={uploading}
                                    >
                                        {uploading ? "Upload..." : "Changer d'avatar"}
                                    </Button>
                                    <p className="text-xs text-gray-500">JPG, JPEG ou PNG. 1MB max.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                <div className="col-span-1 input-group">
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
                                <div className="col-span-1">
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
                            </div>
                            <div className="input-group w-full">
                                <label>Email</label>
                                <Input
                                    id="register-email"
                                    name="email"
                                    value={email}
                                    variant="bordered"
                                    isRequired
                                    type="email"
                                    isDisabled
                                    onChange={(e) => setEmail(e.target.value)}
                                    classNames={{ inputWrapper: "input-control" }}
                                    labelPlacement="outside"
                                />
                            </div>

                            <div className="input-group w-full">
                                <label>Téléphone</label>
                                <Input
                                    id="register-phone"
                                    name="phone"
                                    value={phone}
                                    variant="bordered"
                                    type="telephone"
                                    onChange={(e) => setPhone(e.target.value)}
                                    classNames={{ inputWrapper: "input-control" }}
                                    labelPlacement="outside"
                                />
                            </div>
                            <Button
                                type="submit"
                                startContent={<Save size={16} />}
                                className=" bg-primary mt-2 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-semibold"
                                isLoading={loading}
                                isDisabled={loading}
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