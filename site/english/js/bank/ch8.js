/* Word bank content: Ch 8 Recombinant DNA Technology (Allison, Fundamental Molecular Biology). No DOM. */
(function (ENG) {
  'use strict';
  ENG.WB = ENG.WB || { chapters: [] };
  ENG.WB.chapters.push({
    ch: 8,
    title: 'Recombinant DNA Technology',
    sets: [
      {
        id: '8.3-1',
        sections: ['8.3'],
        title: 'Cutting and joining DNA: restriction endonucleases',
        items: [
          { id: '8.3-1-01', text: "Each ___, such as HindIII or EcoRI, is named after the organism in which it was first discovered.", answer: 'restriction endonuclease', other: 'restriction endonucleases' },
          { id: '8.3-1-02', text: "Whatever its type, a restriction endonuclease recognizes a particular place on double-stranded DNA, called its ___, even when it cuts the DNA somewhere else.", answer: 'restriction site', other: 'restriction sites' },
          { id: '8.3-1-03', text: "Sequences that read the same 5' to 3' on both strands are called ___, a word that comes from the Greek for \"run back\".", answer: 'palindromes', other: 'palindrome' },
          { id: '8.3-1-04', text: "The term for a protein built from two identical polypeptide subunits, which is how an orthodox type II enzyme is organized, is ___.", answer: 'homodimer', other: 'homodimers' },
          { id: '8.3-1-05', text: "Each ___ left by a staggered cut is a single-stranded tail that can hydrogen-bond to a complementary tail on another fragment.", answer: 'sticky end', other: 'sticky ends' },
          { id: '8.3-1-06', text: "SmaI cuts both strands at the same position, so the ends it creates are ___ with no unpaired nucleotides.", answer: 'blunt ends', other: 'blunt end' },
          { id: '8.3-1-07', text: "In type II systems the cutting enzyme and the ___ that acts on the same target sequence are usually separate, single-subunit enzymes.", answer: 'methylase' },
          { id: '8.3-1-08', text: "Of the three major classes, only ___ enzymes are useful in cloning, since they cut at specific recognition sites and not at random positions.", answer: 'type II' }
        ],
        extra: []
      },
      {
        id: '8.3-2',
        sections: ['8.3'],
        title: 'Cutting and joining DNA: finding the site and ligation',
        items: [
          { id: '8.3-2-01', text: "After nonspecific binding, BamHI tracks along a groove of the DNA over fewer than 50 base pairs in a helical movement called ___.", answer: 'sliding' },
          { id: '8.3-2-02', text: "Over long distances the enzyme dissociates from the DNA and reassociates elsewhere on the same chain, a mode of translocation known as ___.", answer: 'hopping' },
          { id: '8.3-2-03', text: "Once BamHI has found its target, large conformational changes in the enzyme and the DNA, known as ___, activate the catalytic center.", answer: 'coupling' },
          { id: '8.3-2-04', text: "DNA ligase seals the gaps in the backbone by forming ___ that covalently join the two strands.", answer: 'phosphodiester bonds', other: 'phosphodiester bond' },
          { id: '8.3-2-05', text: "Studies of replication and repair uncovered the DNA-joining enzyme ___, which later became a key tool in genetic engineering.", answer: 'DNA ligase' },
          { id: '8.3-2-06', text: "Joining linear DNA fragments end to end through covalent bonds is known as ___.", answer: 'ligation' },
          { id: '8.3-2-07', text: "DNA ligase cannot work without ATP, which serves as its ___, whereas type II restriction endonucleases need no ATP hydrolysis.", answer: 'cofactor', other: 'cofactors' },
          { id: '8.3-2-08', text: "Restriction-digested ___ from two different sources can anneal, because hydrogen bonds form between the complementary base pairs of their sticky ends.", answer: 'fragments', other: 'fragment' },
          { id: '8.3-2-09', text: "To improve the joining of blunt-ended DNA, researchers use the enzyme ___ to add poly(dA) tails to one DNA and poly(dT) tails to another.", answer: 'terminal deoxynucleotidyl transferase' }
        ],
        extra: ['homodimer']
      },
      {
        id: '8.4-1',
        sections: ['8.4'],
        title: 'Molecular cloning: vectors and clones',
        items: [
          { id: '8.4-1-01', text: "Every ___, whatever its type, is a carrier DNA molecule that replicates independently of the host genome and carries foreign DNA.", answer: 'vector', other: 'vectors' },
          { id: '8.4-1-02', text: "Four important features are shared by all cloning ___, among them independent replication and unique cleavage sites for restriction endonucleases.", answer: 'vectors', other: 'vector' },
          { id: '8.4-1-03', text: "When a recombinant molecule replicates in a host cell, dozens of identical copies are produced, and these copies are known as ___.", answer: 'clones', other: 'clone' },
          { id: '8.4-1-04', text: "Many divisions of one transformed bacterium on an agar plate produce a single ___ of cells that all descend from the same parental cell.", answer: 'clone', other: 'clones' },
          { id: '8.4-1-05', text: "Inside the ___ that has taken up the recombinant DNA molecule, the molecule replicates, and it is passed on to all progeny when this cell divides.", answer: 'host cell', other: 'host cells' },
          { id: '8.4-1-06', text: "Each vector carries one ___, often an antibiotic resistance gene, so that cells holding the vector can be distinguished from cells without it.", answer: 'selectable marker', other: 'selectable markers' },
          { id: '8.4-1-07', text: "The vector built from a plasmid that contains a phage λ cos site, and can therefore be packaged into a phage head, is the ___.", answer: 'cosmid' },
          { id: '8.4-1-08', text: "The foreign DNA fragment that is ligated into the cut vector is referred to as the ___.", answer: 'insert', other: 'inserts' }
        ],
        extra: []
      },
      {
        id: '8.4-2',
        sections: ['8.4'],
        title: 'Molecular cloning: plasmid vectors',
        items: [
          { id: '8.4-2-01', text: "Each ___ is an extrachromosomal, double-stranded, circular DNA molecule that replicates autonomously inside bacterial cells.", answer: 'plasmid', other: 'plasmids' },
          { id: '8.4-2-02', text: "pBR322 and pUC18 are examples of ___ that were genetically engineered for use in recombinant DNA work.", answer: 'plasmids', other: 'plasmid' },
          { id: '8.4-2-03', text: "Because every plasmid carries its own ___, it can replicate autonomously within bacterial cells.", answer: 'origin of replication' },
          { id: '8.4-2-04', text: "Many early vectors had a low ___, so each cell ended up with just one or two copies.", answer: 'copy number' },
          { id: '8.4-2-05', text: "Foreign DNA can be ligated into the ___, a stretch of the vector that holds several unique target sites for restriction endonucleases.", answer: 'multiple cloning site', other: 'multiple cloning sites' },
          { id: '8.4-2-06', text: "Treating the cut vector with the enzyme ___ removes its terminal 5'-phosphate, which makes it unable to close up again on its own.", answer: 'phosphatase' },
          { id: '8.4-2-07', text: "A foreign DNA molecule cut with the same enzyme as the vector, called the ___, can then be attached to the vector in a ligation reaction.", answer: 'insert', other: 'inserts' },
          { id: '8.4-2-08', text: "Using two different restriction sites with noncomplementary sticky ends inhibits ___ of the vector and promotes the correct orientation of the foreign DNA.", answer: 'self-ligation' },
          { id: '8.4-2-09', text: "Plasmid vectors are modified to carry ___, which allow transformed host cells to grow in the presence of the antibiotic.", answer: 'antibiotic resistance genes', other: 'antibiotic resistance gene' },
          { id: '8.4-2-10', text: "Bringing the ligation mixture into bacterial cells is a process called ___.", answer: 'transformation' }
        ],
        extra: []
      },
      {
        id: '8.4-3',
        sections: ['8.4'],
        title: 'Molecular cloning: transformation and selection',
        items: [
          { id: '8.4-3-01', text: "After calcium treatment makes their membranes leaky, the permeable ___ are mixed with DNA so that it can enter.", answer: 'competent cells', other: 'competent cell' },
          { id: '8.4-3-02', text: "A strong electric current can be used to drive DNA into bacterial cells in a process called ___.", answer: 'electroporation' },
          { id: '8.4-3-03', text: "One bacterial cell put onto a solid agar plate can multiply to form one visible ___ consisting of millions of genetically identical cells.", answer: 'colony', other: 'colonies' },
          { id: '8.4-3-04', text: "On plates containing ampicillin and X-gal, bacterial ___ that carry a foreign insert stay white, while those lacking one turn blue.", answer: 'colonies', other: 'colony' },
          { id: '8.4-3-05', text: "The antibiotic ___, a derivative of penicillin, kills dividing cells by blocking synthesis of their peptidoglycan layer.", answer: 'ampicillin' },
          { id: '8.4-3-06', text: "The resistance gene on the recombinant plasmid encodes ___, an enzyme that cleaves the four-membered ring in the ampicillin molecule.", answer: 'β-lactamase' },
          { id: '8.4-3-07', text: "The colorless chromogenic compound added to the selective medium, which gives a blue product once it is cleaved, is known as ___.", answer: 'X-gal' },
          { id: '8.4-3-08', text: "Cells in which the plasmid and host lacZ fragments associate by α-complementation make the enzyme ___, which hydrolyzes X-gal to a blue product.", answer: 'β-galactosidase' },
          { id: '8.4-3-09', text: "Using ampicillin and X-gal on the plates to tell recombinant transformants from nonrecombinant ones is called ___, or lac selection.", answer: 'blue-white screening' },
          { id: '8.4-3-10', text: "Bacterial species defend themselves with the ___, which degrades foreign DNA that lacks the proper methylation pattern, so cloning is done in mutant strains deficient in it.", answer: 'restriction-modification system', other: 'restriction-modification systems' }
        ],
        extra: ['kanamycin', 'tetracycline']
      },
      {
        id: '8.7-1',
        sections: ['8.7'],
        title: 'DNA sequencing: the Sanger dideoxy method',
        items: [
          { id: '8.7-1-01', text: "The radioactively labeled ___ supplies the 3'-OH that DNA polymerase needs to start synthesis, and it sits at the 5' end of every new molecule.", answer: 'primer', other: 'primers' },
          { id: '8.7-1-02', text: "The dideoxy method relies on ___, nucleotides that lack a 3'-OH and so cannot form a phosphodiester bond with the next nucleotide.", answer: 'ddNTPs', other: 'ddNTP' },
          { id: '8.7-1-03', text: "Each synthesis reaction proceeds until one ___ is incorporated, after which the growing strand cannot be extended.", answer: 'ddNTP', other: 'ddNTPs' },
          { id: '8.7-1-04', text: "A denaturing polyacrylamide gel and ___ are used together to separate the sequencing fragments by length.", answer: 'electrophoresis' },
          { id: '8.7-1-05', text: "A ladder of radioactive bands in the gel is revealed by ___, which exposes X-ray film to the labeled fragments.", answer: 'autoradiography' },
          { id: '8.7-1-06', text: "The reaction mixture containing one kind of ddNTP is loaded into its own ___ of the gel.", answer: 'lane', other: 'lanes' },
          { id: '8.7-1-07', text: "After separation, the ___ appear as a ladder, with the smallest at the bottom of the gel carrying the 5' end.", answer: 'fragments', other: 'fragment' },
          { id: '8.7-1-08', text: "The enzyme called Sequenase from phage T7 is the ___ of choice for DNA sequencing.", answer: 'DNA polymerase' },
          { id: '8.7-1-09', text: "The sequence read from the gel is ___ to the sequence of the original DNA strand.", answer: 'complementary' }
        ],
        extra: ['template', 'dNTP']
      },
      {
        id: '8.7-2',
        sections: ['8.7'],
        title: 'DNA sequencing: automated and next-generation methods',
        items: [
          { id: '8.7-2-01', text: "In automated sequencing each ddNTP terminator carries its own ___, a dye of a different color, instead of a radioactive marker.", answer: 'fluorophore', other: 'fluorophores' },
          { id: '8.7-2-02', text: "The old-style gel has been replaced by arrays of tiny ___, and each one of them serves as a lane.", answer: 'capillaries', other: 'capillary' },
          { id: '8.7-2-03', text: "Software converts the pattern of peaks into a graph of fluorescence intensity versus time, known as the ___, and then reads it as a DNA sequence.", answer: 'electropherogram' },
          { id: '8.7-2-04', text: "At the detection window, the dye molecules are excited by the beam from the ___ and give off light of different colors.", answer: 'laser' },
          { id: '8.7-2-05', text: "In pyrosequencing, the enzyme ___ produces the light that signals each nucleotide added to the nascent DNA.", answer: 'luciferase' },
          { id: '8.7-2-06', text: "In 454 ___, light appears only at the step where the nucleotide just added pairs with the first unpaired base of the template.", answer: 'pyrosequencing' },
          { id: '8.7-2-07', text: "In the first step, ___ that are complementary to the PCR primers are ligated to the DNA fragments.", answer: 'adaptors', other: 'adaptor' },
          { id: '8.7-2-08', text: "Each water droplet in the emulsion contains one DNA ___ bound to a single bead coated with primers.", answer: 'template', other: 'templates' },
          { id: '8.7-2-09', text: "The sequencing machine has many wells, and the ___ coated with primers, on which the DNA was amplified, are placed one to a well.", answer: 'beads', other: 'bead' }
        ],
        extra: []
      }
    ]
  });
})(globalThis.ENG = globalThis.ENG || {});
