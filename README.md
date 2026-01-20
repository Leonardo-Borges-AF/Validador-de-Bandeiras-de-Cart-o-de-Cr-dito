# 💳 Validador de Bandeiras de Cartão de Crédito

Função JavaScript para identificar a bandeira de um cartão de crédito com base nos dígitos iniciais do número.

## 📋 Bandeiras Suportadas

| Bandeira | Número Inicial |
|----------|----------------|
| Visa | Começa com `4` |
| MasterCard | `51-55` ou `2221-2720` |
| Elo | `4011`, `4312`, `4389`, `509`, `6277`, etc. |
| American Express | `34` ou `37` |
| Discover | `6011`, `65` ou `644-649` |
| Hipercard | `6062` |

## 🚀 Uso

```javascript
const { validarBandeira } = require('./src/index.js');

validarBandeira('4111111111111111');    // 'Visa'
validarBandeira('5352115551242778');    // 'MasterCard'
validarBandeira('371449635398431');     // 'American Express'
validarBandeira('6011250511656915');    // 'Discover'
validarBandeira('6062825624254001');    // 'Hipercard'
validarBandeira('4011780000000000');    // 'Elo'
```

## ✨ Características

- Aceita números com ou sem espaços/hífens
- Detecta automaticamente a bandeira pelos dígitos iniciais
- Retorna `null` para cartões não reconhecidos

## 📂 Estrutura

```
├── src/
│   └── index.js    # Função validarBandeira
└── readme.md
```

## 🛠️ Executar

```bash
node src/index.js
```

