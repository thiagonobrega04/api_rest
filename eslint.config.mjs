import js from '@eslint/js';
import globals from 'globals';

export default [
  {
    // 1. Define os arquivos e o ambiente (Node)
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },

    // Usa as recomendações padrão do ESLint
    rules: {
      ...js.configs.recommended.rules,
      // REGRAS PERSONALIZADAS (Estilo Airbnb/Luiz Otávio)
      indent: ['error', 2], // Força 2 espaços (igual seu editorconfig)
      quotes: ['error', 'single'], // Força aspas simples
      semi: ['error', 'always'], // Força ponto e vírgula
      'no-unused-vars': 'warn', // Avisa se não usar uma variável
      'no-console': 'off', // Permite console.log para os exercícios
      'class-methods-use-this': 'off', // Essa regra exige que todo método de uma classe utilize a palavra-chave this.
      'import/first': 'off', // Outra que o Luiz costuma usar para evitar erros de ordem de import
      'comma-dangle': ['error', 'always-multiline'], // Vírgula no final de objetos/arrays

      // NOVAS REGRAS PARA ELIMINAR ESPAÇOS:
      'no-trailing-spaces': 'error', // Remove espaços invisíveis no fim das linhas
      'no-multi-spaces': 'error', // Impede múltiplos espaços seguidos (ex: const x =   "teste")

      // REGRAS PARA O ESPAÇO DO PONTO E VÍRGULA E OPERADORES:
      'semi-spacing': ['error', { 'before': false, 'after': true }], // Proíbe espaço ANTES do ;
      'space-infix-ops': 'error', // Garante espaço correto em volta do = (ex: x = y)
      'no-whitespace-before-property': 'error', // Proíbe espaço antes de propriedades
    },
  },
];
