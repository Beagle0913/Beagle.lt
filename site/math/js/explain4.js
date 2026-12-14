/* Maths trainer: notes for the Task B exercise types (uses X from explain.js). */
Object.assign(EXPLAIN, {
  dydiff: {
    en: X(`The differential dy = y′(x₀)·Δx is the change of the tangent line. For a small Δx it is close to the true change Δy.`,
      [`Find y′(x₀).`, `Multiply by Δx: dy.`, `Δy = y(x₀ + Δx) − y(x₀) needs the function itself, not the derivative.`, `To approximate a value: y(x₀) + dy.`],
      `Mixing up dy and Δy. They are close but not equal.`,
      `dy and Δy should agree to the first digits when Δx is small.`),
    lt: X(`Diferencialas dy = y′(x₀)·Δx yra liestinės pokytis. Kai Δx mažas, jis artimas tikram pokyčiui Δy.`,
      [`Raskite y′(x₀).`, `Padauginkite iš Δx: gauname dy.`, `Δy = y(x₀ + Δx) − y(x₀) skaičiuojamas pačia funkcija, o ne išvestine.`, `Apytikslei reikšmei: y(x₀) + dy.`],
      `Painioti dy ir Δy. Jie artimi, bet nelygūs.`,
      `Kai Δx mažas, dy ir Δy turi sutapti pirmaisiais skaitmenimis.`)
  },
  lhop: {
    en: X(`For 0/0 or ∞/∞ the limit of f/g equals the limit of f′/g′, if that one exists.`,
      [`Substitute and name the form. Only 0/0 and ∞/∞ allow the rule.`, `Differentiate the top and the bottom separately.`, `Substitute again. Still 0/0 or ∞/∞? Repeat.`],
      `Using the quotient rule on f/g. Here the top and the bottom are differentiated on their own.`,
      `Compare with a calculator at a point very close to the limit point.`),
    lt: X(`Kai neapibrėžtumas 0/0 arba ∞/∞, f/g riba lygi f′/g′ ribai, jei ši egzistuoja.`,
      [`Įstatykite ir įvardinkite neapibrėžtumą. Taisyklė tinka tik 0/0 ir ∞/∞.`, `Atskirai diferencijuokite skaitiklį ir vardiklį.`, `Vėl įstatykite. Dar 0/0 ar ∞/∞? Kartokite.`],
      `Taikyti dalmens išvestinės taisyklę. Čia skaitiklis ir vardiklis diferencijuojami atskirai.`,
      `Palyginkite su skaičiuotuvu taške, labai artimame ribos taškui.`)
  },
  gpoly: {
    en: X(`A graph is read from the signs of y′ and y″. Where y′ goes + to −, there is a maximum; − to +, a minimum. Where y″ changes sign, there is an inflection point.`,
      [`D(y), then solve y′ = 0 and draw the sign chart.`, `Substitute the critical x into y for the extremum values.`, `Solve y″ = 0 and check the sign changes.`, `Limits at the ends of the domain.`],
      `Putting x into y′ instead of y for the value of the extremum.`,
      `Between a maximum and the next minimum the function must be decreasing.`),
    lt: X(`Grafikas skaitomas iš y′ ir y″ ženklų. Kur y′ keičiasi iš + į −, yra maksimumas; iš − į +, minimumas. Kur y″ keičia ženklą, yra vingio taškas.`,
      [`D(y), tada y′ = 0 ir y′ ženklų lentelė.`, `Kritinį x įstatykite į y ekstremumo reikšmei rasti.`, `Išspręskite y″ = 0 ir patikrinkite ženklo pokytį.`, `Ribos apibrėžimo srities galuose.`],
      `Ekstremumo reikšmei x įstatyti į y′, o ne į y.`,
      `Tarp maksimumo ir kito minimumo funkcija turi mažėti.`)
  },
  grational: {
    en: X(`For a fraction, the points where the denominator is 0 are excluded from D(y), and they split the sign chart. Near them the function runs to ±∞.`,
      [`D(y): solve denominator = 0.`, `y′ = 0 (only the numerator of y′) and the sign chart, with the excluded points marked.`, `Value of y at the extremum.`, `One-sided limits at the excluded points, limit at ±∞.`],
      `Wrong sign of the one-sided limit: check the sign of each factor on that side.`,
      `The graph cannot cross an asymptote, so the extremum lies between the excluded points.`),
    lt: X(`Trupmenai taškai, kuriuose vardiklis lygus 0, nepriklauso D(y) ir dalija ženklų lentelę. Prie jų funkcija artėja prie ±∞.`,
      [`D(y): išspręskite vardiklis = 0.`, `y′ = 0 (tik y′ skaitiklis) ir ženklų lentelė, pažymėjus netenkančius taškus.`, `y reikšmė ekstremume.`, `Vienpusės ribos neapibrėžtumo taškuose ir riba, kai x → ±∞.`],
      `Neteisingas vienpusės ribos ženklas: patikrinkite kiekvieno daugiklio ženklą toje pusėje.`,
      `Grafikas nekerta asimptotės, todėl ekstremumas yra tarp netenkančių taškų.`)
  },
  gexpln: {
    en: X(`Same scheme as for polynomials, with eˣ and ln x. First the domain: ln x needs x > 0. Then y′ = 0, the sign chart and the limits at the ends of the domain.`,
      [`D(y).`, `Differentiate (product or quotient rule) and solve y′ = 0. ln x = k gives x = eᵏ.`, `Sign chart: max or min, then y there.`, `Limits at the ends: eˣ beats every power of x, every power of x beats ln x.`],
      `Forgetting that x must be positive, or forgetting the factor eˣ is never 0.`,
      `Check the limit by trying very large (or very small positive) x on a calculator.`),
    lt: X(`Ta pati schema kaip daugianariams, tik su eˣ ir ln x. Pirma sritis: ln x reikia x > 0. Tada y′ = 0, ženklų lentelė ir ribos srities galuose.`,
      [`D(y).`, `Diferencijuokite (sandaugos ar dalmens taisyklė) ir išspręskite y′ = 0. Iš ln x = k gauname x = eᵏ.`, `Ženklų lentelė: maksimumas ar minimumas, tada y toje vietoje.`, `Ribos galuose: eˣ įveikia bet kurį x laipsnį, bet kuris x laipsnis įveikia ln x.`],
      `Pamiršti, kad x turi būti teigiamas, arba kad daugiklis eˣ niekada nelygus 0.`,
      `Ribą patikrinkite skaičiuotuvu su labai dideliu (ar labai mažu teigiamu) x.`)
  }
});
