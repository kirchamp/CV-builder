import type { ResumeData, ThemeConfig } from '../types/resume';
import { sampleResumeData, initialThemeConfig } from '../data/sampleResume';

const STORAGE_KEY_RESUME = 'procv_resume_data_v1';
const STORAGE_KEY_THEME = 'procv_theme_config_v1';

export function saveToLocalStorage(data: ResumeData, theme: ThemeConfig) {
  try {
    localStorage.setItem(STORAGE_KEY_RESUME, JSON.stringify(data));
    localStorage.setItem(STORAGE_KEY_THEME, JSON.stringify(theme));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
}

export function loadFromLocalStorage(): { data: ResumeData; theme: ThemeConfig } {
  try {
    const savedResume = localStorage.getItem(STORAGE_KEY_RESUME);
    const savedTheme = localStorage.getItem(STORAGE_KEY_THEME);

    return {
      data: savedResume ? JSON.parse(savedResume) : sampleResumeData,
      theme: savedTheme ? JSON.parse(savedTheme) : initialThemeConfig,
    };
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return {
      data: sampleResumeData,
      theme: initialThemeConfig,
    };
  }
}

export function exportToJsonFile(data: ResumeData, theme: ThemeConfig) {
  const exportPayload = {
    version: '1.0',
    exportDate: new Date().toISOString(),
    resume: data,
    theme: theme,
  };

  const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
    JSON.stringify(exportPayload, null, 2)
  )}`;
  const downloadAnchor = document.createElement('a');
  const sanitizedName = (data.personalInfo.fullName || 'resume')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '_');
  downloadAnchor.setAttribute('href', jsonString);
  downloadAnchor.setAttribute('download', `${sanitizedName}_cv_data.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function importFromJsonFile(file: File): Promise<{ data: ResumeData; theme: ThemeConfig }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result as string;
        const parsed = JSON.parse(text);

        if (parsed.resume) {
          resolve({
            data: parsed.resume,
            theme: parsed.theme || initialThemeConfig,
          });
        } else if (parsed.personalInfo) {
          // Direct ResumeData object fallback
          resolve({
            data: parsed as ResumeData,
            theme: initialThemeConfig,
          });
        } else {
          reject(new Error('Invalid resume JSON format'));
        }
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = (err) => reject(err);
    reader.readAsText(file);
  });
}
