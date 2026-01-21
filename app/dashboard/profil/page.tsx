'use client';

import DangerZone from "@components/dangerZone";
import PersonalInformation from "@components/profile/personal-Information";
import ChangePassword from "@components/profile/change-password";

export default function ProfilPage() {
    return (
        <div className="max-w-6xl px-6">
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Profil</h1>
            <p className="mt-1 text-sm text-gray-500">
                Gérez vos informations personnelles, sécurité et sessions.
            </p>
            <PersonalInformation />
            <ChangePassword />
            <DangerZone />
        </div>
    );
}