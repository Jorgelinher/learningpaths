// Sistema de Certificados para LearningPaths
// Genera certificados verificables sin necesidad de backend

import { Certificate, UserProgress } from '@/types';

// Función para generar un ID único de certificado
export function generateCertificateId(userId: string, pathId: string, completedAt: string): string {
  const data = `${userId}-${pathId}-${completedAt}`;
  return btoa(data).replace(/[^a-zA-Z0-9]/g, '').substring(0, 16);
}

// Función para verificar si un usuario puede obtener un certificado
export function canIssueCertificate(progress: UserProgress): boolean {
  return (
    progress.completionPercentage >= 100 &&
    !progress.certificateIssued
  );
}

// Función para generar un certificado
export function generateCertificate(
  userId: string,
  pathId: string,
  pathTitle: string,
  studentName: string,
  score: number
): Certificate {
  const now = new Date().toISOString();
  const certificateId = generateCertificateId(userId, pathId, now);
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://learningpaths.io';

  return {
    id: certificateId,
    userId,
    pathId,
    pathTitle,
    studentName,
    issuedAt: now,
    completedAt: now,
    score,
    verificationUrl: `${baseUrl}/certificados/${certificateId}`,
    downloadUrl: `${baseUrl}/api/certificados/${certificateId}/download`,
    linkedinShareUrl: generateLinkedInShareUrl(certificateId, pathTitle, studentName)
  };
}

// Función para generar URL de LinkedIn
function generateLinkedInShareUrl(certificateId: string, pathTitle: string, studentName: string): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://learningpaths.io';
  const verificationUrl = `${baseUrl}/certificados/${certificateId}`;
  
  const text = `¡Acabo de completar el curso "${pathTitle}" en LearningPaths! 🎓\n\nVerifica mi certificado: ${verificationUrl}\n\n#LearningPaths #EducacionGratuita #DesarrolloWeb`;
  
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(verificationUrl)}&title=${encodeURIComponent(text)}`;
}

// Función para guardar certificado en localStorage
export function saveCertificate(certificate: Certificate): void {
  const certificates = getCertificates();
  certificates.push(certificate);
  localStorage.setItem('learningpaths_certificates', JSON.stringify(certificates));
}

// Función para obtener todos los certificados del usuario
export function getCertificates(): Certificate[] {
  const stored = localStorage.getItem('learningpaths_certificates');
  return stored ? JSON.parse(stored) : [];
}

// Función para obtener un certificado específico por ID
export function getCertificateById(certificateId: string): Certificate | null {
  const certificates = getCertificates();
  return certificates.find(cert => cert.id === certificateId) || null;
}

// Función para verificar un certificado (pública)
export function verifyCertificate(certificateId: string): {
  isValid: boolean;
  certificate?: Certificate;
  error?: string;
} {
  const certificate = getCertificateById(certificateId);
  
  if (!certificate) {
    return {
      isValid: false,
      error: 'Certificado no encontrado'
    };
  }

  // Verificar que el certificado no sea muy antiguo (opcional)
  const issuedDate = new Date(certificate.issuedAt);
  const now = new Date();
  const daysDiff = (now.getTime() - issuedDate.getTime()) / (1000 * 3600 * 24);
  
  if (daysDiff > 365) { // Certificado expirado después de 1 año
    return {
      isValid: false,
      error: 'Certificado expirado'
    };
  }

  return {
    isValid: true,
    certificate
  };
}

// Función para generar PDF del certificado (simulada)
export function generateCertificatePDF(certificate: Certificate): string {
  // En una implementación real, usarías una librería como jsPDF
  // Por ahora, retornamos una URL simulada
  return `data:application/pdf;base64,${btoa(JSON.stringify(certificate))}`;
}

// Función para actualizar el progreso cuando se emite un certificado
export function markCertificateAsIssued(userId: string, pathId: string): void {
  const progressKey = `learningpaths_progress_${userId}_${pathId}`;
  const progressData = localStorage.getItem(progressKey);
  
  if (progressData) {
    const progress: UserProgress = JSON.parse(progressData);
    progress.certificateIssued = true;
    localStorage.setItem(progressKey, JSON.stringify(progress));
  }
}

// Función para obtener estadísticas de certificados
export function getCertificateStats(userId: string): {
  totalCertificates: number;
  certificatesByPath: { [pathId: string]: number };
  averageScore: number;
  latestCertificate?: Certificate;
} {
  const certificates = getCertificates().filter(cert => cert.userId === userId);
  
  const certificatesByPath: { [pathId: string]: number } = {};
  let totalScore = 0;
  
  certificates.forEach(cert => {
    certificatesByPath[cert.pathId] = (certificatesByPath[cert.pathId] || 0) + 1;
    totalScore += cert.score;
  });

  return {
    totalCertificates: certificates.length,
    certificatesByPath,
    averageScore: certificates.length > 0 ? totalScore / certificates.length : 0,
    latestCertificate: certificates.length > 0 ? certificates[certificates.length - 1] : undefined
  };
}

// Función para validar datos del certificado
export function validateCertificateData(
  userId: string,
  pathId: string,
  pathTitle: string,
  studentName: string,
  score: number
): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!userId || userId.trim() === '') {
    errors.push('ID de usuario requerido');
  }

  if (!pathId || pathId.trim() === '') {
    errors.push('ID de ruta requerido');
  }

  if (!pathTitle || pathTitle.trim() === '') {
    errors.push('Título de la ruta requerido');
  }

  if (!studentName || studentName.trim() === '') {
    errors.push('Nombre del estudiante requerido');
  }

  if (typeof score !== 'number' || score < 0 || score > 100) {
    errors.push('Puntuación debe ser un número entre 0 y 100');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Función para exportar certificados (backup)
export function exportCertificates(): string {
  const certificates = getCertificates();
  return JSON.stringify(certificates, null, 2);
}

// Función para importar certificados (restore)
export function importCertificates(jsonData: string): { success: boolean; error?: string } {
  try {
    const certificates = JSON.parse(jsonData);
    
    // Validar estructura
    if (!Array.isArray(certificates)) {
      return { success: false, error: 'Formato de datos inválido' };
    }

    // Validar cada certificado
    for (const cert of certificates) {
      if (!cert.id || !cert.userId || !cert.pathId) {
        return { success: false, error: 'Certificado con datos incompletos' };
      }
    }

    localStorage.setItem('learningpaths_certificates', JSON.stringify(certificates));
    return { success: true };
  } catch (error) {
    return { success: false, error: 'Error al parsear los datos' };
  }
}
