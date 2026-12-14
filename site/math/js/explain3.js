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

Object.assign(EXPLAIN, {
  dtable: {
    en: X(`A derivative of a sum, a product or a quotient is built from the derivatives of the pieces, using the table and three rules.`,
      [`Differentiate every basic function with the table.`, `Sum: term by term. Product: (fg)′ = f′g + fg′. Quotient: (f′g − fg′)/g².`, `Substitute the point at the end.`],
      `(fg)′ = f′g′ is wrong. In the quotient the order in the numerator matters: f′g first, then minus fg′, and the denominator is g squared.`,
      `A sign, a missing ln a or a forgotten square shows up if you compare with a rough slope at a nearby point.`),
    lt: X(`Sumos, sandaugos ar dalmens išvestinė sudaroma iš dalių išvestinių, naudojant lentelę ir tris taisykles.`,
      [`Kiekvieną pagrindinę funkciją diferencijuojame pagal lentelę.`, `Suma – narys po nario. Sandauga: (fg)′ = f′g + fg′. Dalmuo: (f′g − fg′)/g².`, `Tašką įstatome pačioje pabaigoje.`],
      `(fg)′ = f′g′ yra klaida. Dalmens skaitiklyje svarbi tvarka: pirma f′g, tada minus fg′, o vardiklis – g kvadratu.`,
      `Ženklo klaida, pamirštas ln a ar kvadratas išryškėja palyginus su apytiksliu nuolydžiu netoli taško.`)
  },
  dchain: {
    en: X(`A function inside a function is differentiated from the outside in: the outer derivative at the inner function, times the derivative of the inner one.`,
      [`Name the inner function u and the outer function F.`, `Write F′(u), leaving u as it is.`, `Multiply by u′; then substitute the point.`],
      `Forgetting u′. For (cos u)′ the minus sign is easy to lose as well.`,
      `If the inner function is a straight line ax + b, the answer must contain the factor a.`),
    lt: X(`Funkciją funkcijoje diferencijuojame iš išorės į vidų: išorinės funkcijos išvestinė, paskaičiuota vidinėje funkcijoje, padauginta iš vidinės išvestinės.`,
      [`Vidinę funkciją pavadiname u, išorinę – F.`, `Užrašome F′(u), paliekame u nepakeistą.`, `Dauginame iš u′; tada įstatome tašką.`],
      `Pamiršti u′. Skaičiuojant (cos u)′ taip pat lengva pamesti minusą.`,
      `Jei vidinė funkcija yra tiesė ax + b, atsakyme turi būti daugiklis a.`)
  },
  dhigher: {
    en: X(`A higher derivative is just the derivative of the previous one. After a few steps a pattern shows, which gives the n-th derivative.`,
      [`Write y′, y″, y‴ one after another, tidily.`, `Substitute the point into the one you need.`, `Spot the pattern: sign, factorial or product, power of the coefficient.`],
      `Sign pattern: (−1)<sup>n</sup> and (−1)<sup>n+1</sup> are different. Also n! and (n − 1)! are different, and a<sup>n</sup> must not be lost.`,
      `Test the formula with n = 1, 2, 3 against what you computed.`),
    lt: X(`Aukštesnė išvestinė yra tiesiog ankstesniosios išvestinė. Po kelių žingsnių atsiranda dėsningumas, kuris duoda n-ąją išvestinę.`,
      [`Nuosekliai ir tvarkingai užrašome y′, y″, y‴.`, `Į reikiamą įstatome tašką.`, `Pastebime dėsningumą: ženklą, faktorialą ar sandaugą, koeficiento laipsnį.`],
      `Ženklų dėsningumas: (−1)<sup>n</sup> ir (−1)<sup>n+1</sup> skiriasi. Taip pat n! ir (n − 1)! skiriasi, o a<sup>n</sup> negalima pamesti.`,
      `Formulę išbandome su n = 1, 2, 3 ir lyginame su paskaičiuotais rezultatais.`)
  },
  lhopform: {
    en: X(`L’Hôpital’s rule works for 0/0 and ∞/∞. The other forms are first turned into one of them.`,
      [`Name the form: 0·∞, 1<sup>∞</sup>, 0<sup>0</sup>.`, `A product f·g becomes f/(1/g). A power f<sup>g</sup> becomes e<sup>g·ln f</sup>.`, `Apply the rule (to the exponent for powers). For powers the answer is e to that limit.`],
      `Taking the limit of the exponent and forgetting the e<sup>…</sup>, or choosing a rewrite that makes the problem harder.`,
      `Try a number very close to the limit point on a calculator.`),
    lt: X(`Liopitalio taisyklė tinka neapibrėžtumams 0/0 ir ∞/∞. Kitus neapibrėžtumus pirmiausia paverčiame vienu iš jų.`,
      [`Įvardijame neapibrėžtumą: 0·∞, 1<sup>∞</sup>, 0<sup>0</sup>.`, `Sandauga f·g tampa f/(1/g). Laipsnis f<sup>g</sup> tampa e<sup>g·ln f</sup>.`, `Taikome taisyklę (laipsniams – rodikliui). Laipsnio riba lygi e šios ribos laipsniu.`],
      `Rasti rodiklio ribą ir pamiršti e<sup>…</sup> arba pasirinkti pertvarkymą, nuo kurio uždavinys tampa sunkesnis.`,
      `Skaičiuotuve išbandome skaičių labai arti ribos taško.`)
  }
});
