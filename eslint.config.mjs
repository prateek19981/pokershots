import pluginJs from '@eslint/js'
import pluginTs from 'typescript-eslint'
import pluginReactNative from 'eslint-plugin-react-native'
import pluginReact from 'eslint-plugin-react'
import pluginReactHooks from 'eslint-plugin-react-hooks'
import pluginStylistic from '@stylistic/eslint-plugin'
import eslintPrettier from 'eslint-plugin-prettier'
import { fixupPluginRules } from '@eslint/compat'
import globals from 'globals'

import { Types } from './app/types/index.mjs'

export default [
  {
    files: ['**/*.{js,mjs,ts,tsx}']
  },
  {
    ignores: ['ios/*', 'android/*', 'node_modules/*', '**/*.yml']
  },
  {
    languageOptions: {
      globals: {
        ...globals.node,
        ...Types
      },
      parserOptions: {
        project: './tsconfig.json',
        ecmaFeatures: {
          jsx: true
        }
      }
    }
  },
  pluginJs.configs.recommended,
  ...pluginTs.configs.recommended,
  {
    plugins: {
      'react': fixupPluginRules(pluginReact),
      'react-native': fixupPluginRules(pluginReactNative),
      'react-hooks': fixupPluginRules(pluginReactHooks),
      'stylistic': fixupPluginRules(pluginStylistic),
      'prettier': fixupPluginRules(eslintPrettier)
    }
  },
  {
    rules: {
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/ban-ts-ignore': 'off',
      '@typescript-eslint/ban-tslint-comment': 'error',
      '@typescript-eslint/default-param-last': 'error',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-member-accessibility': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'warn',
      '@typescript-eslint/no-empty-object-type': 'off',
      '@typescript-eslint/no-empty-function': 'warn',
      '@typescript-eslint/no-empty-interface': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-shadow': 'warn',
      '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'error',
      '@typescript-eslint/no-unused-expressions': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-use-before-define': 'warn',
      '@typescript-eslint/no-var-requires': 'off',
      '@typescript-eslint/prefer-find': 'error',
      '@typescript-eslint/prefer-for-of': 'error',
      '@typescript-eslint/prefer-optional-chain': 'off',
      'arrow-body-style': ['error', 'as-needed'],
      'arrow-spacing': 'error',
      'brace-style': 'off',
      'comma-dangle': 'warn',
      'comma-spacing': 'error',
      'curly': 'off',
      'dot-notation': 'error',
      'func-call-spacing': ['error', 'never'],
      'func-style': ['off', 'expression'],
      'generator-star-spacing': 'warn',
      'key-spacing': 'error',
      'keyword-spacing': 'error',
      'multiline-ternary': ['warn', 'always-multiline'],
      'no-empty': 'warn',
      'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],
      // 'no-unused-vars': 'off',
      'no-trailing-spaces': 'error',
      'no-undef': 'error',
      'no-unexpected-multiline': 'warn',
      'no-use-before-define': 'warn',
      'padded-blocks': 'off',
      'prefer-arrow-callback': 'warn',
      'quote-props': ['error', 'consistent'],
      'quotes': ['error', 'single'],
      'react-hooks/exhaustive-deps': 'warn',
      'react-native/no-color-literals': 'error',
      'react-native/no-inline-styles': 'error',
      'react-native/no-raw-text': ['error', { skip: ['CustomFastText', 'CustomText', 'CustomReanimatedText'] }],
      'react-native/no-single-element-style-arrays': 'error',
      'react-native/no-unused-styles': 'error',
      'react-native/sort-styles': 'off',
      'react/no-unescaped-entities': 'error',
      'react/prop-types': 'off',
      'react/self-closing-comp': 'error',
      'require-await': 'error',
      'require-yield': 'error',
      'semi': ['error', 'never'],
      'space-before-function-paren': 'off',
      'space-infix-ops': 'error',
      'stylistic/indent': ['error', 2],
      'stylistic/member-delimiter-style': ['error', { multiline: { delimiter: 'none' } }],
      'stylistic/type-annotation-spacing': 'error'
    }
  },
  {
    // enable the rule specifically for TypeScript files
    files: ['**/*.{ts,tsx}'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'off'
    }
  },
]
