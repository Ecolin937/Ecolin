
import React from 'react';
import { Booking } from '../types';
import { ArrowLeft, DollarSign, Calendar, Users, TrendingUp } from 'lucide-react';

interface AdminDashboardProps {
  bookings: Booking[];
  onBack: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ bookings, onBack }) => {
  const totalRevenue = bookings.reduce((sum, booking) => sum + booking.price, 0);

  return (
    <div className="min-h-screen bg-neutral-900 p-6 text-neutral-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors text-neutral-50"
            >
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-3xl font-bold text-neutral-50">Tableau de Bord Ecolin</h1>
          </div>
          <div className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
            Mode Administrateur
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-700">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-700 text-green-200 rounded-full">
                <DollarSign size={24} />
              </div>
              <div>
                <p className="text-sm text-neutral-300 font-medium">Chiffre d'affaires total</p>
                <p className="text-2xl font-bold text-neutral-50">{totalRevenue.toFixed(2)} €</p>
              </div>
            </div>
          </div>

          <div className="bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-700">
             <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-700 text-blue-200 rounded-full">
                <Calendar size={24} />
              </div>
              <div>
                <p className="text-sm text-neutral-300 font-medium">Cours réservés</p>
                <p className="text-2xl font-bold text-neutral-50">{bookings.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-neutral-800 p-6 rounded-2xl shadow-sm border border-neutral-700">
             <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-700 text-purple-200 rounded-full">
                <Users size={24} />
              </div>
              <div>
                <p className="text-sm text-neutral-300 font-medium">Nouveaux Clients</p>
                <p className="text-2xl font-bold text-neutral-50">{bookings.length > 0 ? bookings.length : 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Bookings Table */}
        <div className="bg-neutral-800 rounded-2xl shadow-sm border border-neutral-700 overflow-hidden">
          <div className="p-6 border-b border-neutral-700 flex justify-between items-center">
            <h2 className="text-xl font-bold text-neutral-50 flex items-center gap-2">
              <TrendingUp size={20} className="text-indigo-400" />
              Réservations Récentes
            </h2>
            <span className="text-sm text-neutral-300">Mise à jour en temps réel</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-neutral-700 text-neutral-300 text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Cours</th>
                  <th className="px-6 py-4">Durée</th>
                  <th className="px-6 py-4">Date de réservation</th>
                  <th className="px-6 py-4 text-right">Montant</th>
                  <th className="px-6 py-4 text-center">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-700">
                {bookings.length > 0 ? (
                  bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-neutral-700 transition-colors">
                      <td className="px-6 py-4 font-medium text-neutral-50">{booking.customerName}</td>
                      <td className="px-6 py-4 text-neutral-200">{booking.courseName}</td>
                      <td className="px-6 py-4 text-neutral-200">{booking.duration}</td>
                      <td className="px-6 py-4 text-neutral-300 text-sm">{booking.date.toLocaleString('fr-FR')}</td>
                      <td className="px-6 py-4 text-right font-bold text-neutral-50">{booking.price.toFixed(2)} €</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-700 text-green-200">
                          Confirmé
                        </span>
                      </td>
                    </tr>
                  )).reverse() // Show newest first
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-neutral-400">
                      Aucune réservation pour le moment.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};