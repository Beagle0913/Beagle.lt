/* Maths trainer: Lithuanian side of the exercise types of topics 12-13.
   The generators t4dydiff, t4lhop, t4gpoly, t4grat, t4gexpln live in gen4.js and are called here with g = 1:
   they hold the Lithuanian text next to the English text and draw the random numbers in one place. */
regLT('dydiff', 'Diferencialas dy ir pokytis Δy',
  'dy = y′(x₀)·Δx yra liestinės pokytis; kai Δx mažas, jis apytiksliai lygus tikram pokyčiui Δy = y(x₀ + Δx) − y(x₀). Apytikslei reikšmei imame y(x₀ + Δx) ≈ y(x₀) + dy, parinkę x₀, kuriame y apskaičiuoti lengva.',
  () => t4dydiff(1));
regLT('lhop', 'Liopitalio taisyklė: 0/0 ir ∞/∞',
  'Jei įstatę gauname 0/0 arba ∞/∞, tai lim f/g = lim f′/g′ (skaitiklį ir vardiklį diferencijuojame atskirai, ne kaip dalinį), jei nauja riba egzistuoja. Jei vėl gauname 0/0 ar ∞/∞, kartojame. Prieš kiekvieną žingsnį patikrinkite neapibrėžtumo tipą.',
  () => t4lhop(1));
regLT('gpoly', 'Kubinės funkcijos grafikas',
  'Kurso schema: 1) D(y); 2) y′ = 0 ir y′ ženklų lentelė (iš + į − – maksimumas, iš − į + – minimumas); 3) y″ = 0, y″ ženklo pokytis rodo vingio tašką; 4) ribos apibrėžimo srities galuose. Užrašykite ženklų lentelę: ji viską nulemia.',
  () => t4gpoly(1));
regLT('grational', 'Racionaliosios funkcijos grafikas',
  'Kurso schema: D(y) (vardiklis negali būti 0); y′ = 0 ir ženklų lentelė (netenkantys taškai taip pat dalija intervalus); reikšmės ekstremumuose; vienpusės ribos neapibrėžtumo taškuose (vertikaliosios asimptotės) ir ribos, kai x → ±∞ (horizontalioji asimptotė).',
  () => t4grat(1));
regLT('gexpln', 'Funkcijos su eˣ ir ln x',
  'Kurso schema su naujomis išvestinėmis: (eˣ)′ = eˣ, (ln x)′ = 1/x. Pirma apibrėžimo sritis (ln x reikia x > 0, trupmenai – nenulinio vardiklio), tada y′ = 0 ir ženklų lentelė, tada ribos srities galuose; eˣ įveikia bet kurį x laipsnį, bet kuris x laipsnis įveikia ln x.',
  () => t4gexpln(1));
