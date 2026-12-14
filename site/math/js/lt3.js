/* Maths trainer: Lithuanian exercise types, topics 10-13 (Task A). Top-level names start with t3.
   The generators are shared with gen3.js (t3<id>(T)); only the texts are here. */
const t3LT = {
  find: s => `Apskaičiuokite ${s}.`, number: 'skaičius =', limit: 'riba =', limE: 'riba = e^', wh: 'čia',
  formsS: ['0/0', '∞/∞', '0·∞', t3form1, 'skaičius'],
  ls1q: `Įstatę ${I('x')} = 0 gauname neapibrėžtumą:`, ls1h: 'Kas šioje išraiškoje artėja prie 0, o kas prie ∞?',
  s00: 'Skaitiklis ir vardiklis artėja prie 0: neapibrėžtumas 0/0.', s0inf: `${I('x')} → 0, o ctg → ∞: neapibrėžtumas 0·∞.`,
  ls2q: (f, std) => `Pertvarkykite ${f} = (skaičius)·${std}, naudodami pagrindines ribas. Skaičius prieš skliaustą:`,
  ls2h: ['Vardiklį padarykite lygų sinuso argumentui: padauginkite ir padalykite iš tinkamų skaičių.',
    'Iškelkite skaičius taip, kad atsirastų sin(ax)/(ax) ir (bx)/sin(bx); abi pagrindinės ribos lygios 1.',
    'tg = sin/cos. Sudarykite sin(ax)/(ax); cos(ax) → 1.',
    'Pažymėkite t = arcsin(ax). Tada ax = sin t ir t → 0, todėl arcsin(ax)/(ax) = t/sin t → 1.',
    'Naudokite 1 − cos u = 2 sin²(u/2), tada sudarykite sin(ax/2)/(ax/2) kvadratu.',
    'ctg = cos/sin. Sudarykite (ax)/sin(ax); cos(ax) → 1.',
    'Iš vardiklio iškelkite x, tada sudarykite sin(ax)/(ax).'],
  ls3q: 'Riba lygi:', ls3h: 'Kiekvienas pagrindinis daugiklis artėja prie 1; į likusią dalį įstatykite x = 0.',
  le1q: 'Įstatę ribos reikšmę gauname neapibrėžtumą:', le1h: 'Prie ko artėja pagrindas ir prie ko laipsnio rodiklis?', le1s: 'Pagrindas artėja prie 1, o rodiklis prie ∞: neapibrėžtumas 1<sup>∞</sup>.',
  le1sB: 'Ir skaitiklis, ir vardiklis artėja prie 0: neapibrėžtumas 0/0.',
  le2q: `Pagrindą užrašykite kaip 1 + 1/${I('t')}, kad išraiška taptų ((1 + 1/${I('t')})<sup>${I('t')}</sup>)<sup>${I('k')}</sup>, kai ${I('t')} → ∞. Tada riba lygi e<sup>${I('k')}</sup>. Raskite ${I('k')}.`,
  le2h: ['Pažymėkite t = x/a, tada a/x = 1/t; rodiklį išreikškite per t.', 'Pažymėkite t = 1/(ax); rodiklį b/x išreikškite per t.', 'Užrašykite (x + c)/(x + d) = 1 + (c − d)/(x + d) ir t = (x + d)/(c − d).', 'Užrašykite 1 − a/x = 1 + 1/t su t = −x/a.'],
  le3q: 'Naudokite mažų dydžių ekvivalentumą: kai u mažas, e<sup>u</sup> − 1 ir ln(1 + u) elgiasi kaip u. Riba lygi:',
  le3h: ['e<sup>ax</sup> − 1 pakeiskite pagrindine riba (e<sup>u</sup> − 1)/u → 1, kai u = ax.', 'ln(1 + ax) pakeiskite pagrindine riba ln(1 + u)/u → 1, kai u = ax.']
};
regLT('limsin', 'Riba sin x / x ir giminingos',
  'Pagrindinė riba: sin u / u → 1, kai u → 0. Išraišką pertvarkykite taip, kad sinuso argumentas stovėtų ir vardiklyje. Likusius skaičius iškelkite prieš trupmeną; pagrindiniai daugikliai artėja prie 1.',
  () => t3limsin(t3LT));
regLT('lime', 'Skaičius e ir neapibrėžtumas 1<sup>∞</sup>',
  'Neapibrėžtumas 1<sup>∞</sup> sprendžiamas pagal ribą (1 + 1/t)<sup>t</sup> → e, kai t → ∞. Pagrindą užrašykite kaip 1 + 1/t, o rodiklį kaip k·t: riba lygi e<sup>k</sup>. Prie 0 reiškiniai e<sup>u</sup> − 1 ir ln(1 + u) elgiasi kaip u.',
  () => t3lime(t3LT));
