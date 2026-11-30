/* Word bank content: Ch 2 The Structure of DNA (Allison, Fundamental Molecular Biology). No DOM. */
(function (ENG) {
  'use strict';
  ENG.WB = ENG.WB || { chapters: [] };
  ENG.WB.chapters.push({
    ch: 2,
    title: 'The Structure of DNA',
    sets: [
      {
        id: '2.1-1',
        sections: ['2.1', '2.2'],
        title: 'Primary structure: the components of nucleic acids',
        items: [
          { id: '2.1-1-01', text: "Nucleic acids are long chains of repeating subunits called ___, each of which contains a sugar, a phosphate group and a base.", answer: 'nucleotides', other: 'nucleotide' },
          { id: '2.1-1-02', text: "Attaching a phosphate group to the 5-carbon of a nucleoside produces the complete building block known as the ___.", answer: 'nucleotide', other: 'nucleotides' },
          { id: '2.1-1-03', text: "Joining a nitrogenous base to the 1-carbon of a sugar, with no phosphate yet attached, gives the ___.", answer: 'nucleoside' },
          { id: '2.1-1-04', text: "Many covalent ___ join each nucleotide to the next, running from the 3-carbon of one sugar to the phosphate of its neighbor.", answer: 'phosphodiester bonds', other: 'phosphodiester bond' },
          { id: '2.1-1-05', text: "Adenine and guanine have a double ring structure, so they are classed as ___.", answer: 'purines', other: 'purine' },
          { id: '2.1-1-06', text: "Thymine, cytosine and uracil each have a single ring, so they are classed as ___.", answer: 'pyrimidines', other: 'pyrimidine' },
          { id: '2.1-1-07', text: "DNA contains the sugar ___, which lacks the oxygen found on the second ring carbon of the sugar in RNA.", answer: 'deoxyribose' },
          { id: '2.1-1-08', text: "RNA contains the pentose sugar ___, whose second ring carbon carries a hydroxyl group.", answer: 'ribose' },
          { id: '2.1-1-09', text: "Because the two ends of a chain are chemically different, every DNA or RNA strand has a built-in ___.", answer: 'polarity' }
        ],
        extra: []
      },
      {
        id: '2.1-2',
        sections: ['2.1', '2.2'],
        title: 'Primary structure: the components of nucleic acids',
        items: [
          { id: '2.1-2-01', text: "In every DNA sample [A] equals [T] and [G] equals [C], a regularity known as ___.", answer: "Chargaff's rules" },
          { id: '2.1-2-02', text: "Researchers express the length of a double-stranded DNA as a number of ___ (bp), and use kilobase pairs for long molecules.", answer: 'base pairs', other: 'base pair' },
          { id: '2.1-2-03', text: "Researchers often use ___, which are short single-stranded DNA chains of fewer than about 50 bases.", answer: 'oligonucleotides', other: 'oligonucleotide' },
          { id: '2.1-2-04', text: "Both ATP and GTP, which serve as the energy currency of cells, are ___.", answer: 'nucleoside triphosphates', other: 'nucleoside triphosphate' },
          { id: '2.1-2-05', text: "By convention, a sequence is written with the ___ on the left, the end that bears a phosphate group.", answer: "5' end" },
          { id: '2.1-2-06', text: "The ___ of a strand carries a hydroxyl group on the sugar ring and is written on the right of a sequence.", answer: "3' end" },
          { id: '2.1-2-07', text: "The extra ___ on the second carbon of ribose is the reason RNA is so versatile.", answer: 'hydroxyl group' },
          { id: '2.1-2-08', text: "At physiological pH, the ___ makes DNA and RNA acidic, which explains the name nucleic acids.", answer: 'phosphate group' },
          { id: '2.1-2-09', text: "RNA contains the base ___ in the place where DNA has thymine.", answer: 'uracil' },
          { id: '2.1-2-10', text: "Among the bases of nucleic acids, ___ is found in DNA only, because RNA uses uracil instead.", answer: 'thymine' }
        ],
        extra: []
      },
      {
        id: '2.3-1',
        sections: ['2.3'],
        title: 'Secondary structure of DNA',
        items: [
          { id: '2.3-1-01', text: "Weak bonds called ___ form between the bases of opposite strands when a hydrogen atom is shared by two electronegative atoms, such as oxygen and nitrogen.", answer: 'hydrogen bonds', other: 'hydrogen bond' },
          { id: '2.3-1-02', text: "Each G-C ___ is held together by three hydrogen bonds, one more than in the corresponding A-T pairing.", answer: 'base pair', other: 'base pairs' },
          { id: '2.3-1-03', text: "The tendency of the flat, paired bases to lie on top of one another, closing gaps and excluding water from the helix interior, is known as ___.", answer: 'base stacking' },
          { id: '2.3-1-04', text: "The invariant sugar-phosphate ___ of a strand is the same in every DNA molecule, so it cannot carry genetic differences between organisms.", answer: 'backbone', other: 'backbones' },
          { id: '2.3-1-05', text: "The bases lie between the two sugar-phosphate ___ of the double helix, at right angles to the long axis of the strands.", answer: 'backbones', other: 'backbone' },
          { id: '2.3-1-06', text: "The hydrogen bonding between A and T, and between G and C, is called Watson-Crick or ___ base pairing.", answer: 'complementary' },
          { id: '2.3-1-07', text: "As the sugar-phosphate backbones of the two strands wind around one another, they form a double ___.", answer: 'helix', other: 'helices' },
          { id: '2.3-1-08', text: "The nitrogenous bases are nonpolar and therefore ___, meaning that they avoid water.", answer: 'hydrophobic' },
          { id: '2.3-1-09', text: "Fluctuating partial charges, produced by the constant motion of electrons, cause weak attractions known as ___ between neighboring stacked bases.", answer: 'van der Waals interactions', other: 'van der Waals interaction' },
          { id: '2.3-1-10', text: "Duplex DNA has two strands, whereas single-stranded DNA is found in some ___.", answer: 'viruses', other: 'virus' }
        ],
        extra: []
      },
      {
        id: '2.3-2',
        sections: ['2.3'],
        title: 'Secondary structure of DNA',
        items: [
          { id: '2.3-2-01', text: "One strand of the double helix runs 5' to 3' while the other runs 3' to 5', so the two strands are described as ___.", answer: 'antiparallel' },
          { id: '2.3-2-02', text: "The ___ is where DNA-binding proteins usually read the pattern of hydrogen-bond donors and acceptors that differs among AT, TA, GC and CG base pairs.", answer: 'major groove', other: 'major grooves' },
          { id: '2.3-2-03', text: "Most regulatory proteins bind in the major groove, but the TATA-binding protein is an exception because it binds in the ___.", answer: 'minor groove', other: 'minor grooves' },
          { id: '2.3-2-04', text: "The predominant form of DNA in living cells is ___, a right-handed helix with 10.5 bases per turn.", answer: 'B-DNA' },
          { id: '2.3-2-05', text: "Lower humidity and higher salt during crystal growth produce ___, a right-handed helix with 11 bases per turn.", answer: 'A-DNA' },
          { id: '2.3-2-06', text: "Repeating GC sequences can form a left-handed zigzag helix with 12 base pairs per turn, which is called ___.", answer: 'Z-DNA' },
          { id: '2.3-2-07', text: "Both A-DNA and B-DNA are right-handed ___, although they differ in the number of bases per turn.", answer: 'helices', other: 'helix' },
          { id: '2.3-2-08', text: "Pushing a base pair out of the helix at a B-Z junction is called ___, and it minimizes the expected distortion.", answer: 'base flipping' },
          { id: '2.3-2-09', text: "A short run of adenine nucleotides, which tends to form a narrow minor groove, is called the ___.", answer: 'A-tract' }
        ],
        extra: []
      },
      {
        id: '2.3-3',
        sections: ['2.3'],
        title: 'Secondary structure of DNA',
        items: [
          { id: '2.3-3-01', text: "The unwinding and separation of the two strands, which heating can induce in the laboratory, is called ___ or melting.", answer: 'denaturation' },
          { id: '2.3-3-02', text: "The ___ is the temperature at which half of the base pairs in a double-stranded sample have separated.", answer: 'melting temperature' },
          { id: '2.3-3-03', text: "Slowly cooling a solution of denatured DNA lets its own complementary strands find each other and re-form the helix, a process called ___.", answer: 'renaturation' },
          { id: '2.3-3-04', text: "Complementary strands that come from two different sources can base-pair with each other in a process called ___.", answer: 'hybridization' },
          { id: '2.3-3-05', text: "As double-stranded DNA denatures, its absorption of ultraviolet light at 260 nm rises, a phenomenon known as ___.", answer: 'hyperchromicity' },
          { id: '2.3-3-06', text: "The graph that tracks how much DNA remains single-stranded as the product of concentration and time increases is the ___.", answer: 'Cot curve' },
          { id: '2.3-3-07', text: "The Tm of a DNA molecule rises as its ___ increases, because GC pairs need more heat to separate than AT pairs.", answer: 'G + C content' },
          { id: '2.3-3-08', text: "Lowering the salt concentration promotes denaturation because it removes the ___ that normally screen the negative charges on the two strands.", answer: 'cations', other: 'cation' },
          { id: '2.3-3-11', text: "Britten and Kohne showed that the fast-reannealing fraction of calf DNA consists of ___, each of which has more than one complementary partner in the genome.", answer: 'repeated sequences', other: 'repeated sequence' },
          { id: '2.3-3-12', text: "The slowly reannealing fraction of calf DNA consists of ___, each of which has just one complementary partner in the genome.", answer: 'unique sequences', other: 'unique sequence' }
        ],
        extra: []
      },
      {
        id: '2.5-1',
        sections: ['2.5'],
        title: 'Tertiary structure of DNA',
        items: [
          { id: '2.5-1-01', text: "In a relaxed circle each chain crosses the other 10 times, so the circle's ___ equals 10.", answer: 'linking number' },
          { id: '2.5-1-02', text: "Enzymes called ___ make transient breaks in DNA strands and thereby relax torsional strain.", answer: 'topoisomerases', other: 'topoisomerase' },
          { id: '2.5-1-03', text: "In eukaryotic nuclei, DNA is combined with architectural proteins into units called ___, around which the double helix wraps almost two times.", answer: 'nucleosomes', other: 'nucleosome' },
          { id: '2.5-1-04', text: "Underwinding the double helix puts energy into the DNA and eases the opening of replication origins and gene promoters, a state called ___.", answer: 'negative supercoiling' },
          { id: '2.5-1-05', text: "Overwinding the double helix, as happens ahead of replication forks, makes it much harder to open the helix; this state is called ___.", answer: 'positive supercoiling' },
          { id: '2.5-1-06', text: "Short bubbles of unpaired single-stranded DNA that arise when the helix is negatively supercoiled can be held steady by ___ structures.", answer: 'cruciform' },
          { id: '2.5-1-07', text: "The large circular genome of a bacterium forms independent ___, each of which is held in place by a protein complex.", answer: 'loop domains', other: 'loop domain' },
          { id: '2.5-1-08', text: "The circular genome of the ___ PM2, a virus that infects bacteria, is a well-studied example of supercoiled DNA.", answer: 'bacteriophage', other: 'bacteriophages' },
          { id: '2.5-1-09', text: "In ___, which infect bacteria, relaxed circular DNA correlates with reduced replication and transcription, whereas negative supercoiling increases both.", answer: 'bacteriophages', other: 'bacteriophage' },
          { id: '2.5-1-10', text: "Hyperthermophilic ___ live in hot springs, and their DNA resists melting because it is positively supercoiled.", answer: 'archaea', other: 'archaeon' }
        ],
        extra: []
      }
    ]
  });
})(globalThis.ENG = globalThis.ENG || {});
