/* Maths trainer: notes for the Task A exercise types (uses X from explain.js). */
Object.assign(EXPLAIN, {
  limsin: {
    en: X(`The one fact to use: sin u / u → 1 when u → 0. Everything else is bookkeeping, so that the same u stands on top and bottom.`,
      [`Check the form (usually 0/0).`, `Rewrite so that sin(u)/u appears, pulling the leftover numbers out in front.`, `Standard factors tend to 1; read off the number.`],
      `Dividing by the wrong thing: sin(3x)/(5x) is 3/5·sin(3x)/(3x), not 1/5 or 3.`,
      `Put x = 0.001 into a calculator (radians).`),
    lt: X(`Vienas faktas: sin u / u → 1, kai u → 0. Visa kita – apskaita, kad viršuje ir apačioje stovėtų tas pats u.`,
      [`Patikriname neapibrėžtumo tipą (dažniausiai 0/0).`, `Pertvarkome taip, kad atsirastų sin(u)/u, o likusius skaičius iškeliame į priekį.`, `Pagrindiniai daugikliai artėja prie 1; nuskaitome skaičių.`],
      `Dalyti iš netinkamo dydžio: sin(3x)/(5x) yra 3/5·sin(3x)/(3x), o ne 1/5 ar 3.`,
      `Skaičiuotuve įstatome x = 0,001 (radianais).`)
  },
  lime: {
    en: X(`The number e is the limit of (1 + 1/t)<sup>t</sup> when t → ∞. A power of the form 1<sup>∞</sup> is rewritten until this shape appears.`,
      [`Write the base as 1 + 1/t.`, `Write the exponent as k·t; the limit is e<sup>k</sup>.`, `For (e<sup>u</sup> − 1)/u and ln(1 + u)/u with u → 0 the limit is 1.`],
      `Forgetting the leftover factor in the exponent: (1 + 2/x)<sup>x</sup> tends to e<sup>2</sup>, not e.`,
      `Try a large x on a calculator and compare with e<sup>k</sup>.`),
    lt: X(`Skaičius e yra (1 + 1/t)<sup>t</sup> riba, kai t → ∞. Laipsnį, kurio forma 1<sup>∞</sup>, pertvarkome, kol atsiranda ši išraiška.`,
      [`Pagrindą užrašome kaip 1 + 1/t.`, `Rodiklį užrašome kaip k·t; riba lygi e<sup>k</sup>.`, `Reiškiniams (e<sup>u</sup> − 1)/u ir ln(1 + u)/u, kai u → 0, riba lygi 1.`],
      `Pamiršti likusį daugiklį rodiklyje: (1 + 2/x)<sup>x</sup> artėja prie e<sup>2</sup>, o ne e.`,
      `Skaičiuotuve išbandome didelį x ir lyginame su e<sup>k</sup>.`)
  }
});
