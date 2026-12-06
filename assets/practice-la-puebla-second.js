/** Bloques del 04/12 y calificación de 0 a 10 por supuesto del anuncio del 03/12. */
export function scoreLaPueblaRectified(firstAnswers, secondAnswers, substitutions = {}) {
  const pointsTenths = (hits, misses) => Math.max(0,4*hits-misses);
  const part = (answers, swaps) => {
    if (!Array.isArray(answers) || answers.length !== 30 || Array.from(answers).some(a => !['correct','wrong','blank'].includes(a))) {
      throw new RangeError('Cada supuesto requiere 25 titulares y 5 reservas');
    }
    if (!Array.isArray(swaps) || swaps.length > 5) throw new RangeError('Máximo de cinco sustituciones por supuesto');
    const effective = answers.slice(0,25), questions = new Set(), reserves = new Set();
    for (const {question,reserve} of swaps) {
      if (!Number.isInteger(question) || question<1 || question>25 ||
          !Number.isInteger(reserve) || reserve<1 || reserve>5 ||
          questions.has(question) || reserves.has(reserve)) {
        throw new RangeError('Titular o reserva repetido o fuera de su supuesto');
      }
      questions.add(question); reserves.add(reserve);
      effective[question-1] = answers[24+reserve];
    }
    const hits = effective.filter(a => a === 'correct').length;
    const misses = effective.filter(a => a === 'wrong').length;
    return {hits,misses,blank:25-hits-misses,score:pointsTenths(hits,misses)/10,substitutions:swaps.length};
  };
  const first = part(firstAnswers, substitutions.A ?? []);
  const second = part(secondAnswers, substitutions.B ?? []);
  const mean = (pointsTenths(first.hits,first.misses)+pointsTenths(second.hits,second.misses))/20;
  return {first,second,mean,passes:mean>=5,substitutions:first.substitutions+second.substitutions};
}
