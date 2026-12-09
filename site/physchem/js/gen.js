/* The wording of the 24 problem generators, in Lithuanian and English. The numbers come from
   calc.js, so both languages give the same answer for the same random draw.
   render(i, lang, params) -> { tag, q, a, u, s: [steps], tol, abs }. The strings carry only
   <sub>, <sup> and <b> markup; ui.js turns them into elements. */
(function (PC) {
  'use strict';

  const E = PC.engine, C = PC.calc;

  const GAS = {
    lt: ['metano', 'anglies dioksido', 'deguonies', 'azoto'],
    en: ['methane', 'carbon dioxide', 'oxygen', 'nitrogen']
  };

  // One entry per generator, same order as calc.defs. Each language function gets
  // (p: drawn numbers, c: solved values, N: plain number, f: significant figures).
  const T = [
    { title: { lt: '1 · Kėlimo darbas', en: '1 · Lifting work' },
      lt: (p, c, N, f) => ({
        q: `Kiek energijos turi išeikvoti ${N(p.m)} g masės paukštis, kad pakiltų į ${N(p.h)} m aukštį? Atsakymą pateik džauliais (dydį be ženklo).`,
        s: [`w = m·g·h, masė kilogramais: ${N(c.kg)} kg`, `w = ${N(c.kg)} · 9,81 · ${N(p.h)} = ${f(c.a)} J`] }),
      en: (p, c, N, f) => ({
        q: `How much energy must a ${N(p.m)} g bird expend to rise to a height of ${N(p.h)} m? Give the answer in joules (the magnitude, no sign).`,
        s: [`w = m·g·h, mass in kilograms: ${N(c.kg)} kg`, `w = ${N(c.kg)} · 9.81 · ${N(p.h)} = ${f(c.a)} J`] }) },

    { title: { lt: '1 · Vidinės energijos pokytis', en: '1 · Change in internal energy' },
      lt: (p, c, N, f) => ({
        q: `Važiuodami dviračiu atliksite ${N(p.w)} kJ darbą ir prarasite ${N(p.q)} kJ šilumos. Koks jūsų vidinės energijos pokytis (kJ, su ženklu)?`,
        s: [`ΔU = q + w; abu dydžiai iš sistemos išeina, todėl abu neigiami`, `ΔU = (−${N(p.q)}) + (−${N(p.w)}) = ${f(c.a)} kJ`] }),
      en: (p, c, N, f) => ({
        q: `While cycling you do ${N(p.w)} kJ of work and lose ${N(p.q)} kJ of heat. What is the change in your internal energy (kJ, with sign)?`,
        s: [`ΔU = q + w; both quantities leave the system, so both are negative`, `ΔU = (−${N(p.q)}) + (−${N(p.w)}) = ${f(c.a)} kJ`] }) },

    { title: { lt: '2 · Darbas, pastovus išorinis slėgis', en: '2 · Work, constant external pressure' },
      lt: (p, c, N, f) => ({
        q: `Dujų tūris padidėja ${N(p.dV)} L esant pastoviam ${N(p.p)} kPa išoriniam slėgiui. Apskaičiuok plėtimosi darbą (J, su ženklu).`,
        s: [`w = −p<sub>iš</sub>·ΔV; kPa · L = J`, `w = −${N(p.p)} · ${N(p.dV)} = ${f(c.a)} J`] }),
      en: (p, c, N, f) => ({
        q: `A gas expands by ${N(p.dV)} L against a constant external pressure of ${N(p.p)} kPa. Calculate the expansion work (J, with sign).`,
        s: [`w = −p<sub>ext</sub>·ΔV; kPa · L = J`, `w = −${N(p.p)} · ${N(p.dV)} = ${f(c.a)} J`] }) },

    { title: { lt: '2 · Darbas, pastovi temperatūra', en: '2 · Work, constant temperature' },
      lt: (p, c, N, f) => ({
        q: `${N(p.m)} g ${GAS.lt[p.gas]} (M = ${N(p.M)} g/mol) esant ${N(p.T)} K užima ${N(p.V1)} L. Tūris padidėja ${N(p.dV)} L esant pastoviai temperatūrai. Apskaičiuok plėtimosi darbą (J, su ženklu).`,
        s: [`n = m/M = ${N(p.m)}/${N(p.M)} = ${f(c.n)} mol`, `V<sub>2</sub> = ${N(p.V1)} + ${N(p.dV)} = ${N(c.V2)} L`,
          `w = −nRT·ln(V<sub>2</sub>/V<sub>1</sub>) = −${f(c.n)} · 8,314 · ${N(p.T)} · ln(${N(c.V2)}/${N(p.V1)}) = ${f(c.a)} J`] }),
      en: (p, c, N, f) => ({
        q: `${N(p.m)} g of ${GAS.en[p.gas]} (M = ${N(p.M)} g/mol) at ${N(p.T)} K occupies ${N(p.V1)} L. The volume increases by ${N(p.dV)} L at constant temperature. Calculate the expansion work (J, with sign).`,
        s: [`n = m/M = ${N(p.m)}/${N(p.M)} = ${f(c.n)} mol`, `V<sub>2</sub> = ${N(p.V1)} + ${N(p.dV)} = ${N(c.V2)} L`,
          `w = −nRT·ln(V<sub>2</sub>/V<sub>1</sub>) = −${f(c.n)} · 8.314 · ${N(p.T)} · ln(${N(c.V2)}/${N(p.V1)}) = ${f(c.a)} J`] }) },

    { title: { lt: '3 · Darbas vykstant degimui', en: '3 · Work during combustion' },
      lt: (p, c, N, f) => ({
        q: `Apskaičiuok išsiplėtimo darbą (J, su ženklu), visiškai sudegus ${N(p.m)} g gliukozės (M = 180,16 g/mol) esant ${N(p.t)} °C, kai susidaro vandens garai: C₆H₁₂O₆(k) + 6O₂(d) → 6CO₂(d) + 6H₂O(d).`,
        s: [`Dujų molių pokytis: Δn<sub>d</sub> = (6 + 6) − 6 = +6`, `n = ${N(p.m)}/180,16 = ${f(c.n)} mol; T = ${N(c.T)} K`,
          `w = −Δn<sub>d</sub>·RT·n = −6 · 8,314 · ${N(c.T)} · ${f(c.n)} = ${f(c.a)} J`, `Jei vanduo būtų skystas: Δn<sub>d</sub> = 6 − 6 = 0, w = 0`] }),
      en: (p, c, N, f) => ({
        q: `Calculate the expansion work (J, with sign) when ${N(p.m)} g of glucose (M = 180.16 g/mol) burns completely at ${N(p.t)} °C, producing water vapour: C₆H₁₂O₆(s) + 6O₂(g) → 6CO₂(g) + 6H₂O(g).`,
        s: [`Change in the amount of gas: Δn<sub>g</sub> = (6 + 6) − 6 = +6`, `n = ${N(p.m)}/180.16 = ${f(c.n)} mol; T = ${N(c.T)} K`,
          `w = −Δn<sub>g</sub>·RT·n = −6 · 8.314 · ${N(c.T)} · ${f(c.n)} = ${f(c.a)} J`, `If the water were liquid: Δn<sub>g</sub> = 6 − 6 = 0, w = 0`] }) },

    { title: { lt: '4 · Šiluma vandeniui pašildyti', en: '4 · Heat to warm water' },
      lt: (p, c, N, f) => ({
        q: `Kiek energijos (kJ) reikia ${N(p.m)} g vandens temperatūrai pakelti nuo ${N(p.t1)} °C iki ${N(p.t2)} °C? C<sub>s</sub> = 4,18 J K⁻¹ g⁻¹.`,
        s: [`q = m·C<sub>s</sub>·ΔT; ΔT = ${N(p.t2)} − ${N(p.t1)} = ${N(c.dT)} K`, `q = ${N(p.m)} · 4,18 · ${N(c.dT)} = ${f(c.a * 1000)} J = ${f(c.a)} kJ`] }),
      en: (p, c, N, f) => ({
        q: `How much energy (kJ) is needed to raise the temperature of ${N(p.m)} g of water from ${N(p.t1)} °C to ${N(p.t2)} °C? C<sub>s</sub> = 4.18 J K⁻¹ g⁻¹.`,
        s: [`q = m·C<sub>s</sub>·ΔT; ΔT = ${N(p.t2)} − ${N(p.t1)} = ${N(c.dT)} K`, `q = ${N(p.m)} · 4.18 · ${N(c.dT)} = ${f(c.a * 1000)} J = ${f(c.a)} kJ`] }) },

    { title: { lt: '4 · Temperatūros pokytis', en: '4 · Temperature change' },
      lt: (p, c, N, f) => ({
        q: `${N(p.m)} g vandens suteikiama ${N(p.q)} kJ šilumos. Koks temperatūros pokytis (K)? C<sub>p,m</sub> = 75,3 J K⁻¹ mol⁻¹, M = 18,02 g/mol.`,
        s: [`n = ${N(p.m)}/18,02 = ${f(c.n)} mol`, `ΔT = q/(n·C<sub>p,m</sub>) = ${f(p.q * 1000, 4)}/(${f(c.n)} · 75,3) = ${f(c.a)} K`] }),
      en: (p, c, N, f) => ({
        q: `${N(p.m)} g of water receives ${N(p.q)} kJ of heat. What is the temperature change (K)? C<sub>p,m</sub> = 75.3 J K⁻¹ mol⁻¹, M = 18.02 g/mol.`,
        s: [`n = ${N(p.m)}/18.02 = ${f(c.n)} mol`, `ΔT = q/(n·C<sub>p,m</sub>) = ${f(p.q * 1000, 4)}/(${f(c.n)} · 75.3) = ${f(c.a)} K`] }) },

    { title: { lt: '4 · Laikas pašildyti', en: '4 · Time to heat' },
      lt: (p, c, N, f) => ({
        q: `Per kiek sekundžių ${N(p.P)} W šildytuvas pašildys ${N(p.m)} g vandens ${N(p.dT)} °C? C<sub>s</sub> = 4,18 J K⁻¹ g⁻¹.`,
        s: [`q = m·C<sub>s</sub>·ΔT = ${N(p.m)} · 4,18 · ${N(p.dT)} = ${f(c.q)} J`, `t = q/P = ${f(c.q)}/${N(p.P)} = ${f(c.a)} s`] }),
      en: (p, c, N, f) => ({
        q: `In how many seconds will a ${N(p.P)} W heater warm ${N(p.m)} g of water by ${N(p.dT)} °C? C<sub>s</sub> = 4.18 J K⁻¹ g⁻¹.`,
        s: [`q = m·C<sub>s</sub>·ΔT = ${N(p.m)} · 4.18 · ${N(p.dT)} = ${f(c.q)} J`, `t = q/P = ${f(c.q)}/${N(p.P)} = ${f(c.a)} s`] }) },

    { title: { lt: '5 · Gliukozės masė', en: '5 · Mass of glucose' },
      lt: (p, c, N, f) => ({
        q: `Organas dirba ${N(p.P)} J/s galia. Kokią gliukozės masę (g) jis sunaudoja per ${N(p.h)} val., jei gliukozės oksidacijos entalpija −2808 kJ/mol, M = 180,16 g/mol?`,
        s: [`q = P·t = ${N(p.P)} · ${N(p.h * 3600)} s = ${f(c.q * 1000)} J = ${f(c.q)} kJ`, `n = q/ΔH = ${f(c.q)}/2808 = ${f(c.n)} mol`, `m = n·M = ${f(c.n)} · 180,16 = ${f(c.a)} g`] }),
      en: (p, c, N, f) => ({
        q: `An organ works at a power of ${N(p.P)} J/s. What mass of glucose (g) does it consume in ${N(p.h)} h, if the enthalpy of oxidation of glucose is −2808 kJ/mol and M = 180.16 g/mol?`,
        s: [`q = P·t = ${N(p.P)} · ${N(p.h * 3600)} s = ${f(c.q * 1000)} J = ${f(c.q)} kJ`, `n = q/ΔH = ${f(c.q)}/2808 = ${f(c.n)} mol`, `m = n·M = ${f(c.n)} · 180.16 = ${f(c.a)} g`] }) },

    { title: { lt: '5 · Išgarinto vandens masė', en: '5 · Mass of evaporated water' },
      lt: (p, c, N, f) => ({
        q: `Kokią vandens masę (kg) reikia išgarinti, kad būtų pašalinta ${N(p.q)} MJ šilumos? Garavimo entalpija +44 kJ/mol, M = 18,02 g/mol.`,
        s: [`n = q/ΔH = ${N(p.q * 1000)} kJ/44 kJ mol⁻¹ = ${f(c.n)} mol`, `m = n·M = ${f(c.n)} · 18,02 = ${f(c.a * 1000)} g = ${f(c.a)} kg`] }),
      en: (p, c, N, f) => ({
        q: `What mass of water (kg) must be evaporated to remove ${N(p.q)} MJ of heat? The enthalpy of vaporisation is +44 kJ/mol, M = 18.02 g/mol.`,
        s: [`n = q/ΔH = ${N(p.q * 1000)} kJ/44 kJ mol⁻¹ = ${f(c.n)} mol`, `m = n·M = ${f(c.n)} · 18.02 = ${f(c.a * 1000)} g = ${f(c.a)} kg`] }) },

    { title: { lt: '6 · Heso dėsnis', en: "6 · Hess's law" },
      lt: (p, c, N, f) => ({
        q: `Medžiagos A degimo entalpija ${N(p.A)} kJ/mol, medžiagos B degimo entalpija ${N(p.B)} kJ/mol. Apskaičiuok reakcijos A → 2B standartinę entalpiją (kJ/mol, su ženklu).`,
        s: [`Su degimo entalpijomis: reagentų minus produktų`, `ΔH<sup>0</sup> = ΔH<sub>deg</sub>(A) − 2·ΔH<sub>deg</sub>(B)`,
          `ΔH<sup>0</sup> = ${N(p.A)} − 2·(${N(p.B)}) = ${f(c.a, 4)} kJ/mol`, `Tas pats kelias: A degimą palik, B degimą apversk ir padaugink iš 2`] }),
      en: (p, c, N, f) => ({
        q: `The combustion enthalpy of substance A is ${N(p.A)} kJ/mol, that of substance B is ${N(p.B)} kJ/mol. Calculate the standard enthalpy of the reaction A → 2B (kJ/mol, with sign).`,
        s: [`With combustion enthalpies: reactants minus products`, `ΔH<sup>0</sup> = ΔH<sub>comb</sub>(A) − 2·ΔH<sub>comb</sub>(B)`,
          `ΔH<sup>0</sup> = ${N(p.A)} − 2·(${N(p.B)}) = ${f(c.a, 4)} kJ/mol`, `Same path: keep the combustion of A, reverse the combustion of B and multiply it by 2`] }) },

    { title: { lt: '8 · Kirchhofo dėsnis', en: "8 · Kirchhoff's law" },
      lt: (p, c, N, f) => ({
        q: `Reakcijos A + B → C + D entalpija esant 25 °C yra ${N(p.H)} kJ/mol. C<sub>p,m</sub> (J K⁻¹ mol⁻¹): A ${N(p.a1)}; B ${N(p.b1)}; C ${N(p.c1)}; D ${N(p.d1)}. Apskaičiuok reakcijos entalpiją esant ${N(p.t2)} °C (kJ/mol, su ženklu).`,
        s: [`ΔC<sub>p</sub> = (C + D) − (A + B) = (${N(p.c1)} + ${N(p.d1)}) − (${N(p.a1)} + ${N(p.b1)}) = ${N(c.dC)} J K⁻¹ mol⁻¹ = ${N(c.dC / 1000)} kJ K⁻¹ mol⁻¹`,
          `ΔH = ${N(p.H)} + ${N(c.dC / 1000)} · (${N(p.t2)} − 25) = ${f(c.a, 4)} kJ/mol`] }),
      en: (p, c, N, f) => ({
        q: `The enthalpy of the reaction A + B → C + D at 25 °C is ${N(p.H)} kJ/mol. C<sub>p,m</sub> (J K⁻¹ mol⁻¹): A ${N(p.a1)}; B ${N(p.b1)}; C ${N(p.c1)}; D ${N(p.d1)}. Calculate the reaction enthalpy at ${N(p.t2)} °C (kJ/mol, with sign).`,
        s: [`ΔC<sub>p</sub> = (C + D) − (A + B) = (${N(p.c1)} + ${N(p.d1)}) − (${N(p.a1)} + ${N(p.b1)}) = ${N(c.dC)} J K⁻¹ mol⁻¹ = ${N(c.dC / 1000)} kJ K⁻¹ mol⁻¹`,
          `ΔH = ${N(p.H)} + ${N(c.dC / 1000)} · (${N(p.t2)} − 25) = ${f(c.a, 4)} kJ/mol`] }) },

    { title: { lt: '9 · Entropija, pastovi temperatūra', en: '9 · Entropy, constant temperature' },
      lt: (p, c, N, f) => ({
        q: `Organizmas sunaudoja ${N(p.m)} g gliukozės (M = 180,16 g/mol, ΔH = −2808 kJ/mol), visa šiluma lieka kūne esant ${N(p.t)} °C. Koks kūno entropijos pokytis (kJ/K)?`,
        s: [`n = ${N(p.m)}/180,16 = ${f(c.n)} mol; išsiskiria q = ${f(c.n)} · 2808 = ${f(c.q)} kJ`, `Kūnas šilumą gauna, T = ${N(c.T)} K`, `ΔS = q/T = ${f(c.q)}/${N(c.T)} = ${f(c.a)} kJ/K`] }),
      en: (p, c, N, f) => ({
        q: `An organism consumes ${N(p.m)} g of glucose (M = 180.16 g/mol, ΔH = −2808 kJ/mol), and all the heat stays in the body at ${N(p.t)} °C. What is the entropy change of the body (kJ/K)?`,
        s: [`n = ${N(p.m)}/180.16 = ${f(c.n)} mol; the heat released is q = ${f(c.n)} · 2808 = ${f(c.q)} kJ`, `The body receives the heat, T = ${N(c.T)} K`, `ΔS = q/T = ${f(c.q)}/${N(c.T)} = ${f(c.a)} kJ/K`] }) },

    { title: { lt: '9 · Ar tirpimas savaiminis?', en: '9 · Is melting spontaneous?' },
      lt: (p, c, N, f) => ({
        q: `Tirpstant 1 mol ledo ΔS = 22,1 J/K, o iš aplinkos paimama 6,00 kJ šilumos. Apskaičiuok ΔS<sub>visatos</sub> (J/K, su ženklu) esant ${N(p.t)} °C.`,
        s: [`ΔS<sub>visatos</sub> = ΔS<sub>sistemos</sub> + q<sub>aplinkos</sub>/T; aplinka šilumą atiduoda: q = −6000 J`, `ΔS<sub>visatos</sub> = 22,1 − 6000/${N(c.T)} = ${f(c.a, 2)} J/K`,
          c.a > 0 ? `Teigiama – ledas tirpsta savaime` : `Neigiama – ledas savaime netirpsta`] }),
      en: (p, c, N, f) => ({
        q: `For the melting of 1 mol of ice ΔS = 22.1 J/K, and 6.00 kJ of heat is taken from the surroundings. Calculate ΔS<sub>universe</sub> (J/K, with sign) at ${N(p.t)} °C.`,
        s: [`ΔS<sub>universe</sub> = ΔS<sub>system</sub> + q<sub>surr</sub>/T; the surroundings give up the heat: q = −6000 J`, `ΔS<sub>universe</sub> = 22.1 − 6000/${N(c.T)} = ${f(c.a, 2)} J/K`,
          c.a > 0 ? `Positive – the ice melts spontaneously` : `Negative – the ice does not melt spontaneously`] }) },

    { title: { lt: '10 · Entropija kaitinant', en: '10 · Entropy on heating' },
      lt: (p, c, N, f) => ({
        q: `Apskaičiuok entropijos pokytį (J/K), kai ${N(p.m)} g vandens kaitinama nuo ${N(p.t1)} °C iki ${N(p.t2)} °C. C<sub>p,m</sub> = 75,3 J K⁻¹ mol⁻¹, M = 18,02 g/mol.`,
        s: [`n = ${N(p.m)}/18,02 = ${f(c.n)} mol`, `T<sub>1</sub> = ${N(c.T1)} K, T<sub>2</sub> = ${N(c.T2)} K`,
          `ΔS = n·C<sub>p,m</sub>·ln(T<sub>2</sub>/T<sub>1</sub>) = ${f(c.n)} · 75,3 · ln(${N(c.T2)}/${N(c.T1)}) = ${f(c.a)} J/K`] }),
      en: (p, c, N, f) => ({
        q: `Calculate the entropy change (J/K) when ${N(p.m)} g of water is heated from ${N(p.t1)} °C to ${N(p.t2)} °C. C<sub>p,m</sub> = 75.3 J K⁻¹ mol⁻¹, M = 18.02 g/mol.`,
        s: [`n = ${N(p.m)}/18.02 = ${f(c.n)} mol`, `T<sub>1</sub> = ${N(c.T1)} K, T<sub>2</sub> = ${N(c.T2)} K`,
          `ΔS = n·C<sub>p,m</sub>·ln(T<sub>2</sub>/T<sub>1</sub>) = ${f(c.n)} · 75.3 · ln(${N(c.T2)}/${N(c.T1)}) = ${f(c.a)} J/K`] }) },

    { title: { lt: '11 · Virsmo entropija kitoje temperatūroje', en: '11 · Transition entropy at another temperature' },
      lt: (p, c, N, f) => ({
        q: `Baltymas išsivynioja esant ${N(p.tv)} °C, virsmo entalpija ${N(p.H)} kJ/mol, šiluminių talpų skirtumas ${N(p.dC)} kJ K⁻¹ mol⁻¹. Apskaičiuok išvyniojimo entropiją esant ${N(p.t)} °C (kJ K⁻¹ mol⁻¹).`,
        s: [`T<sub>v</sub> = ${N(c.Tv)} K, T = ${N(c.T)} K`, `ΔH<sub>v</sub>/T<sub>v</sub> = ${N(p.H)}/${N(c.Tv)} = ${f(c.x1, 4)}`,
          `ΔC<sub>p</sub>·ln(T/T<sub>v</sub>) = ${N(p.dC)} · ln(${N(c.T)}/${N(c.Tv)}) = ${f(c.x2, 3)}`, `ΔS = ${f(c.x1, 4)} + (${f(c.x2, 3)}) = ${f(c.a)} kJ K⁻¹ mol⁻¹`] }),
      en: (p, c, N, f) => ({
        q: `A protein unfolds at ${N(p.tv)} °C, the enthalpy of the transition is ${N(p.H)} kJ/mol, and the difference of the heat capacities is ${N(p.dC)} kJ K⁻¹ mol⁻¹. Calculate the entropy of unfolding at ${N(p.t)} °C (kJ K⁻¹ mol⁻¹).`,
        s: [`T<sub>tr</sub> = ${N(c.Tv)} K, T = ${N(c.T)} K`, `ΔH<sub>tr</sub>/T<sub>tr</sub> = ${N(p.H)}/${N(c.Tv)} = ${f(c.x1, 4)}`,
          `ΔC<sub>p</sub>·ln(T/T<sub>tr</sub>) = ${N(p.dC)} · ln(${N(c.T)}/${N(c.Tv)}) = ${f(c.x2, 3)}`, `ΔS = ${f(c.x1, 4)} + (${f(c.x2, 3)}) = ${f(c.a)} kJ K⁻¹ mol⁻¹`] }) },

    { title: { lt: '12 · Reakcijos entropija', en: '12 · Reaction entropy' },
      lt: (p, c, N, f) => ({
        q: `Apskaičiuok gliukozės oksidacijos C₆H₁₂O₆(k) + 6O₂(d) → 6CO₂(d) + 6H₂O(s) standartinę entropiją (J K⁻¹ mol⁻¹). S⁰<sub>m</sub>: CO₂ 213,74; H₂O(s) 69,91; O₂ 205,91; gliukozė 212,1.`,
        s: [`Produktai: 6 · 213,74 + 6 · 69,91 = ${f(c.prod, 5)}`, `Reagentai: 6 · 205,91 + 212,1 = ${f(c.reag, 5)}`, `ΔS<sup>0</sup> = ${f(c.a, 4)} J K⁻¹ mol⁻¹ (O<sub>2</sub> įskaičiuotas!)`] }),
      en: (p, c, N, f) => ({
        q: `Calculate the standard entropy of the oxidation of glucose, C₆H₁₂O₆(s) + 6O₂(g) → 6CO₂(g) + 6H₂O(l) (J K⁻¹ mol⁻¹). S⁰<sub>m</sub>: CO₂ 213.74; H₂O(l) 69.91; O₂ 205.91; glucose 212.1.`,
        s: [`Products: 6 · 213.74 + 6 · 69.91 = ${f(c.prod, 5)}`, `Reactants: 6 · 205.91 + 212.1 = ${f(c.reag, 5)}`, `ΔS<sup>0</sup> = ${f(c.a, 4)} J K⁻¹ mol⁻¹ (O<sub>2</sub> included!)`] }) },

    { title: { lt: '13 · Boltzmanno entropija', en: '13 · Boltzmann entropy' },
      lt: (p, c, N, f) => ({
        q: `Molekulių skaičius mėginyje N = ${N(p.N)}; kiekviena gali būti vienoje iš ${N(p.g)} orientacijų. Apskaičiuok entropiją (J/K). k = 1,381·10⁻²³ J/K. Rašyk, pvz., 1,23e-21.`,
        s: [`S = N·k·ln g`, `S = ${N(p.N)} · 1,381·10⁻²³ · ln ${N(p.g)} = ${f(c.a)} J/K`] }),
      en: (p, c, N, f) => ({
        q: `The number of molecules in a sample is N = ${N(p.N)}; each can be in one of ${N(p.g)} orientations. Calculate the entropy (J/K). k = 1.381·10⁻²³ J/K. Write e.g. 1.23e-21.`,
        s: [`S = N·k·ln g`, `S = ${N(p.N)} · 1.381·10⁻²³ · ln ${N(p.g)} = ${f(c.a)} J/K`] }) },

    { title: { lt: '14 · Gibso energija', en: '14 · Gibbs energy' },
      lt: (p, c, N, f) => ({
        q: `Reakcijos ΔH = ${N(p.H)} kJ/mol, ΔS = ${N(p.S)} J K⁻¹ mol⁻¹. Apskaičiuok ΔG esant ${N(p.t)} °C (kJ/mol, su ženklu).`,
        s: [`ΔS → kJ: ${N(p.S / 1000)} kJ K⁻¹ mol⁻¹; T = ${N(c.T)} K`, `ΔG = ΔH − T·ΔS = ${N(p.H)} − ${N(c.T)} · (${N(p.S / 1000)}) = ${f(c.a)} kJ/mol`,
          c.a < 0 ? `ΔG < 0 – reakcija savaiminė` : `ΔG > 0 – savaime nevyksta`] }),
      en: (p, c, N, f) => ({
        q: `For a reaction ΔH = ${N(p.H)} kJ/mol and ΔS = ${N(p.S)} J K⁻¹ mol⁻¹. Calculate ΔG at ${N(p.t)} °C (kJ/mol, with sign).`,
        s: [`ΔS → kJ: ${N(p.S / 1000)} kJ K⁻¹ mol⁻¹; T = ${N(c.T)} K`, `ΔG = ΔH − T·ΔS = ${N(p.H)} − ${N(c.T)} · (${N(p.S / 1000)}) = ${f(c.a)} kJ/mol`,
          c.a < 0 ? `ΔG < 0 – the reaction is spontaneous` : `ΔG > 0 – it does not proceed spontaneously`] }) },

    { title: { lt: '14 · Ribinė temperatūra', en: '14 · Threshold temperature' },
      lt: (p, c, N, f) => ({
        q: `Reakcijos ΔH = +${N(p.H)} kJ/mol, ΔS = +${N(p.S)} J K⁻¹ mol⁻¹. Nuo kokios temperatūros (K) reakcija tampa savaiminė?`,
        s: [`Riba: ΔG = 0, T = ΔH/ΔS`, `T = ${N(p.H * 1000)} J/${N(p.S)} J K⁻¹ = ${f(c.a)} K; savaiminė, kai T didesnė`] }),
      en: (p, c, N, f) => ({
        q: `For a reaction ΔH = +${N(p.H)} kJ/mol and ΔS = +${N(p.S)} J K⁻¹ mol⁻¹. Above what temperature (K) does the reaction become spontaneous?`,
        s: [`The limit: ΔG = 0, T = ΔH/ΔS`, `T = ${N(p.H * 1000)} J/${N(p.S)} J K⁻¹ = ${f(c.a)} K; spontaneous when T is higher`] }) },

    { title: { lt: '15 · Pusiausvyros konstanta', en: '15 · Equilibrium constant' },
      lt: (p, c, N, f) => ({
        q: `Reakcijos ΔG⁰ = ${N(p.G)} kJ/mol esant ${N(p.T)} K. Apskaičiuok pusiausvyros konstantą K. Didelį skaičių rašyk, pvz., 1,4e5.`,
        s: [`K = e<sup>−ΔG⁰/(RT)</sup>; ΔG<sup>0</sup> džauliais: ${N(p.G * 1000)} J/mol`, `−ΔG<sup>0</sup>/(RT) = ${N(-p.G * 1000)}/(8,314 · ${N(p.T)}) = ${f(c.x, 4)}`, `K = e<sup>${f(c.x, 4)}</sup> = ${f(c.a)}`] }),
      en: (p, c, N, f) => ({
        q: `For a reaction ΔG⁰ = ${N(p.G)} kJ/mol at ${N(p.T)} K. Calculate the equilibrium constant K. Write large numbers like 1.4e5.`,
        s: [`K = e<sup>−ΔG⁰/(RT)</sup>; ΔG<sup>0</sup> in joules: ${N(p.G * 1000)} J/mol`, `−ΔG<sup>0</sup>/(RT) = ${N(-p.G * 1000)}/(8.314 · ${N(p.T)}) = ${f(c.x, 4)}`, `K = e<sup>${f(c.x, 4)}</sup> = ${f(c.a)}`] }) },

    { title: { lt: '15 · ΔG ne pusiausvyroje', en: '15 · ΔG away from equilibrium' },
      lt: (p, c, N, f) => ({
        q: `Reakcijos ΔG⁰ = ${N(p.G)} kJ/mol. Apskaičiuok ΔG (kJ/mol, su ženklu) esant 310 K, kai produktų ir reagentų koncentracijų santykis Q = ${N(p.Q)}.`,
        s: [`ΔG = ΔG<sup>0</sup> + RT·ln Q; RT = 8,314 · 310 = 2577 J/mol = 2,58 kJ/mol`, `ΔG = ${N(p.G)} + 2,58 · ln(${N(p.Q)}) = ${N(p.G)} + (${f(c.lnq, 3)}) = ${f(c.a)} kJ/mol`] }),
      en: (p, c, N, f) => ({
        q: `For a reaction ΔG⁰ = ${N(p.G)} kJ/mol. Calculate ΔG (kJ/mol, with sign) at 310 K, when the ratio of the product and reactant concentrations is Q = ${N(p.Q)}.`,
        s: [`ΔG = ΔG<sup>0</sup> + RT·ln Q; RT = 8.314 · 310 = 2577 J/mol = 2.58 kJ/mol`, `ΔG = ${N(p.G)} + 2.58 · ln(${N(p.Q)}) = ${N(p.G)} + (${f(c.lnq, 3)}) = ${f(c.a)} kJ/mol`] }) },

    { title: { lt: '17 · EVJ ir ΔG⁰', en: '17 · EMF and ΔG⁰' },
      lt: (p, c, N, f) => ({
        q: `Reakcija ${c.c.eq}. Standartiniai potencialai: ${c.c.c} ${N(c.c.Ec.toFixed(2))} V; ${c.c.an} ${N(c.c.Ea.toFixed(2))} V. Apskaičiuok ΔG⁰ (kJ, su ženklu). F = 96 485 C/mol.`,
        s: [`Redukuojasi ${c.c.c} (katodas), oksiduojasi ${c.c.an} (anodas)`, `E<sup>0</sup> = ${N(c.c.Ec.toFixed(2))} − (${N(c.c.Ea.toFixed(2))}) = ${N(c.E.toFixed(2))} V; n = ${c.c.n}`,
          `ΔG<sup>0</sup> = −n·F·E<sup>0</sup> = −${c.c.n} · 96 485 · ${N(c.E.toFixed(2))} = ${f(c.a * 1000, 4)} J = ${f(c.a)} kJ`] }),
      en: (p, c, N, f) => ({
        q: `The reaction ${c.c.eq}. Standard potentials: ${c.c.c} ${N(c.c.Ec.toFixed(2))} V; ${c.c.an} ${N(c.c.Ea.toFixed(2))} V. Calculate ΔG⁰ (kJ, with sign). F = 96 485 C/mol.`,
        s: [`${c.c.c} is reduced (cathode), ${c.c.an} is oxidised (anode)`, `E<sup>0</sup> = ${N(c.c.Ec.toFixed(2))} − (${N(c.c.Ea.toFixed(2))}) = ${N(c.E.toFixed(2))} V; n = ${c.c.n}`,
          `ΔG<sup>0</sup> = −n·F·E<sup>0</sup> = −${c.c.n} · 96 485 · ${N(c.E.toFixed(2))} = ${f(c.a * 1000, 4)} J = ${f(c.a)} kJ`] }) },

    { title: { lt: '18 · Membraninis potencialas', en: '18 · Membrane potential' },
      lt: (p, c, N, f) => ({
        q: `${c.ion} koncentracija ląstelės viduje ${N(p.cin)} mM, išorėje ${N(p.cout)} mM. Apskaičiuok pusiausvyros membraninį potencialą φ<sub>vidaus</sub> − φ<sub>išorės</sub> (mV, su ženklu) esant 310 K.`,
        s: [`Δφ = (RT/zF)·ln(C<sub>išorės</sub>/C<sub>vidaus</sub>); z = ${N(c.z)}; RT/F = 26,7 mV`, `Δφ = (26,7/${N(c.z)}) · ln(${N(p.cout)}/${N(p.cin)}) = ${f(c.a)} mV`] }),
      en: (p, c, N, f) => ({
        q: `The concentration of ${c.ion} is ${N(p.cin)} mM inside the cell and ${N(p.cout)} mM outside. Calculate the equilibrium membrane potential φ<sub>in</sub> − φ<sub>out</sub> (mV, with sign) at 310 K.`,
        s: [`Δφ = (RT/zF)·ln(C<sub>out</sub>/C<sub>in</sub>); z = ${N(c.z)}; RT/F = 26.7 mV`, `Δφ = (26.7/${N(c.z)}) · ln(${N(p.cout)}/${N(p.cin)}) = ${f(c.a)} mV`] }) }
  ];

  const L = lang => (lang === 'en' ? 'en' : 'lt');

  function drawer(rand) {
    return { rnd: (a, b, s) => E.rnd(a, b, s, rand), pick: arr => E.pick(arr, rand) };
  }

  const gen = {
    count: T.length,
    title: (i, lang) => T[i].title[L(lang)],
    // The numbers of problem i (language independent).
    draw: (i, rand) => C.defs[i].draw(drawer(rand)),
    // Problem i from its numbers, worded in `lang`.
    render(i, lang, params) {
      lang = L(lang);
      const def = C.defs[i];
      const c = def.solve(params);
      const N = x => E.num(x, lang);
      const f = (x, sf) => E.fmt(x, sf, lang);
      const t = T[i][lang](params, c, N, f);
      return { tag: T[i].title[lang], q: t.q, s: t.s, a: c.a, u: def.unit, tol: def.tol, abs: def.abs };
    },
    generate(i, lang, rand) { return gen.render(i, lang, gen.draw(i, rand)); },
    // Index of a random problem type.
    randomType: rand => Math.floor((rand || (() => Math.random()))() * T.length)
  };

  PC.gen = gen;
})(globalThis.PC = globalThis.PC || {});
