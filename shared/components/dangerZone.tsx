'use client';
import React from "react";
import { Card, CardBody } from "@heroui/react";
import { Mail } from "lucide-react";

export default function DangerZone() {
    return (
        <Card className="mt-8" shadow="none" classNames={{ base: "bg-gray-50 shadow-none border border-gray-200 rounded-[6px]" }}>
            <CardBody className="p-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                    <div className="md:col-span-4">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Supprimer le compte
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Vous ne souhaitez plus utiliser notre service ? Cette action
                            est irréversible. Toutes les informations liées à ce compte
                            seront supprimées définitivement.
                        </p>
                    </div>
                    <div className="md:col-span-8 flex items-center">
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 w-full">
                            <div className="flex items-start gap-3">
                                <div>
                                    <p className="text-sm text-gray-700">
                                        Pour supprimer votre compte, veuillez contacter notre équipe support à l'adresse suivante :
                                    </p>
                                    <a
                                        href="mailto:support@ayoona.com?subject=Demande de suppression de compte"
                                        className="text-red-600 font-semibold hover:underline mt-1 inline-block"
                                    >
                                        support@ayoona.com
                                    </a>
                                    <p className="text-xs text-gray-500 mt-2">
                                        Nous traiterons votre demande dans les plus brefs délais.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardBody>
        </Card>
    );
}

