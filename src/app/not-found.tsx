import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Logo */}
        <div className="mb-8">
          <Link href="/" className="inline-block">
            <Image
              src="/images/Logo_ULTRATECH_HorizontalRGB.png"
              alt="Ultratech Sistemas"
              width={200}
              height={60}
              className="mx-auto"
            />
          </Link>
        </div>

        {/* 404 Content */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
          <div className="text-6xl font-bold text-orange-500 mb-4">404</div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Página não encontrada
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            A página que você está procurando não existe ou foi movida.
          </p>

          {/* Actions */}
          <div className="space-y-4">
            <Link
              href="/"
              className="block w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Voltar ao Início
            </Link>
            <Link
              href="/#formulario"
              className="block w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Entrar em Contato
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-sm text-gray-500 dark:text-gray-400">
          <p>Ultratech Sistemas - Engenharia Elétrica e Energia Solar</p>
        </div>
      </div>
    </div>
  );
}
