/* Word bank content: Ch 4 Protein Structure and Folding (Allison, Fundamental Molecular Biology). No DOM. */
(function (ENG) {
  'use strict';
  ENG.WB = ENG.WB || { chapters: [] };
  ENG.WB.chapters.push({
    ch: 4,
    title: "Protein Structure and Folding",
    sets: [
    {
      id: "4.1-1",
      sections: ["4.1","4.2"],
      title: "Amino acids and primary structure",
      items: [
        { id: "4.1-1-01", text: "Proteins are chain-like polymers, and every link in the chain is one of the ___ that the genetic code specifies.", answer: "amino acids", other: "amino acid" },
        { id: "4.1-1-02", text: "Of the two charged groups on an amino acid at pH 7, the one that contains nitrogen is the ___.", answer: "amino group" },
        { id: "4.1-1-03", text: "To join two amino acids, the NH3 group of the first reacts with the ___ of the second, and water is released.", answer: "carboxyl group" },
        { id: "4.1-1-04", text: "A hydrogen atom, an amino group, a carboxyl group, and the side chain are all attached to one central atom, the ___.", answer: "α-carbon" },
        { id: "4.1-1-05", text: "Any two amino acids differ only in their ___, which vary in charge, hydrophobicity, and polarity.", answer: "side chains", other: "side chain" },
        { id: "4.1-1-06", text: "The linkage formed when a condensation reaction joins two amino acids is the ___, and it shows partial double-bond character.", answer: "peptide bond", other: "peptide bonds" },
        { id: "4.1-1-07", text: "A chain of five amino acids is held together by four ___.", answer: "peptide bonds", other: "peptide bond" },
        { id: "4.1-1-08", text: "Amino acid chains that are longer than a short peptide are called ___, and every such chain has two distinct ends.", answer: "polypeptides", other: "polypeptide" },
        { id: "4.1-1-09", text: "By convention, a polypeptide is drawn with the end bearing its free NH3 group on the left, and this end is named the ___.", answer: "N-terminus" },
        { id: "4.1-1-10", text: "Amino acid sequences are read from left to right, finishing at the ___, the end that carries the free carboxyl group.", answer: "C-terminus" }
      ],
      extra: ["dipeptide","hydrogen bond"]
    },
    {
      id: "4.2-1",
      sections: ["4.2"],
      title: "Translating the genetic code",
      items: [
        { id: "4.2-1-01", text: "Of the main players in protein synthesis, the ___ is the molecule that carries the genetic information copied from a gene, written as triplet codons.", answer: "mRNA" },
        { id: "4.2-1-02", text: "In the cytoplasm, ___ are \"charged\" with their appropriate amino acids, then join the ribosome and the mRNA.", answer: "tRNAs", other: "tRNA" },
        { id: "4.2-1-03", text: "Complementary base pairing allows the ___ of DNA to act as the template that directs RNA synthesis.", answer: "antisense strand" },
        { id: "4.2-1-04", text: "The ___ of DNA matches the RNA in sequence, apart from containing T where the RNA has U.", answer: "sense strand" },
        { id: "4.2-1-05", text: "A run of codons in an mRNA that starts at a start codon and ends at a stop codon is called the ___.", answer: "open reading frame" },
        { id: "4.2-1-06", text: "Translation of an mRNA begins at the ___, which specifies methionine.", answer: "start codon" },
        { id: "4.2-1-07", text: "The three triplets UAA, UAG, and UGA are the ___ and signal the end of protein synthesis.", answer: "stop codons", other: "stop codon" },
        { id: "4.2-1-08", text: "The genetic code is described as ___ because several different codons can specify the same amino acid.", answer: "degenerate" },
        { id: "4.2-1-09", text: "Each cell contains many ___, each of which is built from numerous different gene products.", answer: "ribosomes", other: "ribosome" }
      ],
      extra: ["universal"]
    },
    {
      id: "4.2-2",
      sections: ["4.2"],
      title: "Wobble pairing and codon bias",
      items: [
        { id: "4.2-2-01", text: "Leucine is specified by six different ___, whereas methionine has only one.", answer: "codons", other: "codon" },
        { id: "4.2-2-02", text: "The pairing between the codon and the ___ follows the usual complementary rule at the first two codon positions.", answer: "anticodon", other: "anticodons" },
        { id: "4.2-2-03", text: "A given family of codons is read by tRNAs bearing different ___ in different organisms.", answer: "anticodons", other: "anticodon" },
        { id: "4.2-2-04", text: "Crick proposed the ___ to explain how non-Watson-Crick pairing can occur at the third codon position.", answer: "wobble hypothesis" },
        { id: "4.2-2-05", text: "The modified nucleotide ___, frequently present at anticodon position one, can pair with U, C, or A.", answer: "inosine" },
        { id: "4.2-2-06", text: "When uracil is converted to ___, it can pair only with A, since a bond with G would have just one hydrogen bond.", answer: "2-thiouracil" },
        { id: "4.2-2-07", text: "Some codons are used much more often than others in a given organism, a pattern known as ___.", answer: "codon bias" },
        { id: "4.2-2-08", text: "Hosts of a species different from the source of the gene, such as E. coli making a human protein, are called ___.", answer: "heterologous hosts", other: "heterologous host" },
        { id: "4.2-2-09", text: "The ___ of the genetic code means that some amino acids are specified by as many as six codons.", answer: "degeneracy" }
      ],
      extra: ["stop codon","start codon"]
    },
    {
      id: "4.2-3",
      sections: ["4.2"],
      title: "The 21st and 22nd amino acids; D- and L-amino acids",
      items: [
        { id: "4.2-3-01", text: "The 21st amino acid, ___, contains selenium and is found in antioxidant proteins of eukaryotes.", answer: "selenocysteine" },
        { id: "4.2-3-02", text: "The 22nd amino acid, ___, can be inserted when the UAG codon is not read as a signal to terminate.", answer: "pyrrolysine" },
        { id: "4.2-3-03", text: "Pyrrolysine has so far been identified in just a few ___ and eubacteria.", answer: "archaea", other: "archaeon" },
        { id: "4.2-3-04", text: "In the ___ Methanocarcina barkeri, pyrrolysine is present in some methylamine methyltransferases.", answer: "archaeon", other: "archaea" },
        { id: "4.2-3-05", text: "The two possible arrangements of atoms around the central carbon are mirror images that cannot be superimposed, and they are called ___.", answer: "enantiomers", other: "enantiomer" },
        { id: "4.2-3-06", text: "Ribosomes in most present-day organisms can use only ___ to make proteins.", answer: "L-amino acids" },
        { id: "4.2-3-07", text: "In venom peptides, ___ are made from the encoded L-amino acids after translation and seem to make the toxin more potent.", answer: "D-amino acids" },
        { id: "4.2-3-08", text: "Proteins that contain selenocysteine, known as ___, are essential for mammalian development.", answer: "selenoproteins", other: "selenoprotein" },
        { id: "4.2-3-09", text: "The code for selenocysteine is present in more than 40 ___ of eukaryotes, which are the stretches of DNA that carry information for making a particular RNA.", answer: "genes", other: "gene" },
        { id: "4.2-3-10", text: "In spider venom, the enzyme ___ converts L-serine in a peptide toxin into D-serine.", answer: "peptide epimerase" }
      ],
      extra: ["selenium"]
    },
    {
      id: "4.3-1",
      sections: ["4.3"],
      title: "Secondary structure",
      items: [
        { id: "4.3-1-01", text: "About 30% of the residues in globular proteins lie in ___, which are held together by hydrogen bonds between nearby amino acids.", answer: "α-helices", other: "α-helix" },
        { id: "4.3-1-02", text: "Of all structural motifs in proteins, the right-handed ___ is the commonest, and it contains 3.6 amino acids per turn.", answer: "α-helix", other: "α-helices" },
        { id: "4.3-1-03", text: "Pauling and Corey predicted the ___ second, and it packs extended chains side by side into an accordion-like appearance.", answer: "β-pleated sheet", other: "β-pleated sheets" },
        { id: "4.3-1-04", text: "When two segments of a β-structure both run in the same direction, the arrangement is described as ___.", answer: "parallel" },
        { id: "4.3-1-05", text: "When two neighboring segments of a β-structure run in opposite directions, the arrangement is described as ___.", answer: "antiparallel" },
        { id: "4.3-1-06", text: "Short loops that connect α-helices and β-pleated sheets, without a defined secondary structure of their own, are called ___.", answer: "turns", other: "turn" },
        { id: "4.3-1-07", text: "Interactions between neighboring amino acids in a chain are stabilized mainly by ___, and also by disulfide bridges.", answer: "hydrogen bonds", other: "hydrogen bond" },
        { id: "4.3-1-08", text: "Its ring-shaped structure keeps ___ from donating hydrogen bonds, so it is called a helix-breaking residue.", answer: "proline" },
        { id: "4.3-1-09", text: "The interactions of amino acids with their neighbors give a polypeptide its ___, built from helices, sheets, and turns.", answer: "secondary structure" }
      ],
      extra: ["disulfide bridge"]
    },
    {
      id: "4.3-2",
      sections: ["4.3"],
      title: "Tertiary and quaternary structure",
      items: [
        { id: "4.3-2-01", text: "The overall way a single polypeptide folds in three dimensions, stabilized by covalent and noncovalent bonds, is its ___.", answer: "tertiary structure" },
        { id: "4.3-2-02", text: "The principal covalent links between and within polypeptides are ___, which form between cysteines.", answer: "disulfide bonds", other: "disulfide bond" },
        { id: "4.3-2-03", text: "Proteins whose overall shape is roughly spherical are called ___.", answer: "globular proteins", other: "globular protein" },
        { id: "4.3-2-04", text: "Collagen and α-keratin, which have long rod-like structures, are examples of ___.", answer: "fibrous proteins", other: "fibrous protein" },
        { id: "4.3-2-05", text: "The seven transmembrane helix motif, as seen in G protein-coupled receptors, is typical of ___.", answer: "membrane proteins", other: "membrane protein" },
        { id: "4.3-2-06", text: "Most of the interactions that stabilize tertiary structure are ___, mainly hydrophobic contacts and hydrogen bonds.", answer: "noncovalent" },
        { id: "4.3-2-07", text: "In lysozyme, the ___ lies in a deep pocket between folded regions of the chain.", answer: "active site" },
        { id: "4.3-2-11", text: "In hemoglobin, a tetramer, the four ___ are two α chains and two β chains, and each pair of unlike ones contributes to the site that binds heme.", answer: "subunits", other: "subunit" },
        { id: "4.3-2-09", text: "The protein ___ forms a triple helix of polypeptide chains and occurs in skin, tendons, ligaments, teeth, and bone.", answer: "collagen" },
        { id: "4.3-2-12", text: "A protein built from more than one polypeptide chain, as hemoglobin is, has ___, and catalytic or binding sites often form where the chains meet.", answer: "quaternary structure" }
      ],
      extra: ["covalent"]
    }
    ]
  });
})(globalThis.ENG = globalThis.ENG || {});
