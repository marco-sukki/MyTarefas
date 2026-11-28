// Tema central do app: vermelho e preto.
// Para mudar a cara do app inteiro, altere as cores aqui.
export const colors = {
  // fundos (do mais escuro ao mais claro)
  bg: '#0A0A0B',
  surface: '#151517',
  surfaceAlt: '#1D1D20',
  border: '#2B2B30',

  // vermelho da marca
  primary: '#E11D2E',
  primaryDark: '#9F1220',
  primaryLight: '#FF4D5A',

  // textos
  text: '#F4F4F5',
  textMuted: '#A1A1AA',
  placeholder: '#71717A',

  // estados (status e prioridade das tarefas)
  success: '#22C55E',
  warning: '#F59E0B',
  info: '#60A5FA',
  white: '#FFFFFF',
};

// Sombra com brilho vermelho para botões de destaque
export const glow = {
  shadowColor: '#E11D2E',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.45,
  shadowRadius: 12,
  elevation: 8,
};

// Sombra suave para cards
export const cardShadow = {
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.5,
  shadowRadius: 8,
  elevation: 5,
};
