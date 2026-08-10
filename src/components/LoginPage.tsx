import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, User, Mail, Lock, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LoginPageProps {
  onBack: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');

  const demoAccounts = [
    { label: 'Super administrateur — Tout voir · gérer l’équipe', email: 'admin@unitgrowth.app', role: 'Super Admin' },
    { label: 'Responsable — Offres · contrats · missions', email: 'manager.offres@unitgrowth.app', role: 'Responsable Offres' },
    { label: 'Responsable — Vivier · validation métier', email: 'manager.vivier@unitgrowth.app', role: 'Responsable Vivier' },
    { label: 'Responsable — Factures · paiements', email: 'finance@unitgrowth.app', role: 'Responsable Facturation' },
    { label: 'Freelance — Freelance validé', email: 'freelance.valide@unitgrowth.app', role: 'Freelance Validé' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoggedIn(true);
  };

  const handleSelectDemo = (acc: typeof demoAccounts[0]) => {
    setEmail(acc.email);
    setPassword('demopassword123');
    setSelectedRole(acc.role);
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] text-white flex flex-col justify-between selection:bg-white selection:text-[#101214] pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10 flex-1 flex flex-col justify-center">
        {/* Top Back Navigation */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#13161C] border border-white/20 text-white hover:bg-white hover:text-[#101214] transition-all duration-200 text-sm font-semibold cursor-pointer shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Retour à l'accueil</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero / Brand info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono font-bold tracking-widest text-white uppercase">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              ESPACE DE CONNEXION SÉCURISÉ
            </div>
            
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Accédez à votre espace <span className="text-white underline decoration-white/40">Unitgrowth</span>
            </h1>

            <p className="text-sm sm:text-base text-[#98A2B3] leading-relaxed max-w-lg">
              Connectez-vous pour piloter vos missions, suivre vos validations, gérer vos contrats et collaborer avec les meilleurs talents du vivier qualifié.
            </p>

            {/* Demo Accounts Box */}
            <div className="p-5 rounded-2xl bg-[#13161C] border border-white/15 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-white/90">
                  Comptes de démonstration rapides :
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/80">
                  Un clic pour tester
                </span>
              </div>
              <div className="space-y-2">
                {demoAccounts.map((acc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectDemo(acc)}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 transition-all text-xs flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <span className="font-bold text-white block group-hover:text-white transition-colors">
                        {acc.label}
                      </span>
                      <span className="text-[#98A2B3] font-mono text-[11px]">
                        {acc.email}
                      </span>
                    </div>
                    <span className="text-xs font-semibold px-2 py-1 rounded bg-white/10 text-white group-hover:bg-white group-hover:text-[#101214] transition-colors shrink-0">
                      Sélectionner
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Login Form Card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-8 sm:p-10 rounded-3xl bg-[#13161C] border-2 border-white/20 shadow-2xl relative overflow-hidden"
            >
              {loggedIn ? (
                <div className="py-12 text-center space-y-6">
                  <div className="w-16 h-16 bg-white/10 border border-white/30 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white">Connexion réussie !</h3>
                    <p className="text-sm text-[#98A2B3]">
                      Bienvenue dans votre espace <span className="font-semibold text-white">{selectedRole || 'Espace Membre'}</span> ({email}).
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#0B0D10] border border-white/10 text-xs text-[#98A2B3] text-left space-y-1">
                    <div className="text-white font-semibold">Session active sécurisée</div>
                    <div>• Rôle : {selectedRole || 'Utilisateur'}</div>
                    <div>• Chiffrement SSL bout en bout actif</div>
                  </div>
                  <div className="flex gap-3 justify-center pt-2">
                    <button
                      onClick={() => setLoggedIn(false)}
                      className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer border border-white/20"
                    >
                      Se déconnecter
                    </button>
                    <button
                      onClick={onBack}
                      className="px-6 py-2.5 rounded-xl bg-white text-[#101214] text-xs font-bold transition-all hover:bg-white/90 cursor-pointer shadow-lg"
                    >
                      Accéder au tableau de bord
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleLogin} className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-white tracking-tight mb-2">
                      Connexion
                    </h3>
                    <p className="text-xs sm:text-sm text-[#98A2B3]">
                      Entrez vos identifiants ou utilisez un compte de démo rapide ci-contre.
                    </p>
                  </div>

                  {selectedRole && (
                    <div className="p-3 rounded-xl bg-white/10 border border-white/20 text-xs text-white flex items-center justify-between">
                      <span>Rôle sélectionné : <strong className="text-white font-bold">{selectedRole}</strong></span>
                      <button
                        type="button"
                        onClick={() => setSelectedRole('')}
                        className="text-xs text-white/70 hover:text-white underline cursor-pointer"
                      >
                        Effacer
                      </button>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-white mb-1.5">
                        Adresse Email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-3.5" />
                        <input
                          type="email"
                          required
                          placeholder="vous@exemple.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#0B0D10] border border-white/20 rounded-xl text-sm text-white placeholder-[#98A2B3]/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all shadow-inner"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-white mb-1.5">
                        Mot de passe
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-3.5" />
                        <input
                          type="password"
                          required
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#0B0D10] border border-white/20 rounded-xl text-sm text-white placeholder-[#98A2B3]/50 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all shadow-inner"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-white text-[#101214] font-bold text-sm hover:bg-white/90 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-xl"
                  >
                    <span>Se connecter à Unitgrowth</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center pt-2 border-t border-white/10">
                    <p className="text-xs text-[#98A2B3]">
                      Vous êtes freelance ?{' '}
                      <button
                        type="button"
                        onClick={onBack}
                        className="text-white font-semibold hover:underline cursor-pointer ml-1"
                      >
                        Rejoindre le vivier
                      </button>
                    </p>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
