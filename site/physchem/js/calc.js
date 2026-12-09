/* The maths of the 24 problem generators, shared by both languages. No DOM, no text.
   Each entry has: draw(r) -> parameters (r.rnd, r.pick draw the random numbers),
   solve(p) -> { a: answer, ...values the solution steps show }, the unit, and the tolerance
   (relative `tol`, default 2 %, and an absolute floor `abs`). gen.js adds the wording. */
(function (PC) {
  'use strict';

  const R = 8.314, Fc = 96485, kB = 1.381e-23;
  const K0 = 273.15;

  const GASES = [{ M: 16.04 }, { M: 44.01 }, { M: 32.00 }, { M: 28.02 }];
  // reaction, cathode couple, E0 cathode, anode couple, E0 anode, n
  const CELLS = [
    { eq: '4Fe²⁺ + O₂ + 4H⁺ → 4Fe³⁺ + 2H₂O', c: 'O₂/H₂O', Ec: 1.23, an: 'Fe³⁺/Fe²⁺', Ea: 0.77, n: 4 },
    { eq: 'Zn + 2Ag⁺ → Zn²⁺ + 2Ag', c: 'Ag⁺/Ag', Ec: 0.80, an: 'Zn²⁺/Zn', Ea: -0.76, n: 2 },
    { eq: 'Zn + 2H⁺ → Zn²⁺ + H₂', c: 'H⁺/H₂', Ec: 0.00, an: 'Zn²⁺/Zn', Ea: -0.76, n: 2 },
    { eq: '2Ag⁺ + H₂ → 2Ag + 2H⁺', c: 'Ag⁺/Ag', Ec: 0.80, an: 'H⁺/H₂', Ea: 0.00, n: 2 }
  ];
  const IONS = [{ sym: 'K⁺', z: 1 }, { sym: 'Na⁺', z: 1 }, { sym: 'Cl⁻', z: -1 }, { sym: 'Ca²⁺', z: 2 }];

  const defs = [
    // 0 lifting work
    { unit: 'J',
      draw: r => ({ m: r.rnd(100, 900, 50), h: r.rnd(5, 50, 5) }),
      solve: p => ({ kg: p.m / 1000, a: p.m / 1000 * 9.81 * p.h }) },
    // 1 internal energy change
    { unit: 'kJ',
      draw: r => ({ w: r.rnd(100, 900, 50), q: r.rnd(20, 200, 10) }),
      solve: p => ({ a: -(p.w + p.q) }) },
    // 2 work at constant external pressure
    { unit: 'J',
      draw: r => ({ p: r.rnd(20, 100, 10), dV: r.rnd(1, 6, 0.5) }),
      solve: p => ({ a: -p.p * p.dV }) },
    // 3 isothermal work
    { unit: 'J',
      draw: r => { const gas = r.pick([0, 1, 2, 3]); return { gas, M: GASES[gas].M, m: r.rnd(2, 10, 0.5), T: r.pick([298, 300, 310]), V1: r.rnd(5, 15, 1), dV: r.rnd(2, 8, 1) }; },
      solve: p => { const n = p.m / p.M, V2 = p.V1 + p.dV; return { n, V2, a: -n * R * p.T * Math.log(V2 / p.V1) }; } },
    // 4 work of combustion
    { unit: 'J',
      draw: r => ({ m: r.rnd(0.5, 5, 0.5), t: r.pick([20, 25, 37]) }),
      solve: p => { const T = p.t + K0, n = p.m / 180.16; return { T, n, a: -6 * n * R * T }; } },
    // 5 heat to warm water
    { unit: 'kJ',
      draw: r => ({ m: r.rnd(50, 500, 50), t1: r.rnd(10, 25, 5), t2: r.rnd(40, 100, 10) }),
      solve: p => ({ dT: p.t2 - p.t1, a: p.m * 4.18 * (p.t2 - p.t1) / 1000 }) },
    // 6 temperature change
    { unit: 'K',
      draw: r => ({ m: r.rnd(50, 300, 50), q: r.rnd(1, 10, 0.5) }),
      solve: p => { const n = p.m / 18.02; return { n, a: p.q * 1000 / (n * 75.3) }; } },
    // 7 heating time
    { unit: 's',
      draw: r => ({ m: r.rnd(200, 1500, 100), dT: r.rnd(20, 80, 10), P: r.pick([800, 1000, 1500, 2000]) }),
      solve: p => { const q = p.m * 4.18 * p.dT; return { q, a: q / p.P }; } },
    // 8 glucose mass for a power
    { unit: 'g',
      draw: r => ({ P: r.rnd(10, 120, 5), h: r.rnd(1, 8, 1) }),
      solve: p => { const q = p.P * p.h * 3600 / 1000, n = q / 2808; return { q, n, a: n * 180.16 }; } },
    // 9 mass of evaporated water
    { unit: 'kg',
      draw: r => ({ q: r.rnd(1, 12, 1) }),
      solve: p => { const n = p.q * 1000 / 44; return { n, a: n * 18.02 / 1000 }; } },
    // 10 Hess's law from combustion enthalpies
    { unit: 'kJ/mol',
      draw: r => ({ A: -r.rnd(2000, 3000, 10), B: -r.rnd(900, 1400, 10) }),
      solve: p => ({ a: p.A - 2 * p.B }) },
    // 11 Kirchhoff's law
    { unit: 'kJ/mol', tol: 0.02, abs: 0.06,
      draw: r => ({ H: r.rnd(-40, 40, 0.5), a1: r.rnd(100, 200, 1), b1: r.rnd(60, 90, 1), c1: r.rnd(100, 200, 1), d1: r.rnd(60, 90, 1), t2: r.pick([37, 50, 60, 75]) }),
      solve: p => { const dC = p.c1 + p.d1 - p.a1 - p.b1; return { dC, a: p.H + dC / 1000 * (p.t2 - 25) }; } },
    // 12 entropy at constant temperature
    { unit: 'kJ/K',
      draw: r => ({ m: r.rnd(20, 200, 10), t: r.pick([25, 37]) }),
      solve: p => { const n = p.m / 180.16, q = n * 2808, T = p.t + K0; return { n, q, T, a: q / T }; } },
    // 13 melting of ice, entropy of the universe
    { unit: 'J/K', abs: 0.12,
      draw: r => ({ t: r.pick([-20, -15, -10, -5, 5, 10, 15, 20]) }),
      solve: p => { const T = p.t + K0; return { T, a: 22.1 - 6000 / T }; } },
    // 14 entropy on heating
    { unit: 'J/K',
      draw: r => ({ m: r.rnd(50, 300, 50), t1: r.rnd(10, 30, 5), t2: r.rnd(40, 90, 10) }),
      solve: p => { const n = p.m / 18.02, T1 = p.t1 + K0, T2 = p.t2 + K0; return { n, T1, T2, a: n * 75.3 * Math.log(T2 / T1) }; } },
    // 15 transition entropy at another temperature
    { unit: 'kJ K⁻¹ mol⁻¹',
      draw: r => ({ tv: r.rnd(60, 80, 5), H: r.rnd(300, 600, 10), dC: r.rnd(4, 8, 0.5), t: r.pick([25, 37]) }),
      solve: p => { const Tv = p.tv + K0, T = p.t + K0, x1 = p.H / Tv, x2 = p.dC * Math.log(T / Tv); return { Tv, T, x1, x2, a: x1 + x2 }; } },
    // 16 reaction entropy
    { unit: 'J K⁻¹ mol⁻¹',
      draw: () => ({}),
      solve: () => { const prod = 6 * 213.74 + 6 * 69.91, reag = 6 * 205.91 + 212.1; return { prod, reag, a: prod - reag }; } },
    // 17 Boltzmann entropy
    { unit: 'J/K',
      draw: r => ({ N: r.pick([16, 32, 64, 100, 128, 256]), g: r.pick([2, 3, 4, 6]) }),
      solve: p => ({ a: p.N * kB * Math.log(p.g) }) },
    // 18 Gibbs energy
    { unit: 'kJ/mol', abs: 0.15,
      draw: r => ({ H: r.rnd(-80, 80, 5) || 10, S: r.rnd(-200, 200, 10) || 50, t: r.pick([25, 37]) }),
      solve: p => { const T = p.t + K0; return { T, a: p.H - T * p.S / 1000 }; } },
    // 19 threshold temperature
    { unit: 'K',
      draw: r => ({ H: r.rnd(20, 80, 5), S: r.rnd(60, 200, 10) }),
      solve: p => ({ a: p.H * 1000 / p.S }) },
    // 20 equilibrium constant
    { unit: '', tol: 0.05,
      draw: r => ({ G: -r.rnd(2, 30, 1), T: r.pick([298, 310]) }),
      solve: p => { const x = -p.G * 1000 / (R * p.T); return { x, a: Math.exp(x) }; } },
    // 21 Gibbs energy away from equilibrium
    { unit: 'kJ/mol', abs: 0.15,
      draw: r => ({ G: -r.rnd(5, 35, 0.5), Q: r.pick([1e-3, 1e-2, 0.1, 10, 100]), T: 310 }),
      solve: p => { const lnq = R * p.T / 1000 * Math.log(p.Q); return { lnq, a: p.G + lnq }; } },
    // 22 EMF and standard Gibbs energy
    { unit: 'kJ',
      draw: r => ({ cell: r.pick([0, 1, 2, 3]) }),
      solve: p => { const c = CELLS[p.cell], E = c.Ec - c.Ea; return { c, E, a: -c.n * Fc * E / 1000 }; } },
    // 23 membrane potential
    { unit: 'mV', abs: 0.6,
      draw: r => ({ ion: r.pick([0, 1, 2, 3]), cin: r.pick([5, 10, 12, 100, 140]), cout: r.pick([2, 4, 5, 110, 145]) }),
      solve: p => { const z = IONS[p.ion].z; return { z, ion: IONS[p.ion].sym, a: R * 310 / (z * Fc) * Math.log(p.cout / p.cin) * 1000 }; } }
  ];

  PC.calc = { R, Fc, kB, K0, GASES, CELLS, IONS, defs, count: defs.length };
})(globalThis.PC = globalThis.PC || {});
