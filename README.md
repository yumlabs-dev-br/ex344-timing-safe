# Migrar Comparação de Tokens para Timing-Safe

## Objetivo

API que compara tokens de reset de senha com === (vulnerável a timing attack). Migre para crypto.timingSafeEqual() com Buffer e testes demonstrando a diferença.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
