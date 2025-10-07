// Página de verificación de certificados
import { notFound } from 'next/navigation';
import { verifyCertificate } from '@/lib/certificateManager';

interface CertificatePageProps {
  params: {
    id: string;
  };
}

export default function CertificatePage({ params }: CertificatePageProps) {
  const { id } = params;
  const verification = verifyCertificate(id);

  if (!verification.isValid) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">❌</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Certificado No Válido
          </h1>
          <p className="text-gray-600 mb-6">
            {verification.error || 'El certificado no pudo ser verificado'}
          </p>
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            Volver a LearningPaths
          </a>
        </div>
      </div>
    );
  }

  const certificate = verification.certificate!;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <a href="/" className="text-2xl font-bold text-blue-600">
                LearningPaths
              </a>
            </div>
            <div className="flex items-center space-x-4">
              <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                ✓ Verificado
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido del certificado */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header del certificado */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-12 text-white text-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-3xl">🎓</span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Certificado de Completación</h1>
            <p className="text-blue-100">LearningPaths - Educación Gratuita en Español</p>
          </div>

          {/* Contenido del certificado */}
          <div className="px-8 py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                Se certifica que
              </h2>
              <h3 className="text-3xl font-bold text-blue-600 mb-4">
                {certificate.studentName}
              </h3>
              <p className="text-lg text-gray-600 mb-6">
                ha completado exitosamente el curso
              </p>
              <h4 className="text-2xl font-semibold text-gray-900 mb-2">
                {certificate.pathTitle}
              </h4>
              <p className="text-gray-600">
                con una puntuación de <span className="font-semibold text-green-600">{certificate.score}%</span>
              </p>
            </div>

            {/* Detalles del certificado */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Fecha de Completación</h5>
                <p className="text-gray-600">
                  {new Date(certificate.completedAt).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Fecha de Emisión</h5>
                <p className="text-gray-600">
                  {new Date(certificate.issuedAt).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">ID del Certificado</h5>
                <p className="text-gray-600 font-mono text-sm">{certificate.id}</p>
              </div>
              
              <div className="bg-gray-50 p-6 rounded-lg">
                <h5 className="font-semibold text-gray-900 mb-2">Puntuación Final</h5>
                <p className="text-gray-600 font-semibold text-lg">{certificate.score}%</p>
              </div>
            </div>

            {/* Acciones */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={certificate.downloadUrl}
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
              >
                📄 Descargar PDF
              </a>
              
              <a
                href={certificate.linkedinShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
              >
                💼 Compartir en LinkedIn
              </a>
            </div>
          </div>

          {/* Footer del certificado */}
          <div className="bg-gray-50 px-8 py-6 border-t">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">
                Este certificado es verificado digitalmente y puede ser compartido públicamente
              </p>
              <p className="text-xs text-gray-500">
                Verificado el {new Date().toLocaleDateString('es-ES')} • 
                ID: {certificate.id}
              </p>
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 mb-4">
            ¿Quieres obtener más certificados? Explora nuestras rutas de aprendizaje gratuitas.
          </p>
          <a
            href="/rutas"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
          >
            Ver Todas las Rutas
          </a>
        </div>
      </div>
    </div>
  );
}
