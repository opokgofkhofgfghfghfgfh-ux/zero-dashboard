import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FaDiscord, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col items-center p-6">
      {/* Header */}
      <motion.h1 
        className="text-4xl font-bold mb-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Meu Dashboard Pessoal
      </motion.h1>
      <p className="text-lg text-gray-400 mb-8">Programador de Jogos | Editor | Criador</p>

      {/* Preço */}
      <Card className="w-full max-w-md bg-gray-800 border border-gray-700 rounded-2xl shadow-lg mb-8">
        <CardContent className="p-6 text-center">
          <h2 className="text-2xl font-semibold mb-2">💵 Meus Serviços</h2>
          <p className="text-gray-300">Preço inicial: <span className="font-bold text-green-400">R$ 100,00</span></p>
        </CardContent>
      </Card>

      {/* Redes sociais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl mb-8">
        <Card className="bg-gray-800 border border-gray-700 rounded-2xl shadow-md">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <FaDiscord className="text-5xl text-indigo-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Discord</h3>
            <Button variant="secondary" asChild>
              <a href="https://discord.com/users/zero_ytb99" target="_blank">zero_ytb99</a>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border border-gray-700 rounded-2xl shadow-md">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <FaInstagram className="text-5xl text-pink-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Instagram</h3>
            <Button variant="secondary" asChild>
              <a href="https://instagram.com/zerinho.colina" target="_blank">@zerinho.colina</a>
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border border-gray-700 rounded-2xl shadow-md">
          <CardContent className="p-6 flex flex-col items-center text-center">
            <FaTwitter className="text-5xl text-sky-400 mb-3" />
            <h3 className="text-xl font-semibold mb-2">Twitter</h3>
            <Button variant="secondary" asChild>
              <a href="https://twitter.com" target="_blank">Seguir</a>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Sobre */}
      <Card className="w-full max-w-2xl bg-gray-800 border border-gray-700 rounded-2xl shadow-lg">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold mb-4">🎮 O que eu faço</h2>
          <p className="text-gray-300 leading-relaxed">
            Eu sou programador de jogos, editor e criador de conteúdos digitais. Trabalho com
            desenvolvimento, design e edição, oferecendo soluções criativas e modernas.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
