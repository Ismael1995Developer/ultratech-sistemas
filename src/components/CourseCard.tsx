import Image from "next/image";
import Link from "next/link";
import { CourseData } from "../lib/structured-data";
import CoursePricing from "./CoursePricing";

interface CourseCardProps {
  course: CourseData;
  className?: string;
}

export default function CourseCard({ course, className = "" }: CourseCardProps) {
  return (
    <div
      className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 ${className}`}
    >
      {/* Imagem do curso */}
      <div className="relative h-48 w-full">
        <Image src={course.image} alt={course.name} fill className="object-cover" />
        {course.courseType && (
          <div className="absolute top-4 left-4">
            <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {course.courseType}
            </span>
          </div>
        )}
        {course.level && (
          <div className="absolute top-4 right-4">
            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {course.level}
            </span>
          </div>
        )}
      </div>

      {/* Conteúdo do card */}
      <div className="p-6">
        {/* Título */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{course.name}</h3>

        {/* Descrição */}
        <p className="text-gray-600 mb-4 line-clamp-3">{course.description}</p>

        {/* Informações do curso */}
        <div className="space-y-2 mb-4">
          {course.duration && (
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
              {course.duration}
            </div>
          )}
          {course.certificate && (
            <div className="flex items-center text-sm text-gray-600">
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              Certificado incluído
            </div>
          )}
        </div>

        {/* Preços */}
        <CoursePricing
          price={course.price}
          installmentCount={course.installmentCount}
          installmentValue={course.installmentValue}
          originalPrice={course.originalPrice}
          discountPrice={course.discountPrice}
          priceValidUntil={course.priceValidUntil}
          className="mb-4"
        />

        {/* Rating */}
        {course.ratingValue && course.reviewCount && (
          <div className="flex items-center mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(parseFloat(course.ratingValue!))
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">
              {course.ratingValue} ({course.reviewCount} avaliações)
            </span>
          </div>
        )}

        {/* Botão de matrícula */}
        <Link
          href={course.enrollmentUrl || course.url}
          target={course.enrollmentUrl ? "_blank" : "_self"}
          className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 text-center block"
        >
          {course.enrollmentUrl ? "Matricular-se Agora" : "Ver Detalhes"}
        </Link>
      </div>
    </div>
  );
}
