function validarBandeira(numeroCartao) {
  const numero = numeroCartao.replace(/\D/g, '');

  if (!numero || numero.length < 4) {
    return null;
  }

  // Elo (check first due to overlap with Visa on 4xxx)
  const eloRanges = [
    '4011', '4312', '4389', '4514', '4576', '5041', '5066', '5067',
    '509', '6277', '6362', '6363', '650', '651', '652', '653', '654', '655', '656'
  ];
  for (const range of eloRanges) {
    if (numero.startsWith(range)) {
      return 'Elo';
    }
  }

  // Hipercard - starts with 6062
  if (numero.startsWith('6062')) {
    return 'Hipercard';
  }

  // Visa - starts with 4
  if (numero.startsWith('4')) {
    return 'Visa';
  }

  // MasterCard - 51-55 or 2221-2720
  const doisDigitos = parseInt(numero.substring(0, 2), 10);
  const quatroDigitos = parseInt(numero.substring(0, 4), 10);

  if ((doisDigitos >= 51 && doisDigitos <= 55) || (quatroDigitos >= 2221 && quatroDigitos <= 2720)) {
    return 'MasterCard';
  }

  // American Express - starts with 34 or 37
  if (numero.startsWith('34') || numero.startsWith('37')) {
    return 'American Express';
  }

  // Discover - 6011, 65, or 644-649
  const tresDigitos = parseInt(numero.substring(0, 3), 10);
  if (numero.startsWith('6011') || numero.startsWith('65') || (tresDigitos >= 644 && tresDigitos <= 649)) {
    return 'Discover';
  }

  return null;
}

module.exports = { validarBandeira };

console.log(validarBandeira('6011 2505 1165 6915'));

