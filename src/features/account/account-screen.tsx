"use client";

import { useState } from "react";

import AccountTabs, { type AccountTabId } from "./components/account-tabs";
import IntegrationsTab from "./components/integrations-tab";
import PersonalizeTab from "./components/personalize-tab";
import PlanTab from "./components/plan-tab";
import ProfileTab from "./components/profile-tab";

const TABS: { id: AccountTabId; label: string }[] = [
  { id: "perfil", label: "Perfil" },
  { id: "personalizar", label: "Personalizar" },
  { id: "plano", label: "Plano" },
  { id: "integracoes", label: "Integrações" },
];

export default function AccountScreen() {
  const [tab, setTab] = useState<AccountTabId>("perfil");

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900"></h1>

      <AccountTabs tabs={TABS} active={tab} onChange={setTab} />

      {tab === "perfil" && <ProfileTab />}
      {tab === "personalizar" && <PersonalizeTab />}
      {tab === "plano" && <PlanTab />}
      {tab === "integracoes" && <IntegrationsTab />}
    </div>
  );
}
