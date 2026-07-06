import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SmoothScrollLink from "./SmoothScrollLink";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        <div>
          <h3 className="font-semibold text-white">Contato</h3>
          <p className="flex items-center gap-2 mt-2">
            <Phone size={16} /> (54) 99996-1487
          </p>
          <p className="flex items-center gap-2 mt-2">
            <Mail size={16} /> ultratechsistemas@gmail.com
          </p>
          <p className="flex items-center gap-2 mt-2">
            <MapPin size={16} /> Caxias do Sul - RS
          </p>
          <div className="mt-3">
            <h4 className="font-medium text-white text-sm mb-1">Horário de Atendimento</h4>
            <p className="text-gray-300 text-sm">Segunda a Sexta: 09:00 - 18:00</p>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Mapa do Site</h3>
          <ul className="mt-2 space-y-2 text-sm">
            <li>
              <SmoothScrollLink to="#sobre">Sobre</SmoothScrollLink>
            </li>
            <li>
              <Link href="/servicos">Serviços</Link>
            </li>
            <li>
              <SmoothScrollLink to="#beneficios">Benefícios</SmoothScrollLink>
            </li>
            <li>
              <SmoothScrollLink to="#projetos">Projetos</SmoothScrollLink>
            </li>
            <li>
              <SmoothScrollLink to="#formulario">Contato</SmoothScrollLink>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white">Redes Sociais</h3>
          <div className="mt-2 space-y-2">
            <p className="flex items-center gap-2">
              <Instagram className="w-4 h-4 text-white" aria-hidden="true" strokeWidth={2} />
              <a
                href="https://www.instagram.com/ultratechsistemas/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-white hover:text-orange-300"
              >
                Instagram
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Facebook className="w-4 h-4 text-white" aria-hidden="true" strokeWidth={2} />
              <a
                href="https://www.facebook.com/ultratechsistemas/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-white hover:text-orange-300"
              >
                Facebook
              </a>
            </p>
          </div>
        </div>

        {/* Quarta Coluna - Certificações */}
        <div>
          <h3 className="font-semibold text-white mb-4">Instituições</h3>
          <div className="flex flex-col gap-4">
            {/* CREA */}
            <a
              href="https://www.crea-rs.org.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 inline-block"
            >
              <Image
                src="/images/crea-logo.png"
                alt="CREA - Conselho Regional de Engenharia e Agronomia"
                width={100}
                height={60}
                className="object-contain"
                quality={90}
              />
            </a>

            {/* CFT */}
            <a
              href="https://www.cft.org.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-3 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 inline-block"
            >
              <Image
                src="/images/cft-logo.png"
                alt="CFT - Conselho Federal de Tecnólogos"
                width={100}
                height={60}
                className="object-contain"
                quality={90}
              />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 text-center text-sm text-gray-400">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-4">
          <a
            href="/politica-privacidade"
            className="text-gray-400 hover:text-white transition-colors underline"
          >
            Política de Privacidade
          </a>
          <span className="hidden sm:inline">•</span>
          <a
            href="/termos-uso"
            className="text-gray-400 hover:text-white transition-colors underline"
          >
            Termos de Uso
          </a>
          <span className="hidden sm:inline">•</span>
          <span className="text-gray-400">LGPD | GDPR Compliant</span>
        </div>
        <p>© {new Date().getFullYear()} Ultratech Sistemas. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
