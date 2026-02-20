'use client'

import React from 'react';
import Image from 'next/image';
import { X, Trophy, Star, Hexagon } from 'lucide-react'; // Usando Lucide para ícones

interface Badge {
  id: number;
  name: string;
  imageUrl: string;
}

// Lista de distintivos 
const userBadges: Badge[] = [
  { id: 1, name: "1", imageUrl: "/icons/alvo.png" },
  { id: 2, name: "2", imageUrl: "/icons/arco.png" },
  { id: 3, name: "3", imageUrl: "/icons/cerebro.png" },
  { id: 4, name: "4", imageUrl: "/icons/espadas.png" },
  { id: 5, name: "5", imageUrl: "/icons/peteca.png" },
];
const ProfileCard = ({ user }: any) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#3b3749]">
      <div className="relative bg-white rounded-4xl shadow-xl w-3xl p-10 pt-20">
        <button className="absolute top-6 right-6 text-gray-400 hover:text-gray-600">
          <X size={24} />
        </button>

        {/* Foto de Perfil */}
        <div className="absolute -top-20 left-1/2 -translate-x-1/2">
          <div className="relative w-40 h-40 rounded-full border-[6px] border-[#3b3749] overflow-hidden">
            <Image
              src="/icons/taylor.png"
              alt="foto de perfil"
              fill
              className="object-cover"
            />
          </div>
        </div>
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-3xl font-bold text-gray-800">Taylor Swift</h1>

          </div>
          <p className="text-gray-500 font-medium">taylor.swift.13@cjr.org.br</p>
        </div>

        {/* pontuação */}
        <div className="flex justify-between items-center px-4 mb-10">
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-gray-800">12</span>
              <Image src="/icons/trofeu.png" alt='distintivos' width={28} height={28} />
            </div>
            <span className="text-gray-400 text-sm">distintivos</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-gray-800">1989</span>
              <div className="bg-blue-600 p-1 rounded-md">
                <Image src="/icons/estrela.png" alt='pontos' width={28} height={28} />
              </div>
            </div>
            <span className="text-gray-400 text-sm">pontos</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-gray-800">13</span>
              <Image src="/icons/cerebro2.png" alt='ícone de atividades' width={28} height={28} />
            </div>
            <span className="text-gray-400 text-sm">atividades</span>
          </div>
        </div>

        {/* Barra de Progresso */}
        <div className="mb-8">
          <p className="text-gray-700 font-semibold mb-2">Atividades de Capacitação</p>
          <div className="w-full bg-gray-100 rounded-full h-4">
            <div
              className="bg-[#A8D3D1] h-4 rounded-full"
              style={{ width: '45%' }}
            ></div>
          </div>
        </div>

        {/* Grid */}
        <div>
          <p className="text-gray-700 font-semibold mb-4">Distintivos</p>
          <div className="flex flex-wrap gap-3">
            {userBadges.map((badge) => (
              <div
                key={badge.id}
                className="group relative w-12 h-12 flex items-center justify-center transition-transform hover:scale-110"
              >
                <Image
                  src={badge.imageUrl}
                  alt={badge.name}
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;